# Play 리스트 항목 행(Row) 컴포넌트 설계

## 배경

`/play` 페이지는 현재 [PlayListContent.tsx](../../../src/components/PlayListContent.tsx)에서 3열 카드 그리드로 항목을 나열한다(제목 + 설명만 담은 정사각형에 가까운 카드). 지난 작업에서 이 카드의 호버 스타일(평소엔 테두리/배경 없음, 호버 시에만 회색 배경)을 정리했다.

사용자가 블로그 리스트 목업 이미지를 전달하며, `/play` 화면을 이 레이아웃으로 새 컴포넌트로 만들어달라고 요청했다. 참고 이미지의 특징:
- 세로로 쌓인 단일 컬럼 리스트 (그리드 아님), 각 항목 위에 얇은 가로 구분선
- 각 항목은 좌(제목+설명+날짜) / 우(세이지그린 배경의 큰 텍스트/일러스트 썸네일) 2컬럼 분할
- 왼쪽 하단에 날짜가 오른쪽 썸네일 하단과 높이가 맞도록 배치

## 목표

- `/play` 페이지의 기존 3열 카드 그리드를 이 좌우 분할 리스트 레이아웃으로 완전히 대체한다.
- 항목 렌더링 책임을 새 컴포넌트 `PlayEntryRow`로 분리하고, `PlayListContent`는 리스트 조립(map)만 담당한다.
- 각 항목 위에 구분선을 두고(첫 항목 포함), 항목 전체 영역(구분선 제외)에 기존에 도입한 "호버 시에만 회색 배경" 인터랙션을 동일하게 적용한다.
- 오른쪽 썸네일은 실제 이미지가 아니라 세이지그린 배경 + 흰색 텍스트로 된 플레이스홀더 박스로 구현한다.
- 왼쪽 하단에는 저자 없이 날짜만 표시한다 (1인 포트폴리오이므로 저자는 항상 동일).

## 범위 밖

- 실제 이미지/일러스트 업로드 및 `next/image` 사용은 포함하지 않는다 — 플레이스홀더 박스로 유지한다.
- 항목을 클릭 가능한 링크나 별도 상세 페이지로 만드는 작업은 포함하지 않는다.
- `/archive` 등 다른 페이지의 카드 스타일은 변경하지 않는다.

## 데이터 모델 변경

**변경 대상**: [src/lib/play.ts](../../../src/lib/play.ts)

`PlayEntry` 타입에 필드 2개를 추가한다. 기존 `title`/`description`과 동일하게 `Bilingual`로 통일한다 (이 코드베이스의 모든 표시 텍스트가 예외 없이 `Bilingual`이라는 기존 관례를 따름). 저자 필드는 추가하지 않는다.

```ts
export type PlayEntry = {
  id: string;
  title: Bilingual;
  description: Bilingual;
  date: Bilingual;
  thumbnailLabel: Bilingual;
};
```

`PLAY_ENTRIES` 플레이스홀더 데이터도 두 필드를 채워서 갱신한다 (예: `date: { en: "June 19, 2026", ko: "2026년 6월 19일" }`, `thumbnailLabel: { en: "[Play 01] Illustration placeholder", ko: "[Play 01] 일러스트 플레이스홀더" }`).

## 컴포넌트 구조

### 신규: `src/components/PlayEntryRow.tsx`

`PlayEntry` 하나를 받아 좌우 분할 행 하나를 렌더링하는 client 컴포넌트. 책임: 항목 하나의 레이아웃 + 호버 인터랙션.

