import "./globals.css";
import Header from "@/components/Header";

export const metadata = {
  title: "냉장고 - AI 레시피 추천 서비스",
  description: "냉장고 속 재료를 입력하면 만들 수 있는 요리를 추천해 주는 서비스"
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>
        <Header />
        {children}
        <footer className="footer">냉장고 - AI 레시피 추천 서비스 · 남은 식재료로 만드는 한 끼</footer>
      </body>
    </html>
  );
}
