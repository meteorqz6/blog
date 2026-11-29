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
    description: "개발하며 만들고 배운 것을 기록합니다.",
  },
  en: {
    menu: "Main menu",
    back: "← All posts",
    views: "Views",
    darkMode: "Dark mode",
    description: "Notes on what I build and learn as a developer.",
  },
}
