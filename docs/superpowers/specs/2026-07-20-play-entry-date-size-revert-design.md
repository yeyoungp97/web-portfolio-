# PlayEntryRow 날짜 크기 축소 (text-caption 제거) 설계

## 배경

직전 작업에서 `/play` 리스트 항목의 날짜 텍스트를 `text-xs`(11px)에서 `text-caption`(13px, 신규 토큰)으로 키웠다. 사용자가 이번에 날짜를 2px 더 작게 해달라고 요청했다 — 13px - 2px = **11px**.

이 값은 원래 있던 `--text-xs`(11px, line-height 1.4, letter-spacing -0.01em)와 완전히 동일하다. 즉 날짜는 이번 요청 이후 처음 시작했던 크기로 되돌아간다.

## 목표

- `PlayEntryRow`의 날짜 텍스트 크기를 11px로 되돌린다.
- 값이 기존 `--text-xs`와 정확히 같으므로, 새 토큰을 만들거나 `--text-caption`의 값만 바꾸는 대신 **`--text-caption` 토큰 자체를 `globals.css`에서 제거**하고 날짜 클래스를 `text-xs`로 되돌린다. 동일한 값을 가리키는 토큰을 두 개 유지하지 않는다 — 이는 `globals.css` 최상단 주석에 이미 명시된 이 프로젝트의 기존 철학("h3와 body가 같은 15px인 것처럼, 유사 크기를 별도 토큰으로 중복 생성하지 않는다")과도 일치한다.

## 범위 밖

- `--text-md`, `--text-sm` 등 다른 토큰은 변경하지 않는다.
- 제목, 썸네일, 레이아웃은 변경하지 않는다.

## 디자인 상세

**`globals.css` 변경**: `@theme` 블록에서 `--text-caption`, `--text-caption--line-height`, `--text-caption--letter-spacing` 세 줄을 완전히 삭제한다 (더 이상 어디에서도 쓰이지 않으므로).

**`PlayEntryRow.tsx` 변경**: 날짜 `<p>`의 클래스를 `text-caption`에서 `text-xs`로 되돌린다.

```tsx
<p className="mt-8 text-xs font-regular text-content-secondary md:mt-0">
  {t(entry.date)}
</p>
```

나머지(설명의 `text-sm`, 제목의 `text-md`, 레이아웃)는 변경하지 않는다.

## 테스트/검증 계획

- `npm run lint`로 통과 확인 — `text-caption` 클래스가 더 이상 파일 어디에도 남아있지 않은지 확인
- `npm run dev`로 로컬 서버를 띄우고 실제 브라우저(사용자 확인 필요)에서 `/play` 페이지를 열어 날짜 텍스트가 이전보다 작아졌는지 확인
