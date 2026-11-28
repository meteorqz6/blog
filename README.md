# meteorqz6의 기술 블로그

[블로그 보기](https://meteorqz6.github.io/blog/)

## 글 쓰기

`content/blog/글-주소/index.md`에 원고를 쓰고 같은 폴더에 이미지를 저장합니다. 폴더 이름이 글의 공개 주소가 됩니다.

```markdown
---
title: "글 제목"
date: "2026-11-28"
description: "글을 소개하는 한 문장"
---

본문을 여기에 작성합니다.

![이미지 설명](./figure.png)
```

표지 사진을 쓰려면 머리말에 `cover: "./cover.png"`를 추가합니다. 기존 글을 옮길 때는 최초 발행일을 쓰고 `source`에 원문 주소를 기록합니다.

## 미리보기와 발행

Node.js 22에서 `npm ci`로 설치하고 `npm start`로 미리 봅니다. `npm run build`는 GitHub Pages의 `/blog/` 경로에 맞춰 정적 사이트를 생성합니다. `main`에 푸시하면 GitHub Actions가 빌드한 사이트를 배포합니다.

## 방문 통계

GitHub Pages에서 글 목록은 조회수를 표시하고 글 본문을 열면 조회수가 1회 증가합니다. 오늘 방문자는 한국 시간 기준으로 브라우저마다 하루 한 번 집계합니다. 방문 구분용 임의 ID는 매일 바뀌며 브라우저 저장소를 사용할 수 없으면 열린 탭에서만 유지합니다.

집계 함수는 `counter/`에 있으며 Vercel의 `meteorqz6-blog-stats` 프로젝트에 배포합니다. 누적 조회수와 당일 중복 확인용 ID는 프로젝트에 연결된 비공개 Blob 저장소에 기록합니다. 함수만 수정할 때는 이 폴더를 해당 프로젝트에 연결해 별도로 배포합니다.
