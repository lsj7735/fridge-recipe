import Link from "next/link";
import { notFound } from "next/navigation";
import { recipes } from "@/data/recipes";

export function generateStaticParams() {
  return recipes.map((recipe) => ({ id: recipe.id }));
}

export default async function RecipeDetailPage({ params }) {
  const { id } = await params;
  const recipe = recipes.find((item) => item.id === id);
  if (!recipe) notFound();

  return (
    <main className="page-wrap detail-wrap">
      <Link href="/recipes" className="back-link">← 레시피 목록으로</Link>
      <article className="detail-card">
        <div className="detail-visual"><span>{recipe.emoji}</span></div>
        <div className="detail-content">
          <span className="eyebrow">RECIPE DETAIL</span>
          <h1>{recipe.name}</h1>
          <p className="detail-desc">{recipe.description}</p>
          <div className="meta-row"><span>⏱ {recipe.time}분</span><span>🍽 {recipe.servings}인분</span><span>난이도 {recipe.level}</span></div>
          <h2>필요한 재료</h2>
          <ul className="ingredient-list">{recipe.ingredients.map((item) => <li key={item.name}><span>{item.name}</span><strong>{item.amount}</strong></li>)}</ul>
          <h2>만드는 방법</h2>
          <ol className="steps">{recipe.steps.map((step, index) => <li key={step}><span>{index + 1}</span><p>{step}</p></li>)}</ol>
        </div>
      </article>
    </main>
  );
}
