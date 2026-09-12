from __future__ import annotations

import io
import json
import zipfile
from datetime import datetime, timedelta, timezone
from pathlib import Path

from PIL import Image
from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_AUTO_SHAPE_TYPE
from pptx.enum.text import MSO_ANCHOR, PP_ALIGN
from pptx.util import Inches, Pt


ROOT = Path(__file__).resolve().parents[2]
CAPTURE_DIR = ROOT / ".agents" / "outputs" / "ipunitaro_captures"
OLD_PPTX = ROOT / "attached_assets" / "payment_path" / "ipunitaro_payment_path.pptx"
OUTPUT_DIR = ROOT / "attached_assets" / "toss_submission"
OUTPUT_PPTX = OUTPUT_DIR / "ipunitaro_payment_path_review.pptx"
OUTPUT_CHECKLIST = OUTPUT_DIR / "ipunitaro_payment_path_review_checklist.txt"

NAVY = RGBColor(25, 44, 72)
BLUE = RGBColor(45, 103, 210)
SKY = RGBColor(235, 243, 255)
CREAM = RGBColor(255, 251, 241)
INK = RGBColor(36, 43, 52)
MUTED = RGBColor(91, 105, 123)
AMBER = RGBColor(214, 139, 22)
RED = RGBColor(173, 54, 47)
GREEN = RGBColor(37, 124, 84)
WHITE = RGBColor(255, 255, 255)

SLIDE_W = Inches(13.333333)
SLIDE_H = Inches(7.5)
MARGIN_X = Inches(0.48)
CONTENT_TOP = Inches(1.17)
CONTENT_BOTTOM = Inches(7.02)


def capture_metadata(filename: str) -> dict:
    return json.loads((CAPTURE_DIR / filename).with_suffix(".json").read_text())


def format_capture_time(iso: str) -> str:
    utc_dt = datetime.fromisoformat(iso.replace("Z", "+00:00"))
    kst_dt = utc_dt.astimezone(timezone(timedelta(hours=9)))
    return f"{kst_dt:%Y-%m-%d %H:%M:%S} KST / {utc_dt:%Y-%m-%d %H:%M:%S} UTC"


def set_run_font(run, size: float, color=INK, bold=False, name="Arial"):
    run.font.name = name
    run.font.size = Pt(size)
    run.font.bold = bold
    run.font.color.rgb = color


def add_textbox(slide, text, x, y, w, h, size=16, color=INK, bold=False,
                align=PP_ALIGN.LEFT, valign=MSO_ANCHOR.TOP, margin=0.04,
                font="Arial"):
    shape = slide.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    shape.fill.background()
    shape.line.fill.background()
    tf = shape.text_frame
    tf.clear()
    tf.margin_left = Inches(margin)
    tf.margin_right = Inches(margin)
    tf.margin_top = Inches(margin)
    tf.margin_bottom = Inches(margin)
    tf.vertical_anchor = valign
    paragraphs = text.split("\n")
    for idx, line in enumerate(paragraphs):
        p = tf.paragraphs[0] if idx == 0 else tf.add_paragraph()
        p.alignment = align
        p.space_after = Pt(1)
        run = p.add_run()
        run.text = line
        set_run_font(run, size, color, bold, font)
    return shape


def add_rich_textbox(slide, lines, x, y, w, h, margin=0.08):
    """lines: iterable of (text, size, color, bold, level)."""
    shape = slide.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    shape.fill.background()
    shape.line.fill.background()
    tf = shape.text_frame
    tf.clear()
    tf.word_wrap = True
    tf.margin_left = Inches(margin)
    tf.margin_right = Inches(margin)
    tf.margin_top = Inches(margin)
    tf.margin_bottom = Inches(margin)
    for idx, (text, size, color, bold, level) in enumerate(lines):
        p = tf.paragraphs[0] if idx == 0 else tf.add_paragraph()
        p.level = level
        p.space_after = Pt(4 if level == 0 else 2)
        run = p.add_run()
        run.text = text
        set_run_font(run, size, color, bold)
    return shape


