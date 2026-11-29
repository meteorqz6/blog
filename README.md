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

표지 사진을 쓰려면 머리말에 `cover: "./cover.png"`를 추가합니다. 기존 글을 옮길 때는 최초 발행일을 쓰고 `source`에 원문 주소를 기록합니다. 원문 주소는 화면에 표시하지 않습니다.

벨로그와 달리 줄을 한 번만 바꾸면 앞 줄에 이어 붙습니다. 줄을 바꾸려면 줄 끝에 `\`를 붙입니다. 굵은 글씨가 `**94.3%**로`처럼 문장부호로 끝나고 바로 뒤에 글자가 붙으면 굵게 처리되지 않으므로 `<strong>94.3%</strong>로`처럼 씁니다.

## 미리보기와 발행

Node.js 22에서 `npm ci`로 설치하고 `npm start`로 미리 봅니다. `npm run build`는 GitHub Pages의 `/blog/` 경로에 맞춰 정적 사이트를 생성합니다. `main`에 푸시하면 GitHub Actions가 빌드한 사이트를 배포합니다.

## 조회수

글 목록과 글 본문에 조회수를 표시하고 글 본문을 열면 조회수가 1회 증가합니다. 마지막으로 받은 조회수는 브라우저 저장소에 보관해 다음 방문 때 바로 보여 주고, 서버 응답이 오면 최신 값으로 바꿉니다.

집계 함수는 `counter/`에 있으며 Vercel의 `meteorqz6-blog-stats` 프로젝트에 배포합니다. 조회수는 프로젝트에 연결된 Upstash Redis(도쿄)의 `blog:views` 해시에 글 주소별로 기록합니다. 재시도한 요청을 두 번 세지 않도록 요청 ID를 하루 동안 보관합니다. 함수는 Redis 연결 정보를 환경 변수 `KV_REST_API_URL`, `KV_REST_API_TOKEN`에서 읽습니다. Vercel 프로젝트는 이 저장소의 `counter/` 폴더에 연결돼 있어서, `main`에 푸시하면 직전 배포 이후 `counter/`가 바뀐 경우에만 함수를 다시 배포합니다.
