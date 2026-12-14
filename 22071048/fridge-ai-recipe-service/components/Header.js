import Link from "next/link";

export default function Header() {
  return (
    <header className="header">
      <Link href="/" className="logo"><span className="logo-mark">🥬</span><span>냉장고 <span className="logo-accent">AI 레시피 추천</span></span></Link>
      <nav><Link href="/">홈</Link><Link href="/ingredients">내 재료</Link><Link href="/recipes">레시피 추천</Link></nav>
    </header>
  );
}
