# Corea Labs - Heritage Studio 🇰🇷

**Corea Labs - Heritage Studio**는 한국의 찬란한 문화유산, 역사적 보물, 자연유산(독도 등) 및 한식을 다국어로 소개하는 고품격 인터랙티브 웹 애플리케이션입니다.

---

## 🚀 로컬 환경에서 실행 및 개발하는 방법

이 프로젝트는 클라우드 샌드박스 환경에서 개발되었으며, 아래의 가이드를 따라 로컬 컴퓨터(VS Code, Cursor 등)로 가져와서 바로 실행할 수 있습니다.

### 1. 프로젝트 다운로드 (내보내기)
* **ZIP 다운로드**: Google AI Studio 화면 우측 상단의 **설정(Settings)** 또는 **내보내기(Export)** 메뉴를 통해 프로젝트 전체를 ZIP 파일로 다운로드할 수 있습니다.
* **GitHub 연동**: 설정 메뉴에서 GitHub 저장소(`https://github.com/cmenter-bot/corea-labs`)와 직접 연동하여 푸시하거나 내려받을 수 있습니다.

---

### 2. 로컬 실행 준비 (Prerequisites)
로컬 컴퓨터에 **Node.js** (v18 이상 권장) 또는 **Bun**이 설치되어 있어야 합니다.

1. 다운로드한 ZIP 파일의 압축을 풀거나 Git Clone을 수행한 뒤, 해당 폴더를 터미널 또는 에디터(VS Code)로 엽니다.
2. 패키지 설치를 완료합니다:
   ```bash
   # npm을 사용하는 경우
   npm install

   # 또는 bun을 사용하는 경우
   bun install
   ```

---

### 3. 개발 서버 실행 (Development)
로컬 개발 서버를 구동하여 소스 코드 수정 시 실시간으로 화면을 확인할 수 있습니다.
```bash
npm run dev
# 또는
bun run dev
```
개발 서버가 시작되면 브라우저에서 **[http://localhost:3000](http://localhost:3000)**으로 접속합니다.

---

### 4. 빌드 및 확인
서버 없이 올릴 수 있는 정적 파일을 `dist`에 만듭니다. 번역이 빠진 문장이 있으면 `missing-translations.json`에 적고 빌드가 실패합니다.
```bash
npm run build
npm run preview
```

---

## 📂 프로젝트 주요 구조 (Project Structure)

* `/src/components`: UI를 이루는 다양한 섹션 및 컴포넌트들
  * `HomeView.tsx` - 월 선택, 다가오는 축제, 첫 방문 안내
  * `HeritageView.tsx` - 무형/유형/자연유산 타임라인 및 필터 뷰
  * `Navbar.tsx` - 다국어 지원 내비게이션 바
  * `KoreaLogoIcon.tsx` - 태극 문양의 인터랙티브 로고 아이콘
* `/src/i18n/*.json`: 언어별 번역 (영어 원문이 키)
* `/src/data.ts`: 유산, 음식, 궁궐, 축제 소개
* `/src/schedule.ts`: 축제 날짜, 출처, 서울에서 걸리는 시간 (**해마다 여기만 고치면 됩니다**)
* `/public/og`: 축제별 공유 이미지
