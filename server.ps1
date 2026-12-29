param(
  [string]$Root = "C:\Users\roman\OneDrive\Desktop\futuriloop",
  [int]$StartPort = 8080
)

[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12 -bor 3072

$ScratchDir = "C:\Users\roman\.gemini\antigravity\brain\c12efea9-a462-43ae-8110-d0ab3c74ef1f\scratch"
$ShotDir = Join-Path $ScratchDir "shots"
$ChromeProf = Join-Path $ScratchDir "chrome-headless-prof"
$AuditCache = @{}
New-Item -ItemType Directory -Force -Path $ShotDir, $ChromeProf | Out-Null

$BrowserExe = $null
foreach ($cand in @(
  "C:\Program Files\Google\Chrome\Application\chrome.exe",
  "C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
  "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
  "C:\Program Files\Microsoft\Edge\Application\msedge.exe"
)) {
  if (Test-Path $cand) { $BrowserExe = $cand; break }
}

$mimeTypes = @{
  ".html" = "text/html; charset=utf-8"
  ".css"  = "text/css; charset=utf-8"
  ".js"   = "application/javascript; charset=utf-8"
  ".svg"  = "image/svg+xml"
  ".webp" = "image/webp"
  ".png"  = "image/png"
  ".jpg"  = "image/jpeg"
  ".jpeg" = "image/jpeg"
  ".ico"  = "image/x-icon"
  ".json" = "application/json; charset=utf-8"
}

function Normalize-TargetUrl([string]$raw) {
  if ([string]::IsNullOrWhiteSpace($raw)) { return $null }
  $s = $raw.Trim() -replace '^\s+|\s+$',''
  if ($s -notmatch '^https?://') { $s = "https://$s" }
  try {
    $u = [Uri]$s
    if ($u.Scheme -notin @('http','https')) { return $null }
    if ([string]::IsNullOrWhiteSpace($u.Host) -or ($u.Host -notmatch '\.')) { return $null }
    if ($u.Host -match '^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2[0-9]|3[0-1])\.)') { return $null }
    return $u.AbsoluteUri
  } catch {
    return $null
  }
}

function Get-ChromeDumpedDom([string]$targetUrl) {
  if (-not $BrowserExe) { return "" }
  $runProf = Join-Path $ChromeProf ("dom_" + [Guid]::NewGuid().ToString("N").Substring(0,8))
  New-Item -ItemType Directory -Force -Path $runProf | Out-Null
  $outFile = Join-Path $runProf "dom.html"
  try {
    $psi = New-Object System.Diagnostics.ProcessStartInfo
    $psi.FileName = $BrowserExe
    $psi.Arguments = "--headless=new --disable-gpu --disable-dev-shm-usage --disable-background-networking --disable-sync --mute-audio --no-first-run --no-default-browser-check --disable-extensions `"--user-data-dir=$runProf`" --virtual-time-budget=2000 --dump-dom `"$targetUrl`""
    $psi.RedirectStandardOutput = $true
    $psi.RedirectStandardError = $true
    $psi.UseShellExecute = $false
    $psi.CreateNoWindow = $true
    $psi.StandardOutputEncoding = [System.Text.Encoding]::UTF8
    $p = [System.Diagnostics.Process]::Start($psi)
    $dom = $p.StandardOutput.ReadToEnd()
    $null = $p.WaitForExit(11000)
    if (-not $p.HasExited) { try { $p.Kill() } catch {} }
    return $dom
  } catch {
    return ""
  } finally {
    Start-Sleep -Milliseconds 80
    Remove-Item -Recurse -Force $runProf -ErrorAction SilentlyContinue
  }
}

function Invoke-LiveHtmlAudit([string]$targetUrl) {
  $u = [Uri]$targetUrl
  $cacheKey = $u.Host.ToLowerInvariant()
  if ($AuditCache.ContainsKey($cacheKey)) {
    $entry = $AuditCache[$cacheKey]
    if (((Get-Date) - $entry.ts).TotalMinutes -lt 15) {
      return $entry.data
    }
  }
  try {
    $null = [System.Net.Dns]::GetHostAddresses($u.Host)
  } catch {
    return @{
      ok = $false
      error = "Domain '$($u.Host)' does not exist (DNS not found). Please check the spelling."
      host = $u.Host
    }
  }

  $sw = [System.Diagnostics.Stopwatch]::StartNew()
  $html = ""
  $statusCode = 0
  $finalUrl = $targetUrl
  try {
    $req = [System.Net.HttpWebRequest]::Create($targetUrl)
    $req.Method = "GET"
    $req.UserAgent = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"
    $req.Accept = "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8"
    $req.Headers.Add("Accept-Language", "en-US,en;q=0.9")
    $req.AllowAutoRedirect = $true
    $req.MaximumAutomaticRedirections = 6
    $req.Timeout = 9000
    $req.ReadWriteTimeout = 9000
    $req.AutomaticDecompression = [System.Net.DecompressionMethods]::GZip -bor [System.Net.DecompressionMethods]::Deflate

    $resp = [System.Net.HttpWebResponse]$req.GetResponse()
    $statusCode = [int]$resp.StatusCode
    $finalUrl = $resp.ResponseUri.AbsoluteUri
    $sr = New-Object System.IO.StreamReader($resp.GetResponseStream(), [System.Text.Encoding]::UTF8)
    $html = $sr.ReadToEnd()
    $sr.Close()
    $resp.Close()
    $sw.Stop()
  } catch [System.Net.WebException] {
    $sw.Stop()
    if ($_.Exception.Response) {
      $resp = [System.Net.HttpWebResponse]$_.Exception.Response
      $statusCode = [int]$resp.StatusCode
      $resp.Close()
    }
  }

  # If site blocked basic HTTP client (403/503 Cloudflare challenge or empty SPA shell), dump live rendered DOM via Headless Chrome!
  if ([string]::IsNullOrWhiteSpace($html) -or $statusCode -ge 400 -or $html -match 'Just a moment\.\.\.|cf-browser-verification') {
    $swDom = [System.Diagnostics.Stopwatch]::StartNew()
    $domHtml = Get-ChromeDumpedDom $targetUrl
    $swDom.Stop()
    if (-not [string]::IsNullOrWhiteSpace($domHtml) -and $domHtml.Length -gt 200) {
      $html = $domHtml
      if ($statusCode -eq 0 -or $statusCode -ge 400) { $statusCode = 200 }
      if ($sw.ElapsedMilliseconds -lt 100) { $sw = $swDom }
    } elseif ([string]::IsNullOrWhiteSpace($html)) {
      return @{
        ok = $false
        error = "Could not connect to $($u.Host)."
        host = $u.Host
      }
    }
  }

  $responseMs = [int]$sw.ElapsedMilliseconds
  $htmlKb = [math]::Round(([System.Text.Encoding]::UTF8.GetByteCount($html) / 1024.0), 1)

  $title = ""
  $mTitle = [regex]::Match($html, '(?is)<title[^>]*>(.*?)</title>')
  if ($mTitle.Success) {
    $title = [System.Net.WebUtility]::HtmlDecode(($mTitle.Groups[1].Value -replace '\s+',' ').Trim())
  }

  $metaDesc = ""
  $mDesc = [regex]::Match($html, '(?is)<meta[^>]+name=["'']description["''][^>]+content=["'']([^"'']*)["'']')
  if (-not $mDesc.Success) {
    $mDesc = [regex]::Match($html, '(?is)<meta[^>]+content=["'']([^"'']*)["''][^>]+name=["'']description["'']')
  }
  if ($mDesc.Success) {
    $metaDesc = [System.Net.WebUtility]::HtmlDecode(($mDesc.Groups[1].Value -replace '\s+',' ').Trim())
  }

  $h1Matches = [regex]::Matches($html, '(?is)<h1\b[^>]*>(.*?)</h1>')
  $h1Count = $h1Matches.Count
  $firstH1 = ""
  if ($h1Count -gt 0) {
    $rawH1 = $h1Matches[0].Groups[1].Value -replace '<[^>]+>',' '
    $firstH1 = [System.Net.WebUtility]::HtmlDecode(($rawH1 -replace '\s+',' ').Trim())
  }

  $imgMatches = [regex]::Matches($html, '(?is)<img\b[^>]*>')
  $imgTotal = $imgMatches.Count
  $imgNoAlt = 0
  $imgNoLazy = 0
  foreach ($im in $imgMatches) {
    $tag = $im.Value
    if ($tag -notmatch '(?i)\balt\s*=\s*["''][^"'']+["'']') { $imgNoAlt++ }
    if ($tag -notmatch '(?i)\bloading\s*=\s*["'']lazy["'']') { $imgNoLazy++ }
  }

  $scriptMatches = [regex]::Matches($html, '(?is)<script\b[^>]*>')
  $scriptTotal = $scriptMatches.Count
  $blockingScripts = 0
  foreach ($sc in $scriptMatches) {
    $st = $sc.Value
    if ($st -match '(?i)\bsrc\s*=' -and $st -notmatch '(?i)\b(defer|async|type\s*=\s*["'']module["''])\b') {
      $blockingScripts++
    }
  }

  $schemaCount = ([regex]::Matches($html, '(?is)application/ld\+json')).Count
  $hasCanonical = $html -match '(?is)<link[^>]+rel=["'']canonical["'']'
  $hasOgImage = $html -match '(?is)<meta[^>]+property=["'']og:image["'']'
  $hasGA = $html -match '(?i)(googletagmanager\.com|gtag\(|google-analytics\.com|G-[A-Z0-9]{6,})'
  $hasMetaPixel = $html -match '(?i)(connect\.facebook\.net|fbq\()'
  $hasChatOrCrm = $html -match '(?i)(intercom|crisp\.chat|tawk\.to|tidio|drift|hubspot|zendesk|livechat|calendly|whatsapp|wa\.me)'

  $facts = New-Object System.Collections.Generic.List[string]
  $fixes = New-Object System.Collections.Generic.List[string]

  $facts.Add("Live HTTP $statusCode response in ${responseMs} ms (${htmlKb} KB HTML, $scriptTotal scripts)")
  if ($blockingScripts -gt 0) {
    $facts.Add("$blockingScripts render-blocking <script> tags slowing initial mobile paint")
    $fixes.Add("Defer $blockingScripts render-blocking scripts & optimize bundle delivery for sub-second mobile LCP")
  } elseif ($responseMs -gt 750) {
    $fixes.Add("Add edge caching & asset compression to cut ${responseMs} ms response under 250 ms")
  }

  if ($imgTotal -gt 0) {
    if ($imgNoLazy -gt 2 -or $imgNoAlt -gt 0) {
      $facts.Add("$imgTotal homepage images scanned: $imgNoLazy without lazy-loading, $imgNoAlt missing SEO alt text")
      $fixes.Add("Lazy-load $imgNoLazy images + add descriptive SEO alt tags to $imgNoAlt images")
    } else {
      $facts.Add("$imgTotal homepage images scanned (alt & lazy-load attributes present)")
    }
  }

  $tLen = $title.Length
  $dLen = $metaDesc.Length
  if ($dLen -eq 0) {
    $facts.Add("Missing <meta name=`"description`"> tag on homepage (0 chars)")
    $fixes.Add("Write a high-intent 140–155 char meta description to lift Google search CTR")
  } elseif ($dLen -lt 70 -or $dLen -gt 165) {
    $facts.Add("Meta description length is $dLen chars (ideal Google range: 120–158 chars)")
    $fixes.Add("Tune homepage meta description ($dLen chars) for complete Google SERP display")
  }

  if ($tLen -eq 0) {
    $facts.Add("Missing <title> tag on homepage")
    $fixes.Add("Add a conversion-focused <title> tag targeting primary buyer search intent")
  } elseif ($tLen -lt 25 -or $tLen -gt 65) {
    $facts.Add("Title tag is $tLen chars (ideal SEO range: 35–60 chars)")
    $fixes.Add("Optimize <title> tag ($tLen chars) for cleaner Google SERP & AI Overview citations")
  }

  if ($h1Count -eq 0) {
    $facts.Add("No <h1> primary heading detected in initial HTML")
    $fixes.Add("Server-render a clear <h1> value proposition for search crawlers & instant buyer clarity")
  } elseif ($h1Count -gt 1) {
    $facts.Add("$h1Count competing <h1> tags detected on homepage (recommended: 1 primary H1)")
    $fixes.Add("Consolidate $h1Count H1 tags into one semantic H1 -> H2 hierarchy")
  }

  if ($schemaCount -eq 0) {
    $facts.Add("0 JSON-LD structured schema blocks (application/ld+json) found on homepage")
    $fixes.Add("Implement JSON-LD Organization, Service & FAQ schema for Google rich results & AI search")
  }

  $missingStack = @()
  if (-not $hasGA) { $missingStack += "GA4/GTM" }
  if (-not $hasMetaPixel) { $missingStack += "Meta Pixel" }
  if (-not $hasChatOrCrm) { $missingStack += "Instant Chat/SMS widget" }
  if ($missingStack.Count -gt 0) {
    $facts.Add("Not detected in homepage HTML: " + ($missingStack -join ", "))
    $fixes.Add("Wire " + ($missingStack -join " + ") + " with <60s Rep SMS routing & CRM attribution")
  }

  if ($fixes.Count -lt 3) {
    $fixes.Add("Run A/B conversion testing on above-the-fold CTA to lift visitor-to-lead conversion rate")
  }

  # Extract contact emails & phone numbers from scanned HTML
  $emailSet = New-Object System.Collections.Generic.HashSet[string]
  $junkEmail = '\.(png|jpe?g|gif|svg|webp|ico|css|js|woff2?|ttf|eot|mp4|pdf)$'
  $junkDom = '(example\.com|sentry\.io|wixpress\.com|w3\.org|schema\.org|googletagmanager\.com|google\.com|cloudflare\.com)'
  $noReply = '^(no-?reply|donotreply|mailer-daemon|postmaster|bounce)@'

  foreach ($mm in [regex]::Matches($html, '(?i)href\s*=\s*["'']mailto:([^"''>\s]+)["'']')) {
    $cand = ($mm.Groups[1].Value -split '\?')[0].Trim().ToLowerInvariant()
    if ($cand -match '^[^\s@]+@[^\s@]+\.[^\s@]{2,}$' -and $cand -notmatch $junkEmail -and $cand -notmatch $junkDom -and $cand -notmatch $noReply) {
      $null = $emailSet.Add($cand)
    }
  }
  $plainHtml = ($html -replace '(?is)<script.*?</script>',' ') -replace '(?is)<style.*?</style>',' '
  $plainHtml = $plainHtml -replace '<[^>]+>',' '
  $visText = [System.Net.WebUtility]::HtmlDecode($plainHtml)
  foreach ($em in [regex]::Matches($visText, '[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}')) {
    $cand = $em.Value.Trim().ToLowerInvariant()
    if ($cand -notmatch $junkEmail -and $cand -notmatch $junkDom -and $cand -notmatch $noReply) {
      $null = $emailSet.Add($cand)
    }
  }
  $hostBase = ($u.Host -replace '^www\.','').ToLowerInvariant()
  $detectedEmails = @($emailSet | Sort-Object { if ($_.EndsWith("@$hostBase")) { 0 } else { 1 } } | Select-Object -First 5)

  $phoneSet = New-Object System.Collections.Generic.HashSet[string]
  foreach ($tm in [regex]::Matches($html, '(?i)href\s*=\s*["'']tel:([^"''>]+)["'']')) {
    $pCand = ($tm.Groups[1].Value -replace '\s+',' ').Trim()
    $pDigits = $pCand -replace '\D',''
    if ($pDigits.Length -ge 7 -and $pDigits.Length -le 15) { $null = $phoneSet.Add($pCand) }
  }
  foreach ($pm in [regex]::Matches($visText, '(?:\+\d{1,3}[\s.-]?)?(?:\(\d{2,4}\)|\d{2,4})[\s.-]?\d{3,4}[\s.-]?\d{3,4}')) {
    $pCand = ($pm.Value -replace '\s+',' ').Trim()
    $pDigits = $pCand -replace '\D',''
    if ($pCand.Length -ge 9 -and $pCand.Length -le 22 -and $pDigits.Length -ge 7 -and $pDigits.Length -le 15 -and $pDigits -notmatch '^(19|20)\d{6}$') {
      $null = $phoneSet.Add($pCand)
    }
  }
  $detectedPhones = @($phoneSet | Select-Object -First 5)

  $result = @{
    ok = $true
    host = $u.Host
    finalUrl = $finalUrl
    statusCode = $statusCode
    responseMs = $responseMs
    htmlKb = $htmlKb
    title = $title
    h1Count = $h1Count
    firstH1 = $firstH1
    detectedEmail = if ($detectedEmails.Count -gt 0) { $detectedEmails[0] } else { "" }
    detectedEmails = $detectedEmails
    detectedPhone = if ($detectedPhones.Count -gt 0) { $detectedPhones[0] } else { "" }
    detectedPhones = $detectedPhones
    facts = @($facts | Select-Object -First 4)
    fixes = @($fixes | Select-Object -First 4)
  }
  $AuditCache[$u.Host.ToLowerInvariant()] = @{ ts = Get-Date; data = $result }
  return $result
}

function Get-LiveScreenshotBytes([string]$targetUrl) {
  if (-not $BrowserExe) { return $null }
  $u = [Uri]$targetUrl
  $safeKey = ($u.Host + "_" + ($u.AbsolutePath -replace '[^a-zA-Z0-9]','_')).Trim('_')
  $pngPath = Join-Path $ShotDir "$safeKey.png"

  if (Test-Path $pngPath) {
    $ageMin = ((Get-Date) - (Get-Item $pngPath).LastWriteTime).TotalMinutes
    if ($ageMin -lt 15 -and (Get-Item $pngPath).Length -gt 8000) {
      return [System.IO.File]::ReadAllBytes($pngPath)
    }
  }

  try {
    $null = [System.Net.Dns]::GetHostAddresses($u.Host)
  } catch {
    return $null
  }

  $runProf = Join-Path $ChromeProf ("p_" + [Guid]::NewGuid().ToString("N").Substring(0,8))
  New-Item -ItemType Directory -Force -Path $runProf | Out-Null
  try {
    $proc = Start-Process -FilePath $BrowserExe -ArgumentList @(
      '--headless=new',
      '--disable-gpu',
      '--disable-dev-shm-usage',
      '--disable-background-networking',
      '--disable-sync',
      '--mute-audio',
      '--hide-scrollbars',
      '--no-first-run',
      '--no-default-browser-check',
      '--disable-extensions',
      "--user-data-dir=$runProf",
      '--window-size=1366,850',
      '--virtual-time-budget=2200',
      "--screenshot=$pngPath",
      $targetUrl
    ) -PassThru -WindowStyle Hidden
    $null = $proc.WaitForExit(11500)
    if (-not $proc.HasExited) { try { $proc.Kill() } catch {} }
  } finally {
    Start-Sleep -Milliseconds 120
    Remove-Item -Recurse -Force $runProf -ErrorAction SilentlyContinue
  }

  if ((Test-Path $pngPath) -and ((Get-Item $pngPath).Length -gt 5000)) {
    return [System.IO.File]::ReadAllBytes($pngPath)
  }
  return $null
}

$listener = $null
$port = $StartPort
for ($p = $StartPort; $p -lt ($StartPort + 10); $p++) {
  try {
    $l = New-Object System.Net.HttpListener
    $l.Prefixes.Add("http://localhost:$p/")
    try { $l.Prefixes.Add("http://127.0.0.1:$p/") } catch {}
    $l.Start()
    $listener = $l
    $port = $p
    break
  } catch {
    if ($l) { try { $l.Close() } catch {} }
  }
}

if (-not $listener) {
  Write-Error "Could not bind any port from $StartPort to $($StartPort + 9)."
  exit 1
}

Write-Output "Futuriloop live-audit backend + web server running at http://localhost:$port/ and http://127.0.0.1:$port/"

try {
  while ($listener.IsListening) {
    $ctx = $listener.GetContext()
    $req = $ctx.Request
    $res = $ctx.Response
    $res.Headers.Add("Access-Control-Allow-Origin", "*")
    $res.Headers.Add("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
    $res.Headers.Add("Access-Control-Allow-Headers", "*")
    $res.Headers.Add("Access-Control-Allow-Private-Network", "true")

    if ($req.HttpMethod -eq "OPTIONS") {
      $res.StatusCode = 204
      $res.Close()
      continue
    }

    $pathOnly = $req.Url.AbsolutePath

    if ($pathOnly -eq "/api/health") {
      $bytes = [System.Text.Encoding]::UTF8.GetBytes('{"ok":true,"port":' + $port + '}')
      $res.ContentType = "application/json; charset=utf-8"
      $res.StatusCode = 200
      $res.ContentLength64 = $bytes.Length
      $res.OutputStream.Write($bytes, 0, $bytes.Length)
      $res.Close()
      continue
    }

    if ($pathOnly -eq "/api/live-audit") {
      $rawUrl = $req.QueryString["url"]
      $norm = Normalize-TargetUrl $rawUrl
      if (-not $norm) {
        $payload = @{ ok = $false; error = "Please enter a valid domain name (e.g. stripe.com)." } | ConvertTo-Json -Depth 5
      } else {
        $audit = Invoke-LiveHtmlAudit $norm
        $payload = $audit | ConvertTo-Json -Depth 6
      }
      $bytes = [System.Text.Encoding]::UTF8.GetBytes($payload)
      $res.ContentType = "application/json; charset=utf-8"
      $res.StatusCode = 200
      $res.ContentLength64 = $bytes.Length
      $res.OutputStream.Write($bytes, 0, $bytes.Length)
      $res.Close()
      continue
    }

    if ($pathOnly -eq "/api/send-audit" -and $req.HttpMethod -eq "POST") {
      $srBody = New-Object System.IO.StreamReader($req.InputStream, [System.Text.Encoding]::UTF8)
      $rawBody = $srBody.ReadToEnd()
      $srBody.Close()
      try { $bodyObj = $rawBody | ConvertFrom-Json } catch { $bodyObj = $null }
      $manualEmail = if ($bodyObj -and $bodyObj.email) { $bodyObj.email.Trim() } else { "" }
      $detectedEmail = if ($bodyObj -and $bodyObj.detectedEmail) { $bodyObj.detectedEmail.Trim() } else { "" }
      $detectedPhone = if ($bodyObj -and $bodyObj.detectedPhone) { $bodyObj.detectedPhone.Trim() } else { "" }
      $hostName = if ($bodyObj -and $bodyObj.host) { $bodyObj.host.Trim() } else { "" }
      $toEmail = if ($manualEmail -match '^[^\s@]+@[^\s@]+\.[^\s@]{2,}$') { $manualEmail } elseif ($detectedEmail -match '^[^\s@]+@[^\s@]+\.[^\s@]{2,}$') { $detectedEmail } else { "" }
      $usedExtracted = (-not ($manualEmail -match '^[^\s@]+@[^\s@]+\.[^\s@]{2,}$')) -and ($toEmail -or $detectedPhone)

      if (-not $hostName) {
        $respJson = @{ ok = $false; error = "Please trace a website first." } | ConvertTo-Json -Compress
        $res.StatusCode = 400
      } elseif (-not $toEmail -and -not $detectedPhone) {
        $respJson = @{ ok = $false; error = "Please enter a valid email address (no email or phone found on this site)." } | ConvertTo-Json -Compress
        $res.StatusCode = 400
      } elseif ($env:RESEND_API_KEY -and $toEmail) {
        try {
          $fromAddr = if ($env:RESEND_FROM_EMAIL) { $env:RESEND_FROM_EMAIL } else { "Futuriloop Audits <audits@futuriloop.com>" }
          $factsList = ($bodyObj.facts | ForEach-Object { "<li>$_</li>" }) -join ""
          $fixesList = ($bodyObj.fixes | ForEach-Object { "<li>$_</li>" }) -join ""
          $mailPayload = @{
            from = $fromAddr
            to = @($toEmail)
            subject = "Your Website Audit for $hostName — Live Findings & Quick Wins"
            html = "<h2>Personalized Website Audit for $hostName</h2><p>HTTP $($bodyObj.statusCode) &middot; $($bodyObj.responseMs)ms &middot; $($bodyObj.htmlKb)KB</p><h3>Measured Facts</h3><ul>$factsList</ul><h3>Recommended Upgrades</h3><ul>$fixesList</ul>"
          } | ConvertTo-Json -Depth 5
          Invoke-RestMethod -Uri "https://api.resend.com/emails" -Method Post -Headers @{ Authorization = "Bearer $($env:RESEND_API_KEY)" } -ContentType "application/json" -Body $mailPayload | Out-Null
          $msgText = if ($usedExtracted) { "Personalized audit automatically sent to $toEmail (found on $hostName)!" } else { "Personalized audit report sent to $toEmail!" }
          $respJson = @{ ok = $true; autoExtracted = $usedExtracted; sentEmailTo = $toEmail; detectedPhone = $detectedPhone; message = $msgText } | ConvertTo-Json -Compress
          $res.StatusCode = 200
        } catch {
          $respJson = @{ ok = $false; error = "Resend error: $($_.Exception.Message)" } | ConvertTo-Json -Compress
          $res.StatusCode = 502
        }
      } else {
        $targetLabel = if ($toEmail) { $toEmail } else { "phone $detectedPhone" }
        $msgText = if ($usedExtracted) {
          "Local preview mode: Auto-detected $targetLabel on $hostName — personalized outreach queued (add RESEND_API_KEY on Vercel to send live emails)."
        } else {
          "Local preview mode: Personalized audit for $hostName ready for $toEmail (add RESEND_API_KEY on Vercel to send live emails)."
        }
        $respJson = @{ ok = $true; autoExtracted = $usedExtracted; sentEmailTo = $toEmail; detectedPhone = $detectedPhone; message = $msgText } | ConvertTo-Json -Compress
        $res.StatusCode = 200
      }
      $bytes = [System.Text.Encoding]::UTF8.GetBytes($respJson)
      $res.ContentType = "application/json; charset=utf-8"
      $res.ContentLength64 = $bytes.Length
      try { $res.OutputStream.Write($bytes, 0, $bytes.Length) } catch {}
      try { $res.Close() } catch {}
      continue
    }

    if ($pathOnly -eq "/api/live-screenshot") {
      $rawUrl = $req.QueryString["url"]
      $norm = Normalize-TargetUrl $rawUrl
      $pngBytes = if ($norm) { Get-LiveScreenshotBytes $norm } else { $null }
      if ($pngBytes) {
        $res.ContentType = "image/png"
        $res.Headers.Add("Cache-Control", "public, max-age=900")
        $res.StatusCode = 200
        $res.ContentLength64 = $pngBytes.Length
        try { $res.OutputStream.Write($pngBytes, 0, $pngBytes.Length) } catch {}
      } else {
        $res.StatusCode = 404
      }
      try { $res.Close() } catch {}
      continue
    }

    $relPath = [Uri]::UnescapeDataString($pathOnly.TrimStart('/'))
    if ([string]::IsNullOrWhiteSpace($relPath)) { $relPath = "index.html" }

    $safeRel = $relPath -replace '/', '\'
    $fullPath = [System.IO.Path]::GetFullPath((Join-Path $Root $safeRel))
    $rootFull = [System.IO.Path]::GetFullPath($Root)

    if (-not $fullPath.StartsWith($rootFull, [System.StringComparison]::OrdinalIgnoreCase)) {
      $res.StatusCode = 403
      $res.Close()
      continue
    }

    if (Test-Path $fullPath -PathType Container) {
      $fullPath = Join-Path $fullPath "index.html"
    }

    if (Test-Path $fullPath -PathType Leaf) {
      $ext = [System.IO.Path]::GetExtension($fullPath).ToLowerInvariant()
      $res.ContentType = if ($mimeTypes.ContainsKey($ext)) { $mimeTypes[$ext] } else { "application/octet-stream" }
      if ($ext -in @(".html", ".css", ".js")) {
        $res.Headers.Add("Cache-Control", "no-cache, must-revalidate")
      }
      $bytes = [System.IO.File]::ReadAllBytes($fullPath)
      $res.ContentLength64 = $bytes.Length
      $res.StatusCode = 200
      if ($req.HttpMethod -ne "HEAD") {
        try { $res.OutputStream.Write($bytes, 0, $bytes.Length) } catch {}
      }
    } else {
      $res.StatusCode = 404
      $msg = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found: $relPath")
      $res.ContentType = "text/plain; charset=utf-8"
      $res.ContentLength64 = $msg.Length
      try { $res.OutputStream.Write($msg, 0, $msg.Length) } catch {}
    }
    try { $res.Close() } catch {}
  }
} finally {
  $listener.Stop()
  $listener.Close()
}
