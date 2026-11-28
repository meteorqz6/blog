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
