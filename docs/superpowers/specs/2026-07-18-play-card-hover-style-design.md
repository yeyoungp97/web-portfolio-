# Play 카드 호버 스타일 변경 설계

## 배경

`/play` 페이지([PlayListContent.tsx](../../../src/components/PlayListContent.tsx))의 각 Play 항목 카드는 현재 `rounded-card border border-border bg-surface-primary p-6` 클래스를 사용해 평소에도 테두리가 항상 보인다.

사용자가 참고 이미지(semaloop.com/blog 블로그 카드 목업)를 전달하며, 평소에는 테두리도 배경도 없다가 호버 시에만 회색 배경이 나타나는 스타일을 요청했다. 이 포트폴리오는 이미 Semaloop 레퍼런스를 홈페이지 리스타일(`cafa5bb`, `8a5e356`)에 참고한 이력이 있다.

## 목표

- `/play` 리스트의 각 카드에서 평소 상태의 테두리와 카드 배경을 제거한다 (페이지 배경과 동일하게 보임).
- 카드에 마우스 호버 시에만 회색 배경이 나타나고, 이때도 테두리는 생기지 않는다.
- 호버 해제 시 회색 배경이 다시 사라진다.
- 카드 내 제목/설명 텍스트 레이아웃과 내용은 변경하지 않는다.

## 범위 밖

- `/archive` 페이지([ArchiveListContent.tsx](../../../src/components/ArchiveListContent.tsx))는 동일한 카드 스타일(`rounded-card border border-border bg-surface-primary p-6`)을 쓰고 있지만, 이번 요청은 `/play` 페이지에 한정한다. Archive 카드는 변경하지 않는다.
- Play 항목을 클릭 가능한 링크로 만들거나 상세 페이지를 새로 만드는 작업은 포함하지 않는다 (브레인스토밍 중 사용자가 "기존 리스트 카드 스타일 수정"안을 명시적으로 선택함).
- 참고 이미지 속 브라우저 크롬(주소창, 뒤로가기 버튼 등) UI를 재현하는 작업은 포함하지 않는다. 그 이미지는 회색 호버 인터랙션에 대한 시각적 레퍼런스로만 사용한다.

## 디자인 상세

이 프로젝트에는 이미 카드 배경용 회색 디자인 토큰이 존재한다: `--color-surface-secondary: #e6e5e0` ([globals.css:25](../../../src/app/globals.css#L25)). 이 토큰은 [Navbar.tsx:76](../../../src/components/Navbar.tsx#L76)에서 `hover:bg-surface-secondary` 형태로 이미 동일한 패턴으로 쓰이고 있어, 참고 이미지의 회색 호버 톤과 일치시키기 위해 이 토큰을 재사용한다.

**변경 대상**: [PlayListContent.tsx:41](../../../src/components/PlayListContent.tsx#L41)의 카드 `className`

```
변경 전: rounded-card border border-border bg-surface-primary p-6
변경 후: rounded-card p-6 transition-colors duration-200 hover:bg-surface-secondary
```

- `border border-border` 제거 → 평소/호버 모두 테두리 없음
- `bg-surface-primary` 제거 → 평소엔 배경 없음(페이지 배경 `bg-surface-primary`와 시각적으로 동일)
- `hover:bg-surface-secondary` 추가 → 호버 시에만 회색 배경
- `transition-colors duration-200` 추가 → 배경색 전환이 즉시 뚝 끊기지 않고 부드럽게 나타나고 사라짐 (다른 호버 트랜지션과 일관된 duration)

## 테스트/검증 계획

- `npm run dev`로 로컬 서버를 띄우고 실제 브라우저(사용자 확인 필요)에서 `/play` 페이지를 열어:
  - 평소 상태: 카드 테두리/배경이 보이지 않는지 확인
  - 마우스를 카드 위에 올렸을 때: 회색 배경(`#e6e5e0`)만 나타나고 테두리는 생기지 않는지 확인
  - 마우스를 카드에서 뗐을 때: 회색 배경이 사라지는지 확인
  - 카드 내 텍스트(제목/설명) 레이아웃이 기존과 동일한지 확인
- 타입체크/린트(`npm run lint` 또는 프로젝트에 설정된 명령)를 실행해 회귀가 없는지 확인
