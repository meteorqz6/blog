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
    description: "프론트엔드 개발과 프로젝트 경험을 기록하는 meteorqz6의 기술 블로그입니다.",
  },
  en: {
    menu: "Main menu",
    back: "← All posts",
    views: "Views",
    darkMode: "Dark mode",
    description: "meteorqz6's tech blog about frontend development and lessons from building projects.",
  },
}