def add_rect(slide, x, y, w, h, fill, line=None, radius=False):
    shape_type = MSO_AUTO_SHAPE_TYPE.ROUNDED_RECTANGLE if radius else MSO_AUTO_SHAPE_TYPE.RECTANGLE
    shape = slide.shapes.add_shape(shape_type, Inches(x), Inches(y), Inches(w), Inches(h))
    shape.fill.solid()
    shape.fill.fore_color.rgb = fill
    shape.line.color.rgb = line or fill
    if radius:
        shape.adjustments[0] = 0.08
    return shape


def add_header(slide, section: str, title: str, page: int):
    add_rect(slide, 0, 0, 13.333333, 0.92, NAVY)
    add_textbox(slide, section.upper(), 0.52, 0.18, 2.25, 0.23, size=9,
                color=RGBColor(178, 205, 246), bold=True)
    add_textbox(slide, title, 0.52, 0.40, 10.9, 0.38, size=22,
                color=WHITE, bold=True)
    add_textbox(slide, f"{page:02d}", 12.15, 0.34, 0.62, 0.26, size=11,
                color=RGBColor(205, 220, 242), bold=True, align=PP_ALIGN.RIGHT)


def add_footer(slide, source_url: str, capture_time: str | None = None, extra: str = ""):
    add_rect(slide, 0, 7.08, 13.333333, 0.42, RGBColor(244, 247, 251))
    parts = [source_url]
    if capture_time:
        parts.append(f"캡처 {capture_time}")
    if extra:
        parts.append(extra)
    add_textbox(slide, "  |  ".join(parts), 0.52, 7.18, 12.25, 0.16,
                size=7.2, color=MUTED, valign=MSO_ANCHOR.MIDDLE)


def add_image_contain(slide, image_path_or_stream, x, y, w, h, border=True):
    if hasattr(image_path_or_stream, "seek"):
        image_path_or_stream.seek(0)
        image = Image.open(image_path_or_stream)
        image_w, image_h = image.size
        image_path_or_stream.seek(0)
        source = image_path_or_stream
    else:
        image = Image.open(image_path_or_stream)
        image_w, image_h = image.size
        source = str(image_path_or_stream)
    box_w, box_h = Inches(w), Inches(h)
    scale = min(box_w / image_w, box_h / image_h)
    draw_w, draw_h = int(image_w * scale), int(image_h * scale)
    left = Inches(x) + int((box_w - draw_w) / 2)
    top = Inches(y) + int((box_h - draw_h) / 2)
    slide.shapes.add_picture(source, left, top, width=draw_w, height=draw_h)
    if border:
        line = slide.shapes.add_shape(
            MSO_AUTO_SHAPE_TYPE.RECTANGLE, Inches(x), Inches(y), box_w, box_h
        )
        line.fill.background()
        line.line.color.rgb = RGBColor(212, 220, 231)
        line.line.width = Pt(0.7)
    return draw_w / 914400, draw_h / 914400


def add_callout(slide, title, body, x, y, w, h, fill=SKY, accent=BLUE):
    add_rect(slide, x, y, w, h, fill, line=RGBColor(207, 219, 235), radius=True)
    add_rect(slide, x, y, 0.08, h, accent, line=accent, radius=False)
    add_textbox(slide, title, x + 0.22, y + 0.18, w - 0.36, 0.28,
                size=12, color=accent, bold=True)
    add_textbox(slide, body, x + 0.22, y + 0.55, w - 0.38, h - 0.68,
                size=10.2, color=INK, margin=0.01)


