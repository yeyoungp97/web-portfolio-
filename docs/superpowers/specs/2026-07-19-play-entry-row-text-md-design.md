# PlayEntryRow 제목/설명 폰트 크기 통일 설계

## 배경

`/play` 페이지의 [PlayEntryRow.tsx](../../../src/components/PlayEntryRow.tsx)는 각 항목의 제목을 `text-h2`(23px, line-height 1.2, letter-spacing -0.02em)로, 설명을 `text-body`(15px, line-height 1.6, letter-spacing -0.01em)로 서로 다른 크기로 렌더링한다.

사용자가 제목과 설명의 폰트 크기를 동일하게 — 두 크기의 중간 정도로 — 맞춰달라고 요청했다. 굵기(weight)는 언급하지 않았으므로 기존대로 유지한다 (제목 `font-semibold`, 설명 `font-regular`).

## 목표

- `PlayEntryRow`의 제목과 설명이 같은 폰트 크기를 쓰도록 한다.
- 그 크기는 기존 `text-h2`(23px)와 `text-body`(15px)의 중간값으로 계산한다.
- 이 새 크기를 `globals.css`의 `@theme` 블록에 새로운 재사용 가능한 디자인 토큰으로 저장한다. 기존 `--text-h1/h2/h3/body/nav/xs` 네이밍 컨벤션(크기 단계를 나타내는 범용 이름, 페이지/기능명을 박지 않음)을 따른다.
- 제목/설명의 폰트 굵기(`font-semibold`/`font-regular`)는 변경하지 않는다.

## 범위 밖

- 다른 페이지/컴포넌트의 `text-h2`, `text-body` 사용처는 변경하지 않는다 — 새 토큰은 `PlayEntryRow`에만 적용한다.
- 폰트 굵기, 색상, 자간 외 속성(line-height, letter-spacing 제외)은 변경하지 않는다.

## 디자인 상세

**새 토큰**: `globals.css`의 `@theme` 블록, `--text-h2` 선언과 `--text-h3` 선언 사이에 추가한다 — 파일 전체가 크기 내림차순(40/23/15/12/11)으로 정렬돼 있으므로 19px는 h2(23)와 h3(15) 사이가 정렬 순서상 맞다. 다른 토큰(`--text-nav`, `--text-xs`)처럼 용도를 설명하는 인라인 주석도 함께 남긴다:

```css
--text-md: 19px; /* text-h2와 text-body의 중간값 — /play 리스트 항목 제목/설명 크기 통일용 */
--text-md--line-height: 1.4;
--text-md--letter-spacing: -0.015em;
```

값 계산: `text-h2`(23px/1.2/-0.02em)와 `text-body`(15px/1.6/-0.01em)의 산술 평균.
- 크기: (23 + 15) / 2 = 19px
- line-height: (1.2 + 1.6) / 2 = 1.4
- letter-spacing: (-0.02 + -0.01) / 2 = -0.015em

**컴포넌트 변경**: [PlayEntryRow.tsx](../../../src/components/PlayEntryRow.tsx)에서 제목과 설명 두 곳의 크기 클래스를 `text-md`로 교체한다.

```tsx
<h3 className="text-md font-semibold font-sans text-content-primary text-balance">
  {t(entry.title)}
</h3>
<p className="mt-4 text-md font-regular text-content-secondary text-balance">
  {t(entry.description)}
</p>
```

(`text-h2` → `text-md`, `text-body` → `text-md`로만 교체. `font-semibold`/`font-regular`, 색상, `mt-4`, `text-balance` 등 나머지는 그대로.)

## 테스트/검증 계획

- `npm run lint`로 통과 확인
- `npm run dev`로 로컬 서버를 띄우고 실제 브라우저(사용자 확인 필요)에서 `/play` 페이지를 열어:
  - 제목과 설명의 글자 크기가 육안으로 동일하게 보이는지
  - 제목은 여전히 굵게(semibold), 설명은 여전히 보통 굵기(regular)로 구분되는지
  - 다른 페이지(홈, 프로젝트, 아카이브 등)의 `text-h2`/`text-body` 사용처는 영향받지 않는지
