import Link from "next/link";

export default function NotFound() {
  return <main className="empty-page"><div>🔎</div><h1>페이지를 찾을 수 없어요.</h1><p>주소가 잘못되었거나 삭제된 레시피입니다.</p><Link className="btn primary" href="/recipes">레시피 목록으로</Link></main>;
}
