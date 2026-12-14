"use client";

import { useEffect, useMemo, useState } from "react";
import RecipeCard from "@/components/RecipeCard";

export default function RecipeBrowser() {
  const [recipes, setRecipes] = useState([]);
  const [ingredients, setIngredients] = useState([]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("전체");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("fridge-ingredients");
      if (saved) setIngredients(JSON.parse(saved));
    } catch {
      setIngredients([]);
    }

    async function loadRecipes() {
      setLoading(true);
      setError("");
      try {
        const response = await fetch("/api/recipes");
        if (!response.ok) throw new Error("레시피 요청에 실패했습니다.");
        const data = await response.json();
        if (!Array.isArray(data.recipes)) throw new Error("데이터 형식이 올바르지 않습니다.");
        setRecipes(data.recipes);
      } catch (err) {
        setError(err.message || "알 수 없는 오류가 발생했습니다.");
      } finally {
        setLoading(false);
      }
    }
    loadRecipes();
  }, []);

  const categories = ["전체", ...new Set(recipes.map((recipe) => recipe.category))];
  const filtered = useMemo(() => recipes.filter((recipe) => {
    const matchesQuery = recipe.name.includes(query.trim()) || recipe.description.includes(query.trim());
    const matchesCategory = category === "전체" || recipe.category === category;
    return matchesQuery && matchesCategory;
  }).map((recipe) => ({
    ...recipe,
    matchCount: recipe.ingredients.filter((item) => ingredients.includes(item.name)).length
  })).sort((a, b) => b.matchCount - a.matchCount), [recipes, query, category, ingredients]);

  if (loading) return <div className="status-panel"><div className="loader" /><p>레시피를 불러오는 중입니다...</p></div>;
  if (error) return <div className="status-panel error-panel"><div>⚠️</div><h2>레시피를 불러오지 못했어요.</h2><p>{error}</p><button className="btn primary" onClick={() => window.location.reload()}>다시 불러오기</button></div>;

  return (
    <section>
      <div className="filter-panel">
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="레시피 이름 검색" aria-label="레시피 검색" />
        <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="카테고리 선택">{categories.map((item) => <option key={item}>{item}</option>)}</select>
      </div>
      {ingredients.length === 0 && <p className="notice">💡 내 재료를 등록하면 보유한 재료가 많이 포함된 레시피부터 보여드려요.</p>}
      {filtered.length === 0 ? <div className="empty-state"><div>🍽️</div><strong>검색 결과가 없어요.</strong><p>검색어를 바꾸거나 다른 카테고리를 선택해 보세요.</p></div> : <div className="recipe-grid">{filtered.map((recipe) => <RecipeCard key={recipe.id} recipe={recipe} matchCount={recipe.matchCount} />)}</div>}
    </section>
  );
}
