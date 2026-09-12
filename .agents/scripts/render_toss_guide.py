from pathlib import Path
import fitz

source = Path("attached_assets/토스페이먼츠_홈페이지_결제경로_제작_가이드_1789177464827.pdf")
out_dir = Path(".agents/outputs/toss_guide_pages")
out_dir.mkdir(parents=True, exist_ok=True)

doc = fitz.open(source)
print(f"pages={doc.page_count}")
for index, page in enumerate(doc):
    text = page.get_text("text").strip()
    print(f"page={index + 1} chars={len(text)}")
    if text:
        print(text[:500].replace("\n", " | "))
    pix = page.get_pixmap(matrix=fitz.Matrix(2, 2), alpha=False)
    output = out_dir / f"page-{index + 1:02d}.png"
    pix.save(output)
    print(f"rendered={output}")