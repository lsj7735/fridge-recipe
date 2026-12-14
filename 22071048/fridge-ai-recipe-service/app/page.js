import Link from "next/link";
import RecipeCard from "@/components/RecipeCard";
import { recipes } from "@/data/recipes";

export default function HomePage() {
  const popular = recipes.slice(0, 3);
  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">SMART KITCHEN · RECIPE GUIDE</span>
          <h1>냉장고 속 재료로<br /><span>오늘 뭐 먹지?</span></h1>
          <p>남은 식재료를 입력하면 지금 만들 수 있는 요리를 찾아드려요. 식재료 낭비는 줄이고, 식탁은 더 풍성하게!</p>
          <div className="hero-actions">
            <Link className="btn primary" href="/ingredients">내 재료 등록하기</Link>
            <Link className="btn secondary" href="/recipes">레시피 둘러보기</Link>
          </div>
        </div>
        <div className="hero-art" aria-label="음식 일러스트" role="img">
          <div className="plate">🥗</div><span className="floating f1">🥕</span><span className="floating f2">🍅</span><span className="floating f3">🥑</span>
        </div>
      </section>
      <section className="section">
        <div className="section-heading"><div><span className="eyebrow">RECOMMENDED</span><h2>오늘의 추천 레시피</h2></div><Link href="/recipes" className="text-link">전체 보기 →</Link></div>
        <div className="recipe-grid">
          {popular.map((recipe) => <RecipeCard key={recipe.id} recipe={recipe} />)}
        </div>
      </section>
      <section className="tip-banner"><span className="tip-icon">💡</span><div><strong>작은 팁</strong><p>유통기한이 임박한 재료부터 등록해 보세요. 먼저 소비하면 음식물 쓰레기를 줄일 수 있어요.</p></div></section>
    </main>
  );
}
