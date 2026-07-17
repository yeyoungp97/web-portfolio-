# 아카이브 섹션 비주얼 화면 정중앙 배치 (데스크톱)

## 배경

아카이브 섹션에서 헤딩("연도별로 걸어온 과정을 기록합니다.")이 위쪽 공간을 차지하기 때문에, 이미지+텍스트 그리드는 지금까지 "헤딩 아래 남은 공간"의 중앙에 배치되어 왔다 — 화면 전체의 정중앙은 아니었다. 헤딩과 무관하게 비주얼을 항상 화면(스크롤 sticky 영역) 정중앙에 오도록 요청받았다.

## 요구사항

- 데스크톱(`md` 이상)에서: 이미지+텍스트 그리드를 헤딩의 위치/높이와 무관하게, sticky 스크롤 영역(`h-[calc(100vh-80px)]`) 전체 높이 기준 정중앙에 절대 위치로 배치한다.
- 헤딩(eyebrow + h2)은 지금처럼 위쪽에 그대로 유지한다 — 헤딩의 위치나 스타일은 변경하지 않는다.
- 헤딩이 길어지거나 화면이 낮을 경우 헤딩과 비주얼이 겹칠 수 있다는 트레이드오프를 감수한다(사용자 확인 완료).
- 모바일(`md` 미만)은 기존 방식(헤딩 아래 순서대로 쌓이는 레이아웃) 그대로 유지한다 — 변경하지 않는다.

## 설계

`FeatureTimeline.tsx`에서 세 곳을 수정한다:

1. 콘텐츠 wrapper(`mx-auto flex h-full max-w-(--container-page) flex-col px-6 pt-16 pb-24 md:pl-20 md:pr-[112px] md:pt-24 md:pb-36`)에 `relative`를 추가한다. 이렇게 해야 아래 2번의 `md:absolute` 자식이 (position:sticky인 바깥 컨테이너가 아니라) 이 wrapper의 padding box를 기준으로 위치를 잡는다 — `mx-auto max-w-(--container-page)` 중앙 정렬은 유지되면서, wrapper 자신의 padding(패딩)은 무시하고 wrapper의 전체 높이(`h-full`)를 그대로 채우게 된다.

2. 그리드 영역 wrapper(`<div className="relative mt-16 flex-1">`)를 `<div className="relative mt-16 flex-1 md:absolute md:inset-0 md:mt-0">`로 변경한다. `md` 미만에서는 기존과 동일하게 동작(`relative mt-16 flex-1`만 적용)하고, `md` 이상에서는 `absolute`+`inset-0`이 우선 적용되어 헤딩의 높이와 무관하게 콘텐츠 wrapper의 전체 높이를 채운다.

3. `motion.div`의 className에 `md:pl-20 md:pr-[112px]`를 추가한다. 그리드 영역이 `md:absolute`가 되면서 wrapper 자신의 좌우 padding(`md:pl-20 md:pr-[112px]`)을 더 이상 상속받지 못하므로, 같은 값을 `motion.div`에 직접 지정해 헤딩과의 좌우 정렬을 맞춘다. (`md` 미만에서는 이 클래스가 적용되지 않으므로 모바일 레이아웃에는 영향 없음.)

이미 존재하는 `md:items-center`(그리드 행 세로 중앙 정렬)는 그대로 유지 — 이제 이 정렬이 "헤딩 아래 남은 공간"이 아니라 "sticky 영역 전체 높이" 기준으로 계산되므로, 자연스럽게 화면 정중앙에 비주얼이 위치하게 된다.

## 범위 밖

- 헤딩 자체의 위치/스타일/패딩은 변경하지 않는다.
- 모바일 레이아웃은 변경하지 않는다.
- 스크롤 인디케이터(`ArchiveScrollIndicator`)는 변경하지 않는다.
