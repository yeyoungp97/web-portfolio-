# Dia Browser Design System & Interaction Guide

이 문서는 [Dia Browser](https://www.diabrowser.com/)의 시각적 언어와 인터랙션 모델을 분석하여 개발자가 즉시 구현할 수 있도록 작성된 가이드입니다.

---

## 1. Color Palette

Dia의 컬러 팔레트는 깨끗하고 전문적인 느낌을 주며, 특히 미묘한 오프화이트와 깊은 다크 톤의 대비를 사용합니다.

| Category | Color Name | Hex Code | Usage |
| :--- | :--- | :--- | :--- |
| **Background** | Background Primary | `#FFFFFF` | 메인 배경 (Light Mode) |
| | Background Secondary | `#F7F7F7` | 섹션 구분 및 카드 배경 |
| | Background Deep | `#000000` | 히어로 섹션 및 푸터 배경 |
| **Typography** | Text Primary | `#1A1A1A` | 제목 및 본문 강조 (Light) |
| | Text Secondary | `#555555` | 부설명 및 보조 텍스트 |
| | Text Muted | `#999999` | 캡션 및 메타데이터 |
| | Text Inverse | `#FFFFFF` | 다크 배경 위 텍스트 |
| **Point Color** | Accent Blue | `#0066FF` | 브랜드 강조색, 링크, 활성 상태 |
| | Accent Green | `#00C853` | 긍정적 상태 표시 |
| **Border** | Border Light | `#E5E5E5` | 카드 테두리 및 구분선 |
| | Border Focus | `#1A1A1A` | 입력창 포커스 및 버튼 테두리 |

---

## 2. Typography

Dia는 현대적인 산세리프 폰트를 사용하여 가독성과 세련미를 동시에 잡고 있습니다. (유사 폰트: Inter, Geist, SF Pro)

### Heading Rules
- **Font Family:** `Geist`, `Inter`, `system-ui`, sans-serif
- **H1 (Hero):** `Size: 4.5rem (72px)`, `Weight: 700 (Bold)`, `Line-height: 1.1`, `Letter-spacing: -0.04em`
- **H2 (Section):** `Size: 2.5rem (40px)`, `Weight: 600 (SemiBold)`, `Line-height: 1.2`, `Letter-spacing: -0.02em`
- **H3 (Component):** `Size: 1.5rem (24px)`, `Weight: 500 (Medium)`, `Line-height: 1.4`

### Body Rules
- **Body Large:** `Size: 1.125rem (18px)`, `Weight: 400`, `Line-height: 1.6`
- **Body Regular:** `Size: 1rem (16px)`, `Weight: 400`, `Line-height: 1.6`, `Color: #555555`
- **Caption:** `Size: 0.875rem (14px)`, `Weight: 400`, `Line-height: 1.4`, `Color: #999999`

---

## 3. Spacing & Grid

- **Container Max-width:** `1280px` (Desktop 중심)
- **Section Padding:** `Vertical: 120px`, `Horizontal: 24px`
- **Grid System:** 12-Column Grid
- **Gutter (Gap):** `32px` (컴포넌트 간 간격)
- **Safe Area:** 모바일 기준 `16px` 좌우 여백

---

## 4. UI Elements

### Buttons
- **Primary Button:**
  - `Background: #000000`, `Text: #FFFFFF`
  - `Border-radius: 9999px` (Pill shape)
  - `Padding: 12px 24px`
  - `Font-weight: 500`
- **Secondary Button:**
  - `Background: transparent`, `Border: 1px solid #E5E5E5`
  - `Border-radius: 9999px`

### Cards & Containers
- **Border-radius:** `16px` (표준 카드), `24px` (대형 섹션 카드)
- **Box-shadow:**
  - `Default: 0 4px 6px -1px rgba(0, 0, 0, 0.05)`
  - `Hover: 0 20px 25px -5px rgba(0, 0, 0, 0.1)`
- **Glassmorphism (Blur):** `backdrop-filter: blur(12px) saturate(180%)`, `background: rgba(255, 255, 255, 0.7)`

---

## 5. Interaction & Animation Guide (Core)

개발자가 CSS/JS로 구현해야 할 핵심 애니메이션 규칙입니다.

### Scroll Reveal (Scroll-triggered)
- **Effect:** Fade-in + Slide-up (30px)
- **Duration:** `0.8s`
- **Timing Function:** `cubic-bezier(0.2, 0.8, 0.2, 1)` (Smooth ease-out)
- **Staggering:** 리스트 요소는 `0.1s` 간격으로 순차적 노출

### Hover State
- **Cards:**
  - `Transform: translateY(-8px)`
  - `Shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1)`
  - `Transition: all 0.3s ease-in-out`
- **Buttons:**
  - `Opacity: 0.9` (Primary)
  - `Background: #F0F0F0` (Secondary)
  - `Transition: background-color 0.2s ease`

### Sticky Header
- **Behavior:** 스크롤 시 상단 고정, 배경에 `blur` 효과 적용 및 투명도 조절
- **Transition:** `height 0.3s ease`, `background-color 0.3s ease`

---

이 가이드는 Dia Browser의 웹사이트 분석 결과를 바탕으로 작성되었습니다. 추가적인 세부 컴포넌트(입력폼, 모달 등)가 필요하시면 말씀해 주세요.

---

> **복구 기록:** 이 문서는 원래 2026-07-10 오전 이 프로젝트의 `README.md`였으나, 같은 날 오후 다른 세션이 삭제하고 "Semaloop / Obsidian Meadow" 디자인 시스템으로 프로젝트를 재스캐폴드했습니다. VS Code 로컬 히스토리에서 원문을 복구하여 `docs/references/`에 보존합니다. 사용자는 현재 Semaloop 버전을 유지하기로 결정했으며, 이 문서는 향후 점진적 디자인 반영을 위한 참고 자료로 둡니다.
