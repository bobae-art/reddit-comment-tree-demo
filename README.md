# Reddit 댓글 트리 데모

모바일 Reddit 스타일의 깊은 댓글 트리를 412px 기준으로 재현한 정적 웹페이지입니다.

## 주요 기능

- 4단계 중첩 댓글과 연결선
- 각 단계의 하위 댓글 접기·펼치기
- 추천·비추천 상태 변경
- 추가 답글 표시·숨기기
- 모바일 우선 반응형 레이아웃
- 키보드 포커스 및 접근성 레이블

## 로컬 실행

```bash
python3 -m http.server 4173
```

브라우저에서 `http://localhost:4173`을 엽니다.

## 테스트

```bash
node --test tests/ui.mjs
```

## 배포 페이지

https://bobae-art.github.io/reddit-comment-tree-demo/
