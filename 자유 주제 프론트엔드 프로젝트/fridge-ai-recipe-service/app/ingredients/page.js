import IngredientManager from "@/components/IngredientManager";

export const metadata = { title: "내 냉장고 재료 | 냉장고 - AI 레시피 추천 서비스" };

export default function IngredientsPage() {
  return (
    <main className="page-wrap">
      <div className="page-heading"><span className="eyebrow">MY FRIDGE</span><h1>내 냉장고 재료</h1><p>가지고 있는 재료를 추가하고 관리해 보세요.</p></div>
      <IngredientManager />
    </main>
  );
}