```tsx
"use client";

import { useLanguage } from "@/lib/i18n";
import type { PlayEntry } from "@/lib/play";

export default function PlayEntryRow({ entry }: { entry: PlayEntry }) {
  const { t } = useLanguage();

  return (
    <div className="border-t border-border">
      <div className="grid grid-cols-1 gap-6 rounded-card px-6 py-10 transition-colors duration-200 hover:bg-surface-secondary md:grid-cols-2 md:items-stretch md:gap-10 md:py-16">
        <div className="flex flex-col justify-between">
          <div>
            <h3 className="text-h2 font-semibold font-sans text-content-primary text-balance">
              {t(entry.title)}
            </h3>
            <p className="mt-4 text-body font-regular text-content-secondary text-balance">
              {t(entry.description)}
            </p>
          </div>
          <p className="mt-8 text-xs font-regular text-content-secondary md:mt-0">
            {t(entry.date)}
          </p>
        </div>
        <div className="flex aspect-[2/1] items-center justify-center rounded-3xl bg-thumbnail p-6 text-center md:aspect-auto md:h-full">
          <span className="text-h2 font-semibold font-sans text-content-primary text-balance">
            {t(entry.thumbnailLabel)}
          </span>
        </div>
      </div>
    </div>
  );
}
```

### 수정: `src/components/PlayListContent.tsx`

기존 `entries.length === 0` 분기(빈 상태 메시지)는 그대로 유지한다. `entries.length > 0`일 때의 렌더링만, 3열 그리드에서 `PlayEntryRow`를 세로로 나열하는 방식으로 교체한다.

```tsx
import PlayEntryRow from "@/components/PlayEntryRow";

// ...

{entries.length === 0 ? (
  <p className="mt-10 text-body font-regular text-content-secondary">
    {t(COPY.empty)}
  </p>
) : (
  <div className="mt-16">
    {entries.map((entry) => (
      <PlayEntryRow key={entry.id} entry={entry} />
    ))}
  </div>
)}
```

## 스타일/디자인 토큰

**신규 색상 토큰** — [globals.css](../../../src/app/globals.css) `@theme` 블록에 추가:

```css
--color-thumbnail: #a6afa2;
```

참고 이미지의 세이지그린 톤에 근접한 값이다. 기존 `--color-surface-secondary`(#e6e5e0, 중립 회색)와는 별개의 값으로, Play 썸네일 플레이스홀더에만 쓰인다.

**텍스트 크기**: 제목은 기존 카드가 쓰던 `text-h3`(15px, body와 동일 크기)가 아니라 `text-h2`(23px)를 사용한다 — 참고 이미지의 굵고 큰 제목감에 맞춘 판단. 날짜는 `text-xs`(11px, 이 프로젝트에서 카드 본문/footer 메타 정보에 이미 쓰이는 가장 작은 크기)를 사용한다.

**텍스트 색상**: 썸네일 배경(`#a6afa2`)과 흰색 텍스트의 명도 대비가 WCAG AA 기준(2.3:1)에 미달해, 기존 토큰 `--color-content-primary`(#1a1a1a, 대비 약 7.7:1)를 재사용하는 것으로 조정했다.

**높이 정렬**: 데스크톱(`md:` 이상)에서는 CSS grid의 기본 `items-stretch` 동작으로 오른쪽 썸네일이 왼쪽 텍스트 컬럼과 같은 높이로 늘어나며(`md:h-full`, `md:aspect-auto`로 고정 비율 해제), 왼쪽 텍스트 컬럼은 `flex flex-col justify-between`으로 날짜를 하단에 고정해 썸네일 하단과 높이가 맞는다. 모바일에서는 세로로 쌓이므로 썸네일에 `aspect-[2/1]` 고정 비율을 적용한다.

## 테스트/검증 계획

- `npm run lint`로 타입/린트 통과 확인
- `npm run dev`로 로컬 서버를 띄우고 실제 브라우저(사용자 확인 필요)에서 `/play` 페이지를 열어:
  - 항목이 세로로 나열되고, 각 항목 위(첫 항목 포함)에 구분선이 보이는지
  - 데스크톱 너비에서 좌(텍스트)/우(썸네일)가 나란히 배치되고 높이가 맞는지
  - 모바일 너비에서 텍스트가 위, 썸네일이 아래로 세로 스택되는지
  - 항목에 마우스를 올렸을 때만 회색 배경이 나타나고(구분선 제외 영역), 뗐을 때 사라지는지
  - 날짜가 왼쪽 하단에, 썸네일 텍스트가 세이지그린 배경 중앙에 흰색으로 보이는지
  - 한국어/영어 언어 전환 시 제목/설명/날짜/썸네일 텍스트가 모두 바뀌는지
