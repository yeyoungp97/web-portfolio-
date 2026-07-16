# GNB 방향별 모션 속도 개편 설계

## 배경

`src/components/Navbar.tsx`의 스크롤 연동 축소/확장 애니메이션에 대한 요청 2가지:

1. 아래로 스크롤할 때(축소 방향) GNB 모션을 더 빠르게.
2. 아래에서 위로 스크롤할 때 GNB가 원래 디자인으로 돌아오는 모션을 즉시 발동.

## 배경 조사 — 관련 이력

동일한 요청(요청 2번, "위로 스크롤 시 즉시 원래 크기로")이 과거 `288d5f6` 커밋("Direction-aware navbar, pinned archive visual, footer reveal motion")에서 한 번 구현된 적이 있으나, 아카이브 섹션 개편 등 다른 변경사항과 함께 묶여 `35bdbf2`에서 전체 되돌려졌다. 이후 아카이브 부분은 여러 차례 재설계된 이력(`de3743d`, `4d1ed38` 등)이 있는 반면 Navbar 로직 자체가 문제였다는 근거는 없어, 이번에 동일 접근을 재사용한다.

## 범위

- 수정 대상은 `src/components/Navbar.tsx` 단일 파일.
- 스크롤 임계값(`8px`) 자체나 다른 UI 요소(로고, 언어 토글 텍스트 등)의 디자인은 변경하지 않는다 — 오직 (a) `isScrolled` 상태가 바뀌는 시점의 판정 로직과 (b) 각 트랜지션의 `duration` 값만 방향에 따라 달라지도록 바꾼다.

## 1. 스크롤 방향 감지 로직

현재:
```tsx
useEffect(() => {
  const handleScroll = () => setIsScrolled(window.scrollY > 8);
  handleScroll();
  window.addEventListener("scroll", handleScroll, { passive: true });
  return () => window.removeEventListener("scroll", handleScroll);
}, []);
```

변경 후 (과거 `288d5f6`에서 쓰인 것과 동일한 방식):
```tsx
useEffect(() => {
  let lastY = window.scrollY;

  const handleScroll = () => {
    const currentY = window.scrollY;
    if (currentY <= 8) {
      setIsScrolled(false);
    } else if (currentY < lastY) {
      setIsScrolled(false); // 위로 스크롤: 즉시 원래 크기로 복귀
    } else if (currentY > lastY) {
      setIsScrolled(true); // 아래로 스크롤: 축소
    }
    lastY = currentY;
  };

  handleScroll();
  window.addEventListener("scroll", handleScroll, { passive: true });
  return () => window.removeEventListener("scroll", handleScroll);
}, []);
```

`currentY === lastY`인 경우(스크롤 이벤트가 발생했지만 위치 변화가 없는 경우 — 드물지만 이론상 가능)는 두 조건 모두 해당하지 않아 `isScrolled`를 그대로 유지한다.

## 2. 방향별 트랜지션 속도

CSS 트랜지션은 전환 목적지 스타일의 `transition-duration` 값을 사용하는 특성이 있으므로, 기존에 정적으로 박혀 있던 `duration-300`을 `isScrolled` 삼항식 안으로 옮겨 방향별로 다른 값을 쓰도록 바꾼다.

축소 방향(`isScrolled → true`, 아래로 스크롤): `duration-150`(0.15초)
확장 방향(`isScrolled → false`, 위로 스크롤): `duration-300`(0.3초, 기존 값 유지)

적용 대상은 `Navbar.tsx` 안에서 `isScrolled`를 참조해 스타일이 바뀌는 모든 요소:

- 헤더(`transition-colors duration-300` → 배경/블러)
- 헤더 내부 컨테이너(`transition-[padding] duration-300` → 상하 여백)
- 로고 링크(`transition-all duration-300` → 아이콘-텍스트 간격)
- 로고 옆 "YeYoung Paeng" 텍스트(`transition-all duration-300` → `max-w`/`opacity`)
- 데스크톱 nav 컨테이너(`transition-all duration-300` → 링크 간 간격)
- 각 nav 링크(`transition-all duration-300` → 높이/패딩/글자 크기)
- 언어 토글 버튼(`transition-all duration-300` → 패딩/글자 크기)

예시(헤더 내부 컨테이너):
```tsx
// 변경 전
className={`mx-auto flex max-w-(--container-page) items-center justify-between px-6 transition-[padding] duration-300 md:px-20 ${
  isScrolled ? "py-3" : "py-9"
}`}

// 변경 후
className={`mx-auto flex max-w-(--container-page) items-center justify-between px-6 transition-[padding] md:px-20 ${
  isScrolled ? "duration-150 py-3" : "duration-300 py-9"
}`}
```

나머지 6곳도 동일한 패턴(정적 `duration-300` 제거 → 기존 삼항식 각 분기 앞에 `duration-150`/`duration-300` 추가)으로 수정한다. 모바일 메뉴(햄버거 드롭다운)는 스크롤 연동 크기 변화가 없으므로 대상에서 제외한다.

## 알려진 트레이드오프

- 발동 시점을 "위로 조금이라도 움직이면 즉시"로 바꾸면, 트랙패드 등에서 스크롤 위치가 1px 단위로 미세하게 흔들리는 입력이 들어올 경우 아주 짧게 깜빡일 가능성이 있다. 과거 `288d5f6`에도 동일하게 있던 특성이며, 되돌려진 사유는 함께 묶였던 아카이브 변경 쪽 문제로 보여(이후 아카이브만 여러 차례 재설계됨) 이 트레이드오프 자체가 되돌림의 원인이었다는 근거는 없다. 문제가 확인되면 별도로 debounce나 최소 이동량 임계치를 추가하는 후속 작업을 고려한다.

## 테스트 관점

- 실제 브라우저(Chrome)에서 홈페이지를 아래로 스크롤 → 헤더가 이전보다 확실히 빠르게(체감상 절반 속도로) 축소되는지.
- 스크롤을 내린 상태에서 위로 살짝만 스크롤 → 최상단까지 가지 않아도 즉시 원래 크기로 돌아오는지.
- 위로 돌아오는 애니메이션 자체의 속도감(0.3초)이 기존과 동일하게 느껴지는지 — 발동 시점만 빨라지고 애니메이션 자체가 갑자기 뚝 끊기듯 보이지 않는지.
- 데스크톱 nav, 모바일 폭(햄버거 메뉴) 모두에서 로고/링크/언어토글 크기 전환이 깨지지 않는지.
- 자동화 테스트 프레임워크가 없어 이 항목들은 수동 브라우저 확인으로 대체한다.
