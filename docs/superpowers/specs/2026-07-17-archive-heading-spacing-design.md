# 아카이브 섹션 상단 여백 축소 + 헤딩-비주얼 간격 확대

## 배경

아카이브 섹션(초록 배경, `FeatureTimeline.tsx`)에서 두 가지 여백 조정 요청:
1. "02 아카이브" 위쪽 공백이 너무 넓다.
2. "연도별로 걸어온 과정을 기록합니다." 헤딩과 "아카이브 비주얼" 이미지 박스 사이 여백을 2배로 넓혀야 한다.

## 요구사항

- 콘텐츠 wrapper의 상단 padding만 축소한다. 하단 padding(섹션 하단 여백)은 그대로 유지한다.
  - 데스크톱: `md:py-36`(상하 144px 대칭) → 상단만 `md:pt-24`(96px), 하단 `md:pb-36`(144px, 기존 유지)
  - 모바일: `py-24`(상하 96px 대칭) → 상단만 `pt-16`(64px), 하단 `pb-24`(96px, 기존 유지)
- 헤딩(`<h2>`)과 이미지+텍스트 그리드 사이 간격(`mt-16`, 64px)을 2배(`mt-32`, 128px)로 늘린다.

## 설계

`FeatureTimeline.tsx`에서 두 곳을 수정한다:

1. 콘텐츠 wrapper: `px-6 py-24 md:pl-20 md:pr-[112px] md:py-36` → `px-6 pt-16 pb-24 md:pl-20 md:pr-[112px] md:pt-24 md:pb-36`
2. 헤딩-비주얼 간격: `<div className="relative mt-16 flex-1">` → `<div className="relative mt-32 flex-1">`

## 범위 밖

- 좌우 padding(`px-6`, `md:pl-20`, `md:pr-[112px]`)은 변경하지 않는다.
- 인디케이터 위치는 변경하지 않는다.
