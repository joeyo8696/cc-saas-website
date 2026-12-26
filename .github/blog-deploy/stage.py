"""Stage only the tracked public blog files, keeping deployment config private."""
from pathlib import Path
import shutil
import subprocess
import sys
from urllib.parse import urlsplit
from xml.etree import ElementTree

root = Path("cf/blog")
out = Path(sys.argv[1])
out.mkdir(parents=True, exist_ok=False)
paths = subprocess.check_output(["git", "ls-files", "-z", "--", str(root)]).decode()
for name in paths.rstrip("\0").split("\0"):
    source = Path(name)
    relative = source.relative_to(root)
    if relative == Path("wrangler.toml"):
        continue
    if source.is_symlink() or any(part.startswith(".") for part in relative.parts):
        raise SystemExit(f"Unexpected blog file: {relative}")
    if relative.parts[0] not in {"assets", "images", "posts"} and str(relative) not in {
        "index.html", "robots.txt", "sitemap.xml", "404.html", "_headers", "_redirects"
    }:
        raise SystemExit(f"Review new public path before deploying: {relative}")
    target = out / relative
    target.parent.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(source, target)

pages = ElementTree.parse(out / "sitemap.xml").findall("./{*}url/{*}loc")
if not pages or not (out / "index.html").is_file():
    raise SystemExit("Missing blog homepage or empty sitemap")
for loc in pages:
    url = urlsplit(loc.text)
    path = url.path.lstrip("/")
    page = out / (f"{path}.html" if path else "index.html")
    if url.netloc != "blog.casecompass.io" or not page.is_file():
        raise SystemExit(f"Missing or unexpected sitemap destination: {loc.text}")
print(f"Staged {len(pages)} sitemap pages for blog.casecompass.io")
