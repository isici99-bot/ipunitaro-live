import fitz
doc = fitz.open("attached_assets/토스페이먼츠_결제경로_파일_1785964403517.pdf")
print("pages:", doc.page_count)
for i, page in enumerate(doc):
    pix = page.get_pixmap(matrix=fitz.Matrix(2,2))
    pix.save(f".agents/outputs/pdf_page_{i+1:02d}.png")
