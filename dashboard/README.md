# 📊 스마트 텍스트 요약 대시보드 (Smart Text Summarization Dashboard)

장문의 뉴스 기사, 블로그 포스트, 논문 초록 또는 요약이 필요한 임의의 텍스트를 입력받아, 핵심 정보를 요약하고 관련 키워드의 빈도 분포를 시각적으로 분석해 주는 현대적인 웹 어플리케이션입니다.

---

## ✨ 주요 기능

*   **스마트 텍스트 분석**: 입력된 텍스트의 구조와 내용을 요약하여 중요한 포인트를 빠르게 캐치할 수 있도록 돕습니다.
*   **키워드 빈도 시각화**: `Recharts`를 활용하여 입력한 텍스트에서 가장 자주 등장하는 주요 키워드와 그 빈도 분포를 차트로 보여줍니다.
*   **요약 결과 마크다운 뷰어**: 텍스트 분석 및 요약 결과를 구조화된 마크다운 형식으로 가독성 높게 렌더링합니다.
*   **Zustand 기반 전역 상태 관리**: 앱 전체의 상태 관리가 가볍고 안정적으로 유지되며, 실시간으로 데이터 분석 상태가 반영됩니다.
*   **반응형 UI/UX**: 데스크톱부터 모바일 화면까지 최적화된 반응형 그리드 레이아웃과 현대적인 디자인 테마(Tailwind CSS 4)를 제공합니다.

---

## 🛠️ 기술 스택

*   **Framework**: React 19, TypeScript, Vite
*   **Styling**: Tailwind CSS 4, Lucide React (아이콘)
*   **State Management**: Zustand
*   **Data Visualization**: Recharts
*   **Components**: Radix UI

---

## 🚀 시작하기

프로젝트를 로컬 환경에서 실행하려면 아래의 단계를 따르세요.

### 1. 패키지 설치
프로젝트에 필요한 의존성 라이브러리를 설치합니다.
```bash
npm install
```

### 2. 개발 서버 실행
로컬 개발 서버(`http://localhost:5173`)를 실행합니다.
```bash
npm run dev
```

### 3. 프로젝트 빌드 및 배포 준비
프로젝트를 배포용 파일로 빌드합니다. 결과물은 `dist` 디렉토리에 생성됩니다.
```bash
npm run build
```

---

## 📂 프로젝트 구조

```text
dashboard/
├── src/
│   ├── components/            # UI 및 레이아웃 컴포넌트
│   │   ├── InputSection.tsx         # 텍스트 입력 영역
│   │   ├── KeywordChartSection.tsx  # 키워드 빈도 분포 차트
│   │   ├── ResultSection.tsx        # 분석 요약 결과 표시 영역
│   │   └── SimpleMarkdown.tsx       # 마크다운 렌더러
│   ├── lib/                   # 라이브러리 및 유틸리티 설정
│   ├── store.ts               # Zustand 전역 상태 저장소
│   ├── types.ts               # TypeScript 타입 정의 파일
│   ├── App.tsx                # 메인 애플리케이션 컴포넌트
│   └── main.tsx               # 애플리케이션 진입점
├── package.json
└── vite.config.ts
```