def add_capture_slide(prs, page, title, capture_name, url, body_lines,
                      source_note="", image_w=8.45, image_h=5.48, warning=False):
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    add_header(slide, "실제 공개 URL 캡처", title, page)
    image_path = CAPTURE_DIR / f"{capture_name}.png"
    metadata = capture_metadata(capture_name)
    add_image_contain(slide, image_path, 0.45, 1.22, image_w, image_h)
    add_rich_textbox(slide, body_lines, 9.12, 1.25, 3.72, 3.88)
    if warning:
        add_callout(slide, "원본성 확인 필요", source_note, 9.12, 5.28, 3.72, 1.10,
                    fill=RGBColor(255, 247, 234), accent=AMBER)
    elif source_note:
        add_callout(slide, "캡처 범위", source_note, 9.12, 5.28, 3.72, 1.10,
                    fill=RGBColor(245, 250, 255), accent=BLUE)
    add_footer(slide, url, format_capture_time(metadata["capturedAtUtc"]),
               "브라우저 주소창·PC 시계 미포함")
    return slide


def create_deck():
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    prs = Presentation()
    prs.slide_width = SLIDE_W
    prs.slide_height = SLIDE_H
    blank = prs.slide_layouts[6]

    # 1. Cover
    slide = prs.slides.add_slide(blank)
    add_rect(slide, 0, 0, 13.333333, 7.5, CREAM)
    add_rect(slide, 0, 0, 13.333333, 0.18, BLUE)
    add_textbox(slide, "TOSS PAYMENTS  /  REVIEW SUBMISSION", 0.62, 0.62, 6.0, 0.28,
                size=11, color=BLUE, bold=True)
    add_textbox(slide, "이푸니타로 홈페이지\n결제경로 (단건 결제)", 0.62, 1.32, 8.7, 1.25,
                size=30, color=NAVY, bold=True)
    add_textbox(slide, "실제 공개 URL 화면 기반 보완본", 0.66, 2.78, 6.7, 0.34,
                size=15, color=AMBER, bold=True)
    add_rect(slide, 0.62, 3.45, 5.7, 1.62, WHITE, line=RGBColor(223, 229, 238), radius=True)
    add_rich_textbox(slide, [
        ("사이트", 10, MUTED, True, 0),
        ("https://ipunitaro.com", 15, NAVY, True, 0),
        ("상품", 10, MUTED, True, 0),
        ("타로 리딩 1회 · 4카드 스프레드 · ₩1,900", 13, INK, False, 0),
        ("이용 조건", 10, MUTED, True, 0),
        ("비회원 구매 · 단건 결제 · 미이용 시 구매일로부터 1년", 12, INK, False, 0),
    ], 0.88, 3.66, 5.2, 1.28, margin=0)
    add_callout(slide, "제출 전 확인", "본 자료는 결제·인증·개인정보 입력 없이\n실제 공개 URL의 화면만 캡처했습니다.\n주소창·PC 시계 원본 캡처는 별도 보완이 필요합니다.", 8.02, 1.45, 4.45, 1.78,
                fill=SKY, accent=BLUE)
    add_callout(slide, "연동 식별 정보", "MID  ipunitcv2v\n키 값은 기재하거나 변경하지 않았습니다.", 8.02, 3.62, 4.45, 1.25,
                fill=RGBColor(245, 248, 255), accent=NAVY)
    add_textbox(slide, "작성 기준: Toss Payments 홈페이지 결제경로 제작 가이드\n가이드 최종 작성일 표기: 2024-07-01", 0.66, 6.42, 6.8, 0.46,
                size=9.4, color=MUTED)
    add_textbox(slide, "최종 파일  /  ipunitaro_payment_path_review.pptx", 8.02, 6.45, 4.62, 0.24,
                size=9, color=MUTED, align=PP_ALIGN.RIGHT)

    # 2. Overview
    slide = prs.slides.add_slide(blank)
    add_header(slide, "심사 정보", "결제경로 요약 및 제출 조건", 2)
    add_callout(slide, "가이드 기준 순서", "표지/가맹점 정보 → 하단 사업자 정보 → 환불규정 →\n회원가입·로그인 경로(비회원 생략 사유) → 상품 선택 →\n결제수단 → 약관 동의 → 토스 카드창", 0.55, 1.25, 6.05, 1.55,
                fill=SKY, accent=BLUE)
    add_callout(slide, "판매 정보", "상품: 타로 리딩 1회\n가격: ₩1,900\n구성: 4카드 스프레드\n결제: 단건 1회 (정기결제·자동갱신 없음)\n최대 이용기간: 구매일로부터 1년 (미이용 시)", 6.82, 1.25, 5.96, 2.02,
                fill=RGBColor(242, 249, 242), accent=GREEN)
    add_callout(slide, "비회원 구매", "공개 URL에서 회원가입·로그인 없이 상품 선택 후 결제 페이지로 진입합니다.\n따라서 가이드의 회원가입/로그인 캡처는 비회원 구매 가능 사유를 본 슬라이드에 기록하고 생략했습니다.", 0.55, 3.15, 6.05, 1.55,
                fill=RGBColor(255, 247, 234), accent=AMBER)
    add_callout(slide, "가맹점 / 연동", "상호명: 석우타로  ·  대표자: 김우석\n사업자등록번호: 877-17-02181\n통신판매업신고번호: 2025-서울마포-2128\nMID: ipunitcv2v", 6.82, 3.50, 5.96, 1.58,
                fill=RGBColor(247, 247, 250), accent=NAVY)
    add_textbox(slide, "캡처 범위: 공개 URL에서 화면 상태를 확인했으며 실제 결제·인증·개인정보 입력·승인은 진행하지 않음.", 0.62, 5.35, 12.0, 0.35,
                size=12, color=RED, bold=True)
    add_footer(slide, "https://ipunitaro.com", None, "검토용 요약 / 실제 공개 URL 기준")

    # 3. Home and footer
    home = capture_metadata("01-home")
    add_capture_slide(prs, 3, "메인 화면 + 하단 사업자 정보", "01-home", "https://ipunitaro.com/", [
        ("확인 항목", 12, BLUE, True, 0),
        ("• 타로 리딩 서비스와 4카드 이용권 안내", 11, INK, False, 0),
        ("• 구매 내역 / 리딩 이용권 구매하기 노출", 11, INK, False, 0),
        ("• 화면 하단에 상호·대표자·사업자번호·통신판매업 신고번호·주소·전화·이메일 표기", 11, INK, False, 0),
        ("• 정기 구독/자동 갱신 상품 노출 없음", 11, INK, False, 0),
    ], "하단 사업자 정보는 실제 캡처에 포함됨. 캡처 시스템 특성상 브라우저 크롬/PC 시계는 포함되지 않음.")

    # 4. Refund policy
    add_capture_slide(prs, 4, "이용약관 및 환불규정", "02-refund-policy", "https://ipunitaro.com/refund-policy", [
        ("서비스 제공 기간", 12, BLUE, True, 0),
        ("• 결제 즉시 타로 리딩 1회 제공", 11, INK, False, 0),
        ("• 미이용 시 구매일로부터 1년 이내 이용 가능", 11, INK, False, 0),
        ("환불 기준", 12, BLUE, True, 0),
        ("• 미이용 시 결제 후 7일 이내 전액 환불 가능", 11, INK, False, 0),
        ("• 결제수단 동일 환불 / 영업일 3~5일", 11, INK, False, 0),
        ("• 서비스 제공 완료·7일 경과·부당 이용 시 환불 불가", 11, INK, False, 0),
    ], "가이드의 환불규정 캡처 항목을 실제 공개 URL에서 확보.")

    # 5. Product selection/non-member
    add_capture_slide(prs, 5, "상품 선택 및 비회원 구매 경로", "03-product-selection", "https://ipunitaro.com/", [
        ("선택 상품", 12, BLUE, True, 0),
        ("• 타로 리딩 1회 / ₩1,900", 11, INK, False, 0),
        ("• 4카드 스프레드 · 기본 해석 · 갤러리 접근", 11, INK, False, 0),
        ("• 필요한 때마다 1회씩 결제", 11, INK, False, 0),
        ("비회원 구매 사유", 12, AMBER, True, 0),
        ("• 로그인/회원가입 화면 없이 상품 모달에서 결제 페이지로 진입", 11, INK, False, 0),
        ("• 가이드상 비회원 구매 가능 시 회원가입/로그인 경로 생략 가능", 11, INK, False, 0),
    ], "상품 선택 모달에서 결제 버튼만 확인하고 결제 제출은 하지 않음.")

    # 6. Payment method
    add_capture_slide(prs, 6, "토스 결제 페이지: 주문·결제수단 선택", "04-toss-checkout-before-submit", "https://ipunitaro.com/toss-checkout", [
        ("주문 정보", 12, BLUE, True, 0),
        ("• 상품: 타로 리딩 1회", 11, INK, False, 0),
        ("• 수량/이용 횟수: 1개", 11, INK, False, 0),
        ("• 결제 금액: ₩1,900", 11, INK, False, 0),
        ("결제수단", 12, BLUE, True, 0),
        ("• 신용/체크카드 (모든 국내 카드사 지원)", 11, INK, False, 0),
        ("• 토스페이 · 카카오페이 · 네이버페이", 11, INK, False, 0),
    ], "주문·결제수단·약관 및 환불정책 영역이 한 화면에 표시됨.")

    # 7. Agreement
    add_capture_slide(prs, 7, "약관 및 환불 정책 동의", "05-toss-checkout-agreement", "https://ipunitaro.com/toss-checkout", [
        ("동의 상태", 12, GREEN, True, 0),
        ("• 필수 약관 동의만 선택한 상태", 11, INK, False, 0),
        ("• 결제 버튼은 눌렀지만 실제 카드번호·본인정보·인증은 입력하지 않음", 11, INK, False, 0),
        ("화면 문구", 12, BLUE, True, 0),
        ("• 서비스 제공 기간: 미이용 시 구매일로부터 1년", 11, INK, False, 0),
        ("• 취소·환불 기준 및 접수 이메일/전화 확인", 11, INK, False, 0),
    ], "약관 체크 상태 확인 후 결제창 진입을 시도했으나, 입력/인증/승인은 진행하지 않음.")

    # 8. Existing card window
    slide = prs.slides.add_slide(blank)
    add_header(slide, "카드 결제경로", "토스 카드창 (기존 자료 재사용)", 8)
    with zipfile.ZipFile(OLD_PPTX) as archive:
        old_card = io.BytesIO(archive.read("ppt/media/image7.png"))
    add_image_contain(slide, old_card, 0.45, 1.23, 8.45, 5.45)
    add_rich_textbox(slide, [
        ("화면에서 확인되는 항목", 12, BLUE, True, 0),
        ("• 토스페이먼츠 결제 방법 선택창", 11, INK, False, 0),
        ("• 신용·체크카드 영역 및 국내 카드사 선택", 11, INK, False, 0),
        ("• BC(비씨/페이북) 선택 항목 표시", 11, INK, False, 0),
        ("사용 제한", 12, RED, True, 0),
        ("이 자료는 기존 PPT의 image7을 재사용한 것으로 최신 여부와 원본 캡처 방식이 확인되지 않았습니다.", 11, INK, False, 0),
    ], 9.12, 1.30, 3.72, 3.82)
    add_callout(slide, "보완 필수", "기존 이미지에는 주소창/PC 시각이 포함되어 있으나 합성 여부와 원본성 확인이 불가합니다.\n이를 실제 원본 캡처 요건 충족으로 주장하지 않습니다.\n심사 제출 전 데스크톱 원본 캡처로 교체 필요.", 9.12, 5.27, 3.72, 1.20,
                fill=RGBColor(255, 243, 241), accent=RED)
    add_footer(slide, "https://ipunitaro.com/toss-checkout", "기존 이미지 표시 시각 2026-08-14 02:11 KST",
               "기존 자료 / 최신 여부 불명확 / 원본성 보완 필요")

    # 9. BC authentication status
    slide = prs.slides.add_slide(blank)
    add_header(slide, "카드 결제경로", "BC 카드 인증 진입 화면", 9)
    add_rect(slide, 0.58, 1.45, 7.65, 4.72, RGBColor(249, 251, 254), line=RGBColor(207, 217, 231), radius=True)
    add_textbox(slide, "미확보", 1.02, 2.02, 6.8, 0.62, size=30, color=RED, bold=True, align=PP_ALIGN.CENTER)
    add_textbox(slide, "실제 개인정보 입력·인증·결제 승인 금지 조건을 우선하여\nBC 인증 화면 진입 단계는 진행하지 않았습니다.", 1.02, 2.90, 6.8, 0.78,
                size=15, color=INK, align=PP_ALIGN.CENTER)
    add_textbox(slide, "BC 인증 진입 캡처는 심사 제출 전, 테스트/비실명 환경에서\n승인 직전 단계까지만 별도 확보해야 합니다.", 1.02, 4.22, 6.8, 0.76,
                size=13, color=MUTED, align=PP_ALIGN.CENTER)
    add_callout(slide, "현재 상태", "실제 공개 URL에서 카드 선택 전 단계까지만 확인했습니다.\nBC 인증 화면을 가짜 이미지·합성 화면으로 대체하지 않았습니다.", 8.65, 1.68, 4.05, 1.42,
                fill=RGBColor(255, 243, 241), accent=RED)
    add_callout(slide, "다음 보완", "토스 결제창에서 BC 선택 후 본인정보/카드정보 입력 없이 진입 화면을 원본으로 캡처하고, 승인 버튼은 누르지 마세요.", 8.65, 3.52, 4.05, 1.58,
                fill=RGBColor(255, 247, 234), accent=AMBER)
    add_footer(slide, "https://ipunitaro.com/toss-checkout", None,
               "BC 인증 미확보 / 합성하지 않음")

    # 10. Verification and gaps
    slide = prs.slides.add_slide(blank)
    add_header(slide, "검증 및 보완", "PPT 검증 결과와 미충족 요건", 10)
    add_textbox(slide, "확보·반영 상태", 0.58, 1.22, 4.2, 0.30, size=14, color=GREEN, bold=True)
    add_textbox(slide, "✓ 실제 공개 URL 홈/사업자 정보\n✓ 환불규정·이용기간 1년\n✓ 비회원 구매 생략 이유\n✓ 상품 선택: 4카드·₩1,900 단건\n✓ 결제수단 및 약관 동의\n✓ MID ipunitcv2v 기재", 0.72, 1.62, 5.75, 2.25, size=12, color=INK)
    add_textbox(slide, "미충족·제출 전 보완", 6.82, 1.22, 5.3, 0.30, size=14, color=RED, bold=True)
    add_textbox(slide, "□ 주소창 + PC 시각이 포함된 원본 데스크톱 캡처\n□ 토스 카드창의 최신 원본 캡처로 기존 이미지 교체\n□ BC 인증 진입 화면(개인정보 입력·승인 전) 확보\n□ 실제 제출 시 화면/연동 상태와 MID 최종 일치 확인", 6.96, 1.62, 5.55, 2.35, size=12, color=INK)
    add_callout(slide, "검증 방법", "PPTX ZIP 구조 확인, 슬라이드별 텍스트·이미지 누락 확인, 캡처 메타데이터(주소·일시) 확인을 수행했습니다.\n실제 결제·인증·개인정보 입력·승인은 수행하지 않았습니다.", 0.58, 4.45, 5.85, 1.42,
                fill=SKY, accent=BLUE)
    add_callout(slide, "중요", "본 보완본은 주소창·PC 시계 원본 요건을 충족했다고 주장하지 않습니다. 화면 캡처 도구가 브라우저 크롬을 제공하지 않아 별도 보완이 필요합니다.", 6.82, 4.45, 5.85, 1.42,
                fill=RGBColor(255, 243, 241), accent=RED)
    add_footer(slide, "https://ipunitaro.com", None, "최종 검토 전 체크리스트 동봉")

    prs.core_properties.title = "이푸니타로 홈페이지 결제경로 (단건 결제) - Toss Payments 심사용"
    prs.core_properties.subject = "실제 공개 URL 기반 결제경로 보완본"
    prs.core_properties.author = "이푸니타로"
    prs.save(OUTPUT_PPTX)


