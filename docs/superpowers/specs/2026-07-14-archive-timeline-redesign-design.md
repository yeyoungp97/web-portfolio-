# 02 아카이브 섹션 개편 설계

## 배경

`src/components/FeatureTimeline.tsx`(id="archive", 초록 배경 `bg-brand-primary`) 섹션에 대한 4가지 요구사항:

1. 초록 배경 위/아래 여백을 현재의 1.5배로.
2. 아카이브 비주얼의 초기 위치를 "2024" 글자 상단과 맞추고, 그 위로 올라오지 않게. — **논의 끝에 이번 작업 범위에서 제외.** (3번 요구사항으로 채택한 "고정 높이 슬롯 안 중앙 정렬" 구조에서는 비주얼이 스크롤과 무관하게 슬롯 내부에 항상 고정돼 있어, "2024와 상단 정렬 후 아래로 이동" 같은 동적 위치 변화 자체가 발생하지 않기 때문. 사용자 확인 하에 생략.)
3. 스크롤 중에도 아카이브 비주얼이 (네비바를 제외한) 화면 중앙에 위치.
4. 스크롤에 맞춰 연도별 리스트가 자체 영역 안에서만 스크롤되고, 중앙에 있는 연도에 맞춰 비주얼 내용이 전환.

## 중요한 선행 조사: 되살리는 이전 구현

git 히스토리 조사 결과, 정확히 이 기능(리스트 자체 스크롤 + IntersectionObserver 기반 비주얼 전환)이 2026-07-10에 커밋 `288d5f6`("Direction-aware navbar, pinned archive visual, footer reveal motion")으로 이미 구현되었다가, 이후 `35bdbf2`로 통째로 revert된 이력이 있다. revert는 네비바/푸터 변경까지 묶인 커밋 전체에 대한 것이었고, 아카이브 부분 자체의 문제 때문인지는 확인되지 않음 — 사용자 확인 결과 이 구조를 그대로 되살려 진행하기로 함.

## 범위

- 수정 대상은 `src/components/FeatureTimeline.tsx` 단일 파일.
- 이 구조는 이미 한 번 구현·동작이 확인된 코드(되살리는 것)라 새로 설계하는 것보다 기술적 리스크가 낮음.
- 이번 작업에서 새로 추가되는 부분: 여백 1.5배(요구사항 1, 이전 커밋에는 없었음), 부드러운 페이드 전환(이전 커밋은 즉시 전환이었음 — `framer-motion` 사용).

## 1. 세로 여백 1.5배

```tsx
<div className="mx-auto max-w-(--container-page) px-6 py-16 md:px-20 md:py-24">
```
→
```tsx
<div className="mx-auto max-w-(--container-page) px-6 py-24 md:px-20 md:py-36">
```
(py-16(64px)→py-24(96px), md:py-24(96px)→md:py-36(144px), 각각 정확히 1.5배)

## 2. (제외)

## 3+4. 리스트 자체 스크롤 + IntersectionObserver 기반 비주얼 전환

이전 커밋(`288d5f6`)의 `FeatureTimeline.tsx` 구조를 되살린다:

- 연도 리스트(`<ol>`)를 `md:h-[560px] md:overflow-y-auto md:pr-4 [&::-webkit-scrollbar]:hidden`인 `<div>`로 감싸 자체 스크롤 영역으로 만든다.
- 각 `<li>`에 ref를 달아 `itemRefs`에 저장.
- `useEffect`에서 `IntersectionObserver`를 생성 — `root`는 리스트 스크롤 박스 자신, `threshold: 0.5`, `rootMargin: "-35% 0px -35% 0px"`(박스 중앙 30% 지점을 감지 라인으로 좁힘). 가장 intersectionRatio가 높은 항목의 인덱스를 `activeIndex` state로 저장.
- 활성 항목의 타임라인 점(dot)은 `bg-white`, 나머지는 `bg-white/30`으로 구분(이전 커밋과 동일).
- 비주얼 패널은 `<div className="flex h-[560px] items-center">` 안에 기존 `aspect-[3/4]` 박스를 넣어 슬롯 중앙에 고정 배치(sticky 없음, 페이지 스크롤에 영향받지 않음 — 리스트가 자체 스크롤되는 동안 비주얼 슬롯 자체는 그 자리에 그대로 있음).
- 비주얼 텍스트: `{activeEntry.year} — {t(ARCHIVE_TIMELINE.visualPlaceholder)}` (예: "2024 — 아카이브 비주얼"). 실제 이미지 에셋이 없어 텍스트 플레이스홀더를 연도별로 바꾸는 방식(다른 곳의 `PROJECT_CASE_STUDY.bannerPlaceholder` 등과 동일 패턴).
- **이전 커밋과의 차이점**: 텍스트 전환 시 즉시 바뀌던 것을 `framer-motion`의 `AnimatePresence` + `motion.span key={activeEntry.slug}`로 부드러운 크로스페이드(opacity fade)로 바꾼다. `framer-motion`은 이미 의존성에 있으나(package.json) 프로젝트 내에서 실제 사용된 적은 없음 — 이번이 첫 사용처가 된다.

## 에러 처리 / 엣지 케이스

- `md:` 프리픽스가 붙은 클래스들이라 모바일(`md` 미만)에서는 리스트 자체 스크롤 박스가 비활성화되고(높이 제한 없음, 전체 페이지 스크롤에 자연스럽게 포함), 비주얼 패널 자체도 `hidden md:block`으로 모바일에서는 보이지 않음 — 기존 동작과 동일하게 유지.
- `IntersectionObserver`는 컴포넌트 언마운트 시 `disconnect()`로 정리.
- 리스트 항목이 4개뿐이라 `overflow-y-auto` 박스의 실제 스크롤 가능 여부는 콘텐츠 높이와 560px 슬롯 높이에 따라 달라짐 — 만약 4개 항목이 560px 안에 다 들어간다면 스크롤은 사실상 발생하지 않고 `activeIndex`는 항상 0(2024)로 유지됨(정상 동작, 별도 처리 불필요).

## 테스트 관점

- 초록 배경 위/아래 여백이 이전보다 확연히 넓어졌는지.
- (데스크톱 폭에서) 연도 리스트 영역에 마우스를 올리고 스크롤하면 리스트만 그 박스 안에서 스크롤되고, 페이지 전체는 그대로인지.
- 리스트를 스크롤해 다른 연도가 중앙에 오면, 비주얼 텍스트가 해당 연도로 부드럽게 페이드 전환되는지. 타임라인의 점(dot)도 활성 연도에 맞게 밝아지는지.
- 모바일 폭에서는 비주얼 패널이 보이지 않고 리스트가 페이지 스크롤에 자연스럽게 포함되는 기존 동작이 유지되는지.
