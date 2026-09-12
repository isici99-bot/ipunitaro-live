from pathlib import Path
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
import zipfile

out = Path("attached_assets/toss_submission")
out.mkdir(parents=True, exist_ok=True)
p = Presentation()
p.slide_width = Inches(13.333)
p.slide_height = Inches(9)

def text(slide, x, y, w, h, value, size=16, bold=False):
    box = slide.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    tf = box.text_frame
    tf.word_wrap = True
    for i, line in enumerate(value.split("\n")):
        para = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        para.text = line
        para.font.name = "Malgun Gothic"
        para.font.size = Pt(size)
        para.font.bold = bold
        para.font.color.rgb = RGBColor.from_string("24334A")

def slide(title):
    s = p.slides.add_slide(p.slide_layouts[6])
    text(s, .35, .18, 12.6, .55, title, 23, True)
    return s

s = slide("석우타로 · 이푸니타로 결제경로")
text(s, .7, 1.15, 12, 6.7,
     "상호명: 석우타로 / 대표자: 김우석\n"
     "사업자등록번호: 877-17-02181\n"
     "통신판매업신고번호: 2025-서울마포-2128\n"
     "홈페이지: https://ipunitaro.com / MID: ipunitcv2v\n"
     "사업장 주소(홈페이지 표기): 서울시 마포구 월드컵로36길 14 416호\n"
     "연락처(홈페이지 표기): 02-2612-2062 / isici99@ipuni.com\n\n"
     "상품: 타로 리딩 1회 · 4카드 스프레드 · 1,900원\n"
     "단건 결제 / 정기결제·자동갱신 없음\n"
     "비회원 구매 가능: 로그인 및 테스트 계정 불필요\n"
     "홈페이지 안내 기준: 미이용 시 구매일로부터 1년 이내 이용\n\n"
     "사용자 제공 원본 캡처: 2026-09-12, 화면 내 PC 시각 참조\n"
     "테스트 결제 연동 상태의 심사용 자료 · 실제 승인 완료 증빙 아님", 20)

items = [
("01. 홈페이지 접속", "1789178940617", "https://ipunitaro.com/ · 서비스 소개 및 리딩 진입 화면"),
("02. 하단 사업자정보 및 구매 진입", "1789178965696", "https://ipunitaro.com/ · 사업자정보, 고객센터 및 ‘리딩 이용권 구매하기’"),
("03. 상품 선택 · 비회원 구매", "1789179001022", "타로 리딩 1회 1,900원 · 4카드 스프레드 · 정기결제 없음 · 로그인 없이 구매"),
("04. 주문정보 · 서비스 제공기간 · 환불규정", "1789179023656", "https://ipunitaro.com/kakaopay-checkout · 별도 정책 URL: https://ipunitaro.com/refund-policy"),
("05. 결제수단 선택", "1789179043700", "https://ipunitaro.com/kakaopay-checkout · 신용카드 및 간편결제 진입"),
("06. 토스페이먼츠 주문 확인", "1789179060295", "https://ipunitaro.com/toss-checkout · 상품 및 1,900원 확인 (캡처상 토스페이 선택)"),
("07. 약관 동의 및 결제 요청", "1789179083245", "https://ipunitaro.com/toss-checkout · 필수 약관 동의 후 ‘1,900원 결제하기’"),
("08. 토스페이 간편결제 입력 화면", "1789179106505", "간편결제 참고 경로 · 카드사 인증 화면과 구분 · 원본 화면 유지"),
("09. 토스 앱 알림 대기 화면", "1789179145927", "간편결제 참고 경로 · 앱에서 진행하도록 안내하는 단계이며 승인 완료 증빙 아님"),
("10. 카드사 선택 화면", "1789179260361", "토스 테스트 결제창 · 상품명/1,900원/비씨(페이북) 선택 항목 확인 · BC 인증 화면은 별도 보완 필요"),
("11. 하나카드 인증 진입 화면", "1789181245246", "하나카드 인증 안내 원본 · 실제 결제 완료 증빙 아님 · 비씨(페이북) 인증 화면은 별도 보완 필요"),
("12. 비씨(페이북) 선택 · 약관 동의 전", "1789181333171", "토스 결제창에서 비씨(페이북) 선택 확인 · 1,900원 · ‘다음’ 이후 카드사 인증 화면은 별도 보완 필요"),
]
for title, stamp, note in items:
    s = slide(title)
    # Preserve the entire desktop screenshot, including address bar and taskbar.
    s.shapes.add_picture(f"attached_assets/image_{stamp}.png", Inches(.35), Inches(.93), width=Inches(12.63))
    text(s, .4, 8.13, 12.5, .65, note, 14)
    s.notes_slide.notes_text_frame.text = (
        f"사용자 제공 원본: image_{stamp}.png. 크롭·합성 없이 전체 화면 삽입. "
        "시각은 원본 작업표시줄 참조. 승인·계약 완료를 증명하는 자료가 아님."
    )
dest = out / "ipunitaro_payment_path_bc_selected.pptx"
p.save(dest)
with zipfile.ZipFile(dest) as z:
    assert z.testzip() is None
check = Presentation(dest)
assert len(check.slides) == 13
assert sum(sh.shape_type == 13 for s in check.slides for sh in s.shapes) == 12
print(f"Verified: {dest}, 13 slides, 12 complete original screenshots")