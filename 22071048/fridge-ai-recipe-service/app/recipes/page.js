import RecipeBrowser from "@/components/RecipeBrowser";

export const metadata = { title: "레시피 추천 | 냉장고 - AI 레시피 추천 서비스" };

export default function RecipesPage() {
  return (
    <main className="page-wrap">
      <div className="page-heading"><span className="eyebrow">RECIPE FINDER</span><h1>레시피 추천</h1><p>내 재료와 어울리는 메뉴를 찾아보세요.</p></div>
      <RecipeBrowser />
    </main>
  );
}
