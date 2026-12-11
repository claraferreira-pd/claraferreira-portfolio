"""Build the portfolio site from src/ into the repository root.

Usage: python3 scripts/build.py

The site is a few static files, served as-is by Vercel:
  index.html                  every page: Home, About and both case studies
  img/                        photos, screenshots, logos and project recordings
  billing/index.html          Subscription Management prototype
  checker/                    Design Confidence Checker prototype
  Clara-Ferreira-Resume.pdf   the resume linked from the menu and footer
"""
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "src"

def copy_dir(src: Path, dst: Path) -> None:
    shutil.rmtree(dst, ignore_errors=True)
    shutil.copytree(src, dst)

def main() -> None:
    shutil.copy2(SRC / "index.html", ROOT / "index.html")
    shutil.copy2(SRC / "Clara-Ferreira-Resume.pdf", ROOT / "Clara-Ferreira-Resume.pdf")
    copy_dir(SRC / "img", ROOT / "img")
    copy_dir(SRC / "billing", ROOT / "billing")
    copy_dir(SRC / "prototype" / "checker", ROOT / "checker")
    # the billing prototype loads the checker's Inter files, so both must ship together
    missing = [p for p in ("checker/fonts/Inter_24pt-Regular.woff2",) if not (ROOT / p).exists()]
    if missing:
        raise SystemExit(f"Missing files: {missing}")
    print("Built index.html, img/, billing/, checker/ and the resume PDF")

if __name__ == "__main__":
    main()
