export const homePath = lang => (lang === "en" ? "/en/" : "/")
export const otherLanguage = lang => (lang === "en" ? "ko" : "en")
// Short labels for a language, the same on every page: the header switch and the badge on an untranslated post.
export const languageLabels = { ko: "KR", en: "EN" }

export const text = {
  ko: {
    menu: "주 메뉴",
    back: "← 글 목록",
    views: "조회수",
    darkMode: "다크 모드",
    series: name => `${name} 시리즈`,
    seriesLink: name => `${name} 시리즈 목록 보러가기`,
    seriesCount: total => `${total}편`,
    seriesDescription: name => `${name} 시리즈의 글을 순서대로 모았습니다.`,
    thisPost: "지금 읽은 글",
    previous: "이전 글",
    next: "다음 글",
    description: "개발하며 만들고 배운 것을 기록합니다.",
  },
  en: {
    menu: "Main menu",
    back: "← All posts",
    views: "Views",
    darkMode: "Dark mode",
    series: name => `${name} series`,
    seriesLink: name => `All posts in the ${name} series`,
    seriesCount: total => (total === 1 ? "1 post" : `${total} posts`),
    seriesDescription: name => `Every post in the ${name} series, in order.`,
    thisPost: "This post",
    previous: "Previous",
    next: "Next",
    description: "Notes on what I build and learn as a developer.",
  },
}
