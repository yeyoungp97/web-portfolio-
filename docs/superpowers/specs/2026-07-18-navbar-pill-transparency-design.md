# Navbar Pill 버튼 배경 투명도 조정

## 배경

`Navbar.tsx`의 nav 링크 pill 버튼(작업/프로젝트/아카이브/소개)이 `bg-surface-primary`(완전 불투명, `#f3f3f0`)를 사용 중이다. 헤더(`<header>`) 자체는 스크롤 상태에 따라 `bg-surface-primary/40` 또는 `/80`의 반투명 + `backdrop-blur`를 적용하지만, 그 안의 pill 버튼은 완전 불투명이라 스크롤 시 회색/초록 배경 위에서 버튼만 튀어 보인다.

## 변경 사항

- [Navbar.tsx:75](/Users/young/Documents/coding/web%20portfolio/src/components/Navbar.tsx#L75)의 nav 링크 pill 클래스에서 `bg-surface-primary` → `bg-surface-primary/60`
- hover 시 배경(`bg-surface-secondary`)은 변경하지 않고 완전 불투명 유지 — hover 상태의 명확한 대비를 위해
- 스크롤 여부(`isScrolled`)에 따른 분기는 이미 존재하는 크기/padding 트랜지션과 무관하게, 배경 투명도는 스크롤 상태와 무관하게 동일한 `/60` 값을 유지

## 범위 밖

- 헤더(`<header>`) 자체의 배경 투명도는 변경하지 않음 (이미 반투명 + blur 적용됨)
- 모바일 드롭다운 메뉴(line 106~127)의 링크는 배경이 없는 상태라 영향받지 않음, 변경 대상 아님
- 언어 토글 버튼은 배경이 없으므로 변경 대상 아님

## 검증

- 로컬 브라우저에서 스크롤하며 회색/초록 섹션 배경 위로 pill 버튼이 자연스럽게 섞이는지 확인
- hover 시 여전히 명확한 대비로 클릭 가능함이 드러나는지 확인
