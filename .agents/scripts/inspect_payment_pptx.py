from pathlib import Path
from pptx import Presentation

source = Path("attached_assets/payment_path/ipunitaro_payment_path.pptx")
prs = Presentation(source)
print(f"slides={len(prs.slides)} size={prs.slide_width}/{prs.slide_height}")
for index, slide in enumerate(prs.slides, 1):
    print(f"\n--- slide {index} ---")
    for shape_index, shape in enumerate(slide.shapes, 1):
        kind = shape.shape_type
        name = shape.name
        text = getattr(shape, "text", "").strip().replace("\n", " | ")
        extra = ""
        if shape.shape_type == 13:
            extra = f" image={shape.image.filename} {shape.image.size[0]}x{shape.image.size[1]}"
        print(f"{shape_index}: type={kind} name={name!r} text={text!r}{extra}")