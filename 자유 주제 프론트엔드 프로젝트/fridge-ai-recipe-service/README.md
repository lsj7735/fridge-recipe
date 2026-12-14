# 냉장고 - AI 레시피 추천 서비스

Next.js App Router로 만든 레시피 추천 웹서비스입니다. 냉장고에 남은 식재료를 등록하고, 보유한 재료를 활용할 수 있는 레시피를 추천받을 수 있습니다.

## 1. 실행 방법

1. Node.js LTS를 설치합니다: https://nodejs.org/
2. 이 폴더를 압축 해제합니다.
3. VS Code에서 압축 해제한 `fridge-ai-recipe-service` 폴더를 엽니다.
4. VS Code 메뉴에서 **터미널 → 새 터미널**을 누릅니다.
5. 아래 명령어를 한 줄씩 입력합니다.

```bash
npm install
npm run dev
```

6. 터미널에 표시되는 주소 `http://localhost:3000`을 크롬에서 엽니다.
7. 종료할 때는 터미널에서 `Ctrl + C`를 누릅니다.

## 2. 페이지 구성

- `/` 홈: 서비스 소개와 오늘의 추천 레시피
- `/ingredients` 내 재료: 재료 추가, 삭제, 전체 비우기 (브라우저 localStorage 저장)
- `/recipes` 레시피 추천: API에서 데이터를 가져와 검색·카테고리 필터링 및 보유 재료 매칭
- `/recipes/[id]` 상세: 재료, 조리 시간, 만드는 방법

## 3. 수업 내용 적용

- App Router: 폴더의 `page.js`로 페이지 구성
- 공통 레이아웃: `app/layout.js`와 `components/Header.js`
- 페이지 이동: Next.js `Link`
- 동적 라우트: `app/recipes/[id]/page.js`
- API: `app/api/recipes/route.js`의 GET Route Handler
- 데이터 요청: `RecipeBrowser`의 `fetch('/api/recipes')`
- 상태 처리: 로딩, 오류, 검색 결과 없음 화면
- 재사용 컴포넌트: `Header`, `RecipeCard`, `IngredientManager`, `RecipeBrowser`
- Props/State: `RecipeCard`에 recipe 전달, 입력·필터·목록 상태 관리

## 4. GitHub 및 Vercel 배포

### GitHub
1. GitHub에 로그인하고 새 저장소를 만듭니다.
2. 저장소 이름 예: `fridge-recipe-recommender`
3. VS Code 터미널에서 프로젝트 폴더 안에 아래 명령을 실행합니다.

```bash
git init
git add .
git commit -m "처음 프로젝트 업로드"
git branch -M main
git remote add origin https://github.com/본인아이디/fridge-recipe-recommender.git
git push -u origin main
```

`본인아이디` 부분은 본인의 GitHub 아이디로 바꿉니다.

### Vercel
1. https://vercel.com 에서 GitHub 계정으로 로그인합니다.
2. **Add New → Project**를 선택합니다.
3. 방금 올린 `fridge-recipe-recommender` 저장소를 Import 합니다.
4. Framework가 Next.js로 인식되는지 확인하고 **Deploy**를 누릅니다.
5. 배포가 끝나면 생성된 `vercel.app` 주소를 제출합니다.

## 5. 데이터 안내

현재 레시피 데이터는 `data/recipes.js`의 로컬 샘플 데이터입니다. 별도의 유료 API 키 없이 실행할 수 있도록 구성했습니다. 브라우저는 `/api/recipes`를 호출하고, Next.js Route Handler가 샘플 데이터를 JSON으로 반환합니다.

## 6. 제출 전 확인

- [ ] `npm install` 완료
- [ ] `npm run dev`로 실행 확인
- [ ] 홈 / 내 재료 / 레시피 / 상세 페이지 이동 확인
- [ ] 재료 추가 및 삭제 확인
- [ ] 레시피 검색 및 카테고리 필터 확인
- [ ] GitHub 저장소 주소 확인
- [ ] Vercel 배포 주소 확인
- [ ] 실행 화면 캡처 또는 3분 내외 영상 준비
