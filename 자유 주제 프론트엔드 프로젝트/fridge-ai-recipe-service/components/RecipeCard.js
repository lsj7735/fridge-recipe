import Link from "next/link";

export default function RecipeCard({ recipe, matchCount }) {
  return (
    <article className="recipe-card">
      <Link href={`/recipes/${recipe.id}`} className="recipe-card-link">
        <div className="recipe-emoji">{recipe.emoji}</div>
        <div className="recipe-card-body">
          <div className="card-top"><span className="tag">{recipe.category}</span><span className="time">⏱ {recipe.time}분</span></div>
          <h3>{recipe.name}</h3><p>{recipe.description}</p>
          {typeof matchCount === "number" && <span className="match-label">내 재료 {matchCount}개 사용 가능</span>}
        </div>
      </Link>
    </article>
  );
}
