import React from "react"
import { Link } from "gatsby"
import { Layout } from "../components/layout"

// GitHub Pages serves this one page for every missing address, so it speaks both languages.
export default function Missing() {
  return <Layout><section className="archive missing">
    <h1>글을 찾을 수 없어요</h1>
    <p lang="en">This page doesn't exist.</p>
    <p><Link to="/">글 목록으로 돌아가기</Link> · <Link to="/en/" lang="en">Back to all posts</Link></p>
  </section></Layout>
}
export const Head = () => <><html lang="ko" /><title>페이지를 찾을 수 없습니다 · meteorqz6</title></>
