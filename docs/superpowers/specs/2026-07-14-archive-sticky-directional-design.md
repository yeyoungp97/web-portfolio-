# 02 아카이브: sticky 헤더/비주얼 + 방향별 진입 설계

## 배경

직전 작업(`59a058b`, [2026-07-14-archive-timeline-redesign-design.md](2026-07-14-archive-timeline-redesign-design.md))에서 `FeatureTimeline.tsx`에 "리스트 자체 스크롤 + 활성 연도에 따른 비주얼 전환" 기능을 구현했다. 이번 요구사항은 그 위에 3가지를 더한다:

1. 위→아래로 스크롤해 섹션에 진입하면 첫 번째 bullet(2024)에서 시작. 아래→위로 스크롤해 재진입하면 마지막 bullet(2021)에서 시작. 재진입할 때마다 매번 리셋.
2. "02 아카이브" eyebrow + 제목 + 아카이브 비주얼이 제목 영역에 들어오는 순간부터 화면에 sticky로 고정되고, bullet point 리스트만 그 안에서 스크롤.
3. bullet 내부 스크롤에 따라 옆 비주얼이 연도별로 전환 — 기존 구현 그대로 유지.

## 범위

- 수정 대상은 `src/components/FeatureTimeline.tsx` 단일 파일.
- 기존에 구현된 `activeIndex` state, `IntersectionObserver`(리스트 내부용), `framer-motion` 크로스페이드 로직은 재사용 — 구조(레이아웃)만 sticky로 바뀌고 감지/전환 메커니즘 자체는 그대로.

## 1. 레이아웃 구조 변경 — sticky 블록

현재 구조:
```
<section>
  <div (container, px+py 패딩)>
    <p>eyebrow</p>
    <h2>heading</h2>
    <div grid>
      <div (내부 스크롤 리스트)>...</div>
      <div (비주얼, 고정 높이 슬롯 안 중앙 정렬)>...</div>
    </div>
  </div>
</section>
```

변경 후 구조:
```
<section>
  <div (container, px 패딩만 — 좌우 여백/최대폭)>
    <div (sticky 블록, top-20, py 패딩은 여기로 이동)>
      <p>eyebrow</p>
      <h2>heading</h2>
      <div grid>
        <div (내부 스크롤 리스트, 기존과 동일)>...</div>
        <div (비주얼, 이제 그리드 안에 자연스럽게 배치 — 별도 고정 슬롯 불필요)>...</div>
      </div>
    </div>
    <div (spacer, sticky 해제를 위한 여유 공간, 화면에 보이는 콘텐츠 없음)></div>
  </div>
</section>
```

- eyebrow+제목+그리드를 감싸는 `<div>`에 `md:sticky md:top-20`(네비바 아래 여백 확보)을 적용. 세로 패딩(`py-24 md:py-36`)은 컨테이너에서 이 sticky div로 옮긴다.
- 비주얼은 지난 구현에서 썼던 "`h-[560px] flex items-center`로 감싸 화면 중앙에 고정" 트릭이 이제 필요 없다 — sticky 블록 전체가 이미 화면에 고정되므로, 비주얼은 그리드 셀 안에 자연스럽게(리스트와 같은 높이 기준으로 `items-center`) 배치한다.
- sticky 블록 뒤에 여백용 `<div>`(spacer)를 추가해, sticky가 자연스럽게 풀리며 다음 섹션(Testimonials/ProjectGrid)으로 넘어갈 스크롤 여유를 만든다. 이 spacer는 시각적으로 빈 초록 배경일 뿐, 별도 콘텐츠는 없다.

## 2. 방향별 시작 bullet

- `lastScrollYRef`(useRef)로 이전 `window.scrollY`를 기억하고, `window`의 `scroll` 이벤트(가벼운 `scrollY` 읽기만 — 강제 레이아웃 없음)에서 현재 값과 비교해 방향(`"down" | "up"`)을 `scrollDirectionRef`에 저장.
- sticky 블록에 대해 별도의 `IntersectionObserver`(리스트 내부 활성 연도 감지용과는 다른 observer)를 두어, 이 블록이 화면에 "고정되기 시작하는 지점"을 지나 보이기 시작하는 순간(`isIntersecting`이 `false → true`로 전환)을 감지한다.
- 그 순간 `scrollDirectionRef.current`가 `"down"`이면 리스트 스크롤 박스의 `scrollTop`을 `0`으로(첫 bullet, 2024), `"up"`이면 `scrollTop`을 `scrollHeight - clientHeight`로(마지막 bullet, 2021) 설정한다.
- `scrollTop`을 프로그래밍적으로 바꾸면 리스트 내부의 기존 `IntersectionObserver`(활성 연도 감지용)가 자연히 새 위치를 감지해 `activeIndex`를 갱신하고, 비주얼 텍스트도 기존 크로스페이드 로직을 통해 따라 바뀐다 — 이 부분은 추가 로직 없이 기존 구현이 그대로 처리한다.

## 3. 연도별 비주얼 전환

변경 없음 — 기존 `activeIndex` 기반 `AnimatePresence` 크로스페이드 로직을 그대로 사용.

## 에러 처리 / 엣지 케이스

- 모바일(`md` 미만)에서는 sticky, 내부 스크롤 리스트, 방향 감지 로직 모두 비활성화(`md:` 프리픽스로 데스크톱 전용 유지) — 기존과 동일한 정책.
- 컴포넌트 언마운트 시 `window` scroll 리스너와 두 개의 `IntersectionObserver` 모두 정리(cleanup).
- 사용자가 섹션 중간에서 새로고침하는 등 초기 스크롤 방향을 알 수 없는 최초 진입 시에는 기본값으로 "down"(첫 bullet)을 사용.

## 테스트 관점

- 위에서 아래로 스크롤해 아카이브 섹션에 처음 진입하면 리스트가 2024(첫 bullet)에서 시작하는지, 비주얼도 "2024 — 아카이브 비주얼"로 보이는지.
- 아래로 계속 스크롤해 섹션을 완전히 지나친 뒤 다시 위로 스크롤해 재진입하면 리스트가 2021(마지막 bullet)에서 시작하는지.
- 고정된 상태에서 리스트만 내부 스크롤되고 eyebrow/제목/비주얼은 화면에 고정되어 있는지.
- 리스트를 끝까지 스크롤하면 sticky가 자연스럽게 풀리며 다음 섹션으로 넘어가는지(어색한 점프 없이).
