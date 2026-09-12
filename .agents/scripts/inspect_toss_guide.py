import fitz
from pathlib import Path
out = Path("/tmp/toss-guide")
out.mkdir(exist_ok=True)
doc = fitz.open("attached_assets/토스페이먼츠_홈페이지_결제경로_제작_가이드_1789177464827.pdf")
print("Pages:", len(doc))
for i in [1, 2, 3, 5, 11, 14]:
    if i < len(doc):
        doc[i].get_pixmap(matrix=fitz.Matrix(1, 1)).save(str(out / f"page-{i+1}.png"))