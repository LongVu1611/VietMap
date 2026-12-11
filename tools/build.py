"""Gộp demo thành dist/vietmap.html (mở trực tiếp được) và dist/artifact.html (để đăng lên claude.ai).
Thư viện bản đồ và font vẫn tải từ CDN."""
import re, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
read = lambda p: (root / p).read_text(encoding="utf-8")
html = read("index.html")
# Bản một file tải thư viện bản đồ từ CDN cho nhẹ; trang web thật dùng bản trong vendor/.
html = html.replace('src="vendor/maplibre-gl.js"', 'src="https://cdn.jsdelivr.net/npm/maplibre-gl@5.24.1/dist/maplibre-gl.js"')
html = re.sub(r'<link rel="stylesheet" href="((?:css|vendor)/[^"]+)">', lambda m: "<style>\n" + read(m[1]) + "\n</style>", html)
html = re.sub(r'<script src="(js/[^"]+)"></script>', lambda m: "<script>\n" + read(m[1]) + "\n</script>", html)
(root / "dist").mkdir(exist_ok=True)
(root / "dist/vietmap.html").write_text(html, encoding="utf-8")
body = re.sub(r'<!doctype html>|</?html[^>]*>|</?head>|</?body>|<meta charset[^>]*>|<meta name="viewport"[^>]*>', '', html)
(root / "dist/artifact.html").write_text(body.lstrip(), encoding="utf-8")
print(len(html.encode()) // 1024, "KB")
