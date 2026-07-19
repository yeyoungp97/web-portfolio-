# PlayEntryRow 설명/날짜 폰트 크기 조정 설계

## 배경

`/play` 페이지의 [PlayEntryRow.tsx](../../../src/components/PlayEntryRow.tsx)는 직전 작업에서 제목과 설명을 모두 `text-md`(19px)로 통일했다. 사용자가 이어서:
- 설명("[Play 01] 설명 플레이스홀더 — 실제 개인 작업 내용으로 교체 예정입니다.") 텍스트를 지금보다 2px 작게(19px → 17px)
- 날짜 텍스트를 13px로 (기존 `text-xs`, 11px에서 변경)

로 조정해달라고 요청했다.

## 목표

- `PlayEntryRow`의 설명 텍스트 크기를 17px로 변경한다 (제목은 19px `text-md` 그대로 유지 — 이번 요청은 설명에만 해당).
- `PlayEntryRow`의 날짜 텍스트 크기를 13px로 변경한다.
- 두 크기 모두, 지난 작업에서 확립한 관례대로 `globals.css`의 `@theme` 블록에 이름 있는 토큰으로 저장한다 (임시/인라인 값 사용하지 않음).
- 새 토큰은 파일 전체의 크기 내림차순 정렬을 유지하는 위치에 삽입하고, `--text-nav`/`--text-xs`처럼 용도를 설명하는 인라인 주석을 남긴다.

## 범위 밖

- 제목 크기(`text-md`, 19px)는 변경하지 않는다.
- 다른 페이지/컴포넌트의 텍스트 크기는 변경하지 않는다.
- 폰트 굵기, 색상, 레이아웃은 변경하지 않는다.

## 디자인 상세

### 신규 토큰 1: `--text-sm` (설명용, 17px)

```css
--text-sm: 17px; /* text-md보다 2px 작음 — /play 리스트 항목 설명 텍스트용 */
--text-sm--line-height: 1.5;
--text-sm--letter-spacing: -0.01em;
```

- line-height 1.5: `--text-md`(1.4)와 `--text-h3`/`--text-body`(1.6) 사이. 설명은 문단으로 읽히는 텍스트이므로 body 쪽에 가깝게 잡는다.
- letter-spacing -0.01em: `--text-h3`/`--text-body`/`--text-nav`/`--text-xs`가 모두 이 값을 쓰는 기존 관례를 따른다 (음의 자간이 큰 쪽은 `--text-h1`/`--text-h2`/`--text-md`뿐).
- 삽입 위치: `--text-md`(19px)와 `--text-h3`(15px) 선언 사이.

### 신규 토큰 2: `--text-caption` (날짜용, 13px)

```css
--text-caption: 13px; /* /play 리스트 항목 날짜 등 캡션성 텍스트용 */
--text-caption--line-height: 1.4;
--text-caption--letter-spacing: -0.01em;
```

- line-height/letter-spacing 모두 인접한 `--text-nav`(1.4/-0.01em), `--text-xs`(1.4/-0.01em)와 동일한 값을 따른다.
- 이름을 "date"가 아니라 "caption"으로 지은 이유: 특정 필드명이 아니라 역할(작은 부가 설명 텍스트)을 나타내는 이름으로 지어, 나중에 다른 캡션성 텍스트에도 재사용 가능하게 한다.
- 삽입 위치: `--text-body`(15px)와 `--text-nav`(12px) 선언 사이.

### 전체 정렬 순서 (내림차순 유지)

`--text-h1`(40) → `--text-h2`(23) → `--text-md`(19) → **`--text-sm`(17, 신규)** → `--text-h3`/`--text-body`(15) → **`--text-caption`(13, 신규)** → `--text-nav`(12) → `--text-xs`(11)

### 컴포넌트 변경

[PlayEntryRow.tsx](../../../src/components/PlayEntryRow.tsx)에서 두 곳만 교체한다:

```tsx
<p className="mt-4 text-sm font-regular text-content-secondary text-balance">
  {t(entry.description)}
</p>
```
(`text-md` → `text-sm`)

```tsx
<p className="mt-8 text-caption font-regular text-content-secondary md:mt-0">
  {t(entry.date)}
</p>
```
(`text-xs` → `text-caption`)

나머지 클래스(굵기, 색상, 간격, 레이아웃)는 변경하지 않는다.

## 테스트/검증 계획

- `npm run lint`로 통과 확인
- `npm run dev`로 로컬 서버를 띄우고 실제 브라우저(사용자 확인 필요)에서 `/play` 페이지를 열어:
  - 설명 텍스트가 제목보다 눈에 띄게 작아졌는지 (19px → 17px)
  - 날짜 텍스트가 이전보다 커졌는지 (11px → 13px)
  - 제목 크기(`text-md`, 19px)는 변경 없이 그대로인지
  - 다른 페이지의 텍스트 크기는 영향받지 않는지
