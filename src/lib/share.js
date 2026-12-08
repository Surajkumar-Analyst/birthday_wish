import LZString from 'lz-string';

export function encodeConfig(config) {
  try {
    return LZString.compressToEncodedURIComponent(JSON.stringify(config));
  } catch (error) {
    console.error('Could not encode config', error);
    return '';
  }
}

export function decodeConfig(value) {
  if (!value) return null;
  try {
    const json = LZString.decompressFromEncodedURIComponent(value);
    if (!json) return null;
    const parsed = JSON.parse(json);
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch (error) {
    console.error('Could not decode shared config', error);
    return null;
  }
}

export function readHashConfig() {
  try {
    const hash = window.location.hash || '';
    if (hash.startsWith('#data=')) return decodeConfig(hash.slice(6));
    const params = new URLSearchParams(window.location.search);
    const data = params.get('data');
    if (data) return decodeConfig(data);
  } catch (error) {
    console.error(error);
  }
  return null;
}

export function buildShareUrl(config, { edit = false, baseUrl } = {}) {
  const data = encodeConfig(config);
  const base = baseUrl || `${window.location.origin}${window.location.pathname}`;
  const params = new URLSearchParams();
  if (edit) params.set('edit', 'true');
  const query = params.toString();
  return `${base}${query ? `?${query}` : ''}#data=${data}`;
}

export function downloadFile(filename, contents, mime = 'text/plain') {
  try {
    const blob = new Blob([contents], { type: mime });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    return true;
  } catch (error) {
    console.error('Download failed', error);
    return false;
  }
}

export function buildStandaloneHtml(config) {
  const shareUrl = buildShareUrl(config);
  const safeUrl = shareUrl.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>A Birthday Surprise</title>
    <meta http-equiv="refresh" content="0; url=${safeUrl}" />
    <style>
      html,body{height:100%;margin:0;background:#3a060c;color:#ffd6e0;font-family:system-ui,sans-serif;display:grid;place-items:center}
      .card{text-align:center;padding:2rem;border-radius:1.5rem;background:rgba(255,214,224,.08);border:1px solid rgba(255,214,224,.25)}
      a{color:#ffd6e0}
    </style>
  </head>
  <body>
    <div class="card">
      <p>Opening your birthday surprise…</p>
      <p><a href="${safeUrl}">Tap here if nothing happens</a></p>
    </div>
    <script>window.location.replace(${JSON.stringify(shareUrl)});</script>
  </body>
</html>`;
}
