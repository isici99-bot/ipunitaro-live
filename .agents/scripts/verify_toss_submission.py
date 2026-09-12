from __future__ import annotations

import zipfile
from pathlib import Path

from pptx import Presentation


path = Path("attached_assets/toss_submission/ipunitaro_payment_path_review.pptx")
checks = []

with zipfile.ZipFile(path) as archive:
    bad = archive.testzip()
    names = archive.namelist()
    checks.append(("zip_integrity", bad is None))
    checks.append(("zip_has_slides", any(name.startswith("ppt/slides/slide") for name in names)))
    checks.append(("zip_has_media", any(name.startswith("ppt/media/") for name in names)))

prs = Presentation(path)
checks.append(("slide_count_10", len(prs.slides) == 10))
for index, slide in enumerate(prs.slides, start=1):
    texts = [shape.text.strip() for shape in slide.shapes if hasattr(shape, "text") and shape.text.strip()]
    images = [shape for shape in slide.shapes if shape.shape_type == 13]
    checks.append((f"slide_{index}_has_text", bool(texts)))
    if index in {3, 4, 5, 6, 7, 8}:
        checks.append((f"slide_{index}_has_image", bool(images)))
    print(f"slide={index} texts={len(texts)} images={len(images)}")

all_text = "\n".join(
    shape.text
    for slide in prs.slides
    for shape in slide.shapes
    if hasattr(shape, "text")
)
required = [
    "₩1,900",
    "4카드",
    "비회원",
    "1년",
    "ipunitcv2v",
    "환불",
    "BC",
    "주소창",
    "PC 시계",
]
for term in required:
    checks.append((f"text_{term}", term in all_text))

for name, passed in checks:
    print(f"{'PASS' if passed else 'FAIL'} {name}")

failed = [name for name, passed in checks if not passed]
if failed:
    raise SystemExit("Verification failed: " + ", ".join(failed))
print(f"Verified {path} ({path.stat().st_size} bytes)")