def create_checklist():
    lines = [
        "이푸니타로 Toss Payments 심사 제출용 결제경로 보완 체크리스트",
        "최종 산출물: attached_assets/toss_submission/ipunitaro_payment_path_review.pptx",
        "",
        "[기재 정보]",
        "• URL: https://ipunitaro.com",
        "• 상호명: 석우타로",
        "• 대표자명: 김우석",
        "• 사업자등록번호: 877-17-02181",
        "• 통신판매업신고번호: 2025-서울마포-2128",
        "• 사업장주소: 서울시 마포구 월드컵로36길 14 416호",
        "• 대표전화: 02-2612-2062",
        "• 대표이메일: isici99@ipuni.com",
        "• 상품: 타로 리딩 1회 / 4카드 스프레드",
        "• 가격: 1,900원",
        "• 결제 유형: 단건 결제 (정기결제·자동 갱신 없음)",
        "• 비회원 구매: 가능 (회원가입·로그인 경로 생략)",
        "• 최대 이용기간: 구매일로부터 1년 (미이용 시)",
        "• MID: ipunitcv2v",
        "",
        "[PPT에 반영한 화면]",
        "☑ 표지 및 제출 정보",
        "☑ 실제 공개 URL 메인 화면 + 하단 사업자 정보",
        "☑ 이용약관 및 환불규정",
        "☑ 비회원 구매 생략 이유",
        "☑ 상품선택(4카드, 1,900원, 단건)",
        "☑ 결제수단 선택(신용/체크카드, 토스페이, 카카오페이, 네이버페이)",
        "☑ 약관 및 환불 정책 동의 상태",
        "☑ 토스 카드창: 기존 PPT 이미지 재사용(최신 여부 불명확 표시)",
        "☐ BC 인증 진입 화면: 미확보",
        "",
        "[심사 제출 전 반드시 보완할 사항]",
        "1. 가이드가 요구하는 주소창 + PC 시각 포함 원본 데스크톱 캡처를 확보하세요.",
        "   이번 캡처는 브라우저 캡처 도구가 웹페이지 영역만 제공하여 주소창/PC 시계가 없습니다.",
        "   PPT의 URL·캡처 일시 표기는 원본 캡처 요건을 대체한다고 주장하지 않습니다.",
        "2. 토스 카드창은 기존 PPT image7을 사용했으며 최신 여부와 원본성 확인이 불가합니다.",
        "   실제 승인 전 카드창을 원본으로 다시 캡처하여 교체하세요.",
        "3. BC 카드 인증 진입 화면은 확보하지 않았습니다. 테스트/비실명 환경에서",
        "   카드번호·본인정보·인증번호 입력 없이 진입 화면만 캡처하고 승인하지 마세요.",
        "4. 실제 심사 제출 시 사이트 화면, 결제 연동 상태, MID(ipunitcv2v)가 최종 일치하는지 확인하세요.",
        "5. 키 값은 PPT에 기재하지 않았고, 사이트/키를 변경하지 않았습니다.",
        "",
        "[금지·준수 확인]",
        "☑ 실제 결제 승인 없음",
        "☑ 카드번호·개인정보 입력 없음",
        "☑ 인증번호·BC 인증 진행 없음",
        "☑ 가짜 주소창/시계 합성 없음",
        "☑ 기존 이미지의 최신 여부를 숨기지 않음",
    ]
    OUTPUT_CHECKLIST.write_text("\n".join(lines) + "\n", encoding="utf-8")


if __name__ == "__main__":
    create_deck()
    create_checklist()
    print(OUTPUT_PPTX)
    print(OUTPUT_CHECKLIST)