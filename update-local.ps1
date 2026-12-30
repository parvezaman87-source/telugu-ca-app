[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$monthsTe = @{
  1 = "జనవరి"; 2 = "ఫిబ్రవరి"; 3 = "మార్చి"; 4 = "ఏప్రిల్"
  5 = "మే"; 6 = "జూన్"; 7 = "జూలై"; 8 = "ఆగస్టు"
  9 = "సెప్టెంబర్"; 10 = "అక్టోబర్"; 11 = "నవంబర్"; 12 = "డిసెంబర్"
}

$now = Get-Date
$dateTe = "$($now.Day) $($monthsTe[$now.Month]) $($now.Year)"
$dateEn = $now.ToString("d MMMM yyyy", [System.Globalization.CultureInfo]::InvariantCulture)

$blockRegex = "(?i)(సెక్యూరిటీ గార్డుల|వెరిఫికేషన్|పోలీసుల ఆదేశాలు|security guard|police verification|సీజ్|కేసు|ఢీకొట్టిన|ప్రమాదం|హత్య|ఆత్మహత్య|దొంగతనం|అరెస్ట్|దాడి|ఘర్షణ|మృతి|గాయాలు|సినిమా|హీరో|హీరోయిన్|ట్రైలర్|రాశిఫలాలు|వాస్తు|బంగారం ధర|accident|seized|murder|suicide|theft|robbery|arrested|clash|injured|killed|box office|trailer|horoscope|gold rate|silver rate|viral video|crime)"
$allowRegex = "(?i)(భారత్|కేంద్ర|ప్రధాని|రాష్ట్రపతి|నీతి ఆయోగ్|పథకం|బిల్లు|చట్టం|సవరణ|రాజ్యాంగం|సుప్రీంకోర్టు|హైకోర్టు|కమిటీ|కమిషన్|నివేదిక|సూచీ|ర్యాంక్|అవార్డు|పురస్కారం|నోబెల్|పద్మ|నియామకం|గవర్నర్|సదస్సు|ఒప్పందం|ఇస్రో|డీఆర్డీఓ|ఉపగ్రహం|క్వాంటం|బడ్జెట్|ఆర్బీఐ|సెబీ|జీడీపీ|జీఎస్టీ|రైల్వే|మెట్రో|ప్రాజెక్టు|నోటిఫికేషన్|విద్యా విధానం|డీఎస్సీ|టెట్|scheme|yojana|bill|act|amendment|constitution|supreme court|high court|committee|commission|report|index|ranking|award|prize|padma|nobel|appointed|governor|summit|mou|treaty|isro|drdo|satellite|missile|budget|rbi|sebi|gdp|inflation|gst|railway|vande bharat|project|national park|ramsar|climate|olympics|world cup|cabinet|parliament|assembly|policy|mission|census|gi tag|unesco|tgpsc|appsc|dsc|tet|rrb|ssc|upsc)"

$feeds = @(
  @{ lang = "te"; cat = "జాతీయం"; q = "(భారత్ OR కేంద్ర ప్రభుత్వం OR కేంద్ర కేబినెట్ OR ప్రధాని OR రాష్ట్రపతి OR నీతి ఆయోగ్) when:7d" },
  @{ lang = "te"; cat = "జాతీయం"; q = "site:eenadu.net (భారత్ OR కేంద్ర OR జాతీయ OR పథకం) when:7d" },
  @{ lang = "en"; cat = "సైన్స్ & టెక్"; q = "(ISRO OR DRDO OR satellite OR quantum OR semiconductor OR missile OR Gaganyaan) when:7d" },
  @{ lang = "en"; cat = "ఆర్థికం"; q = "(RBI OR GDP OR GST OR inflation OR repo rate OR SEBI OR World Bank OR IMF) when:7d" },
  @{ lang = "en"; cat = "క్రీడలు"; q = "(India medal OR champion OR title OR chess OR badminton OR hockey OR Olympics OR World Cup) when:7d" },
  @{ lang = "en"; cat = "అవార్డులు"; q = "(India award OR prize OR Nobel OR Padma OR Sahitya Akademi OR Booker OR honour) when:7d" },
  @{ lang = "en"; cat = "పర్యావరణం & భౌగోళికం"; q = "(India Ramsar OR tiger reserve OR national park OR wildlife OR climate OR biodiversity OR cyclone) when:7d" },
  @{ lang = "te"; cat = "పర్యావరణం & భౌగోళికం"; q = "(పర్యావరణం OR వాతావరణం OR రామ్‌సర్ OR పులుల అభయారణ్యం OR జాతీయ ఉద్యానవనం) when:7d" },
  @{ lang = "te"; cat = "రాజ్యాంగం & పాలన"; q = "(రాజ్యాంగం OR సుప్రీంకోర్టు OR పార్లమెంట్ OR బిల్లు OR సవరణ) when:7d" },
  @{ lang = "te"; cat = "విద్య & ఉద్యోగాలు"; q = "(TGPSC OR APPSC OR DSC OR టెట్ OR నోటిఫికేషన్ OR ఉద్యోగాలు) when:7d" },
  @{ lang = "te"; cat = "తెలంగాణ"; q = "site:ntnews.com when:7d" },
  @{ lang = "te"; cat = "తెలంగాణ"; q = "site:v6velugu.com when:7d" },
  @{ lang = "te"; cat = "ఆంధ్రప్రదేశ్"; q = "site:eenadu.net when:7d" },
  @{ lang = "te"; cat = "ఆంధ్రప్రదేశ్"; q = "site:sakshi.com when:7d" },
  @{ lang = "te"; cat = "ఆంధ్రప్రదేశ్"; q = "site:andhrajyothy.com when:7d" },
  @{ lang = "en"; cat = "జాతీయం"; q = "site:thehindu.com when:7d" },
  @{ lang = "en"; cat = "జాతీయం"; q = "site:indianexpress.com when:7d" },
  @{ lang = "en"; cat = "ఆర్థికం"; q = "site:livemint.com when:7d" },
  @{ lang = "en"; cat = "జాతీయం"; q = "site:pib.gov.in when:7d" },
  @{ lang = "en"; cat = "ఆర్థికం"; q = "site:business-standard.com when:7d" },
  @{ lang = "te"; cat = "అంతర్జాతీయం"; q = "(ఐక్యరాజ్యసమితి OR బ్రిక్స్ OR జీ20 OR ఒప్పందం OR సదస్సు) when:7d" },
  @{ lang = "te"; cat = "సైన్స్ & టెక్"; q = "(ఇస్రో OR డీఆర్డీఓ OR ఉపగ్రహం OR క్వాంటం OR AI) when:7d" },
  @{ lang = "te"; cat = "క్రీడలు"; q = "(టైటిల్ OR పతకం OR ఛాంపియన్ OR ఆసియా కప్ OR ప్రపంచ కప్) when:7d" }
)

$items = @()
$seen = @{}

foreach ($f in $feeds) {
  $encoded = [uri]::EscapeDataString($f.q)
  $locale = if ($f.lang -eq "en") { "hl=en-IN&gl=IN&ceid=IN:en" } else { "hl=te&gl=IN&ceid=IN:te" }
  $url = "https://news.google.com/rss/search?q=$encoded&$locale"

  try {
    Start-Sleep -Milliseconds 1500
    $resp = Invoke-WebRequest -Uri $url -UseBasicParsing -Headers @{ "User-Agent" = "Mozilla/5.0" } -TimeoutSec 20
    [xml]$xml = $resp.Content
    $count = 0
    foreach ($entry in $xml.rss.channel.item) {
      $rawTitle = ([System.Net.WebUtility]::HtmlDecode(($entry.title -replace '<[^>]+>', ' ')) -replace '\s+', ' ').Trim()
      if (-not $rawTitle) { continue }
      $cleanTitle = ($rawTitle -replace '\s+-\s+[^-]+$', '').Trim()
      if (-not $cleanTitle) { $cleanTitle = $rawTitle }
      if ($cleanTitle -match $blockRegex -or $cleanTitle -notmatch $allowRegex) { continue }
      if ($seen.ContainsKey($cleanTitle)) { continue }
      $seen[$cleanTitle] = $true

      $sourceName = if ($entry.source -and $entry.source.'#text') { $entry.source.'#text'.Trim() } else { "Eenadu" }
      $summary = "మూలం: $sourceName"
      $prefix = if ($f.cat -eq "తెలంగాణ") {
        "TGPSC / SI Bit: "
      } elseif ($f.cat -eq "ఆంధ్రప్రదేశ్") {
        "APPSC / DSC Bit: "
      } elseif ($f.cat -eq "సైన్స్ & టెక్" -or $f.cat -eq "క్రీడలు") {
        "RRB / SSC Bit: "
      } else {
        "UPSC / SSC Bit: "
      }

      $id = [int64]($now.ToString("yyyyMMdd") + ($items.Count + 1).ToString("000"))
      $items += [ordered]@{
        id = $id
        category = $f.cat
        lang = $f.lang
        date = if ($f.lang -eq "en") { $dateEn } else { $dateTe }
        title = $prefix + $cleanTitle
        summary = $summary
        link = [string]$entry.link
        isCustom = $true
      }
      $count++
      if ($count -ge 5) { break }
    }
  } catch {
    Write-Host ("ERR: " + $_.Exception.Message)
  }
}

Write-Host ("COUNT: " + $items.Count)
if ($items.Count -gt 0) {
  $json = $items | ConvertTo-Json -Depth 4
  $outPath = Join-Path $PSScriptRoot "daily-feed.js"
  [System.IO.File]::WriteAllText($outPath, "window.LOCAL_DAILY_NEWS = $json;", (New-Object System.Text.UTF8Encoding($false)))
}
