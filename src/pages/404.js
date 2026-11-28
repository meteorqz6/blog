import React from "react"
import { Link } from "gatsby"
import { Layout } from "../components/layout"
export default function Missing() {
  return <Layout><section className="archive"><h1>글을 찾을 수 없어요</h1><Link to="/">글 목록으로 돌아가기</Link></section></Layout>
}
export const Head = () => <><html lang="ko" /><title>페이지를 찾을 수 없습니다 · meteorqz6</title></>
