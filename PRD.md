# AI 할일 관리 서비스 PRD (Product Requirements Document)

## 📌 프로젝트 개요

### 제품명
**AI Todo Manager** - 자연어로 일정을 입력하면 AI가 자동으로 정리하고 관리하는 스마트 할일 관리 서비스

### 목표
복잡한 일정을 자연어로 입력하면 AI가 자동으로 파싱하고 정리하여 체계적으로 관리할 수 있도록 지원

## 🎯 핵심 기능

### 1. AI 자연어 일정 입력
**기능**: 사용자가 자연어로 일정을 입력하면 AI가 자동 파싱

**입력 예시**:
```
"이번 주 금요일에 ai 서비스 기획 발표를 21시에 줌으로 해. 
또한 llm수업에 대한 발표를 해. 이건 언제하는지 잘 모르겠다. 
그리고 이번주 수요일 초등학교 늘봄학교 가치동행일자리에서 
운동회 보조를 14-16시, 13:45에 매주 수요일에 하는 돌봄학생들을 
어울터로 인솔하는 것을 해. 25일 토요일 14시에는 강남에서 
데이터분석가의 취업강의를 듣기로 했어."
```

**AI 파싱 결과**:
```json
[
  {
    "title": "AI 서비스 기획 발표",
    "date": "2025-10-24 (금요일)",
    "time": "21:00",
    "location": "Zoom",
    "type": "presentation",
    "priority": "high"
  },
  {
    "title": "LLM 수업 발표",
    "date": "TBD",
    "time": "TBD",
    "status": "incomplete_info",
    "priority": "high"
  },
  {
    "title": "돌봄학생 어울터 인솔",
    "date": "매주 수요일",
    "time": "13:45",
    "location": "초등학교",
    "type": "recurring",
    "recurrence": "weekly"
  },
  {
    "title": "운동회 보조",
    "date": "매주 수요일",
    "time": "14:00-16:00",
    "location": "늘봄학교 가치동행일자리",
    "type": "recurring",
    "recurrence": "weekly"
  },
  {
    "title": "데이터분석가 취업강의",
    "date": "2025-10-25 (토요일)",
    "time": "14:00",
    "location": "강남",
    "type": "lecture"
  }
]
```

### 2. 스마트 캘린더 뷰
- 일간/주간/월간 뷰
- 색상 코딩 (타입별)
- 드래그 앤 드롭 일정 변경

### 3. AI 추천 시스템
- 겹치는 일정 자동 감지 및 경고
- 최적 시간 추천
- 우선순위 자동 제안

### 4. 반복 일정 관리
- 매주/매월 반복 일정 자동 생성
- 예외 처리 (휴일 등)

### 5. 알림 시스템
- 일정 시작 전 알림
- 불완전한 정보 알림 (예: LLM 수업 시간 미정)

## 🛠 기술 스택

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **AI Integration**: Vercel AI SDK

### Backend
- **API Routes**: Next.js API Routes
- **AI Model**: OpenAI GPT-4
- **Database**: 
  - Option 1: Supabase PostgreSQL
  - Option 2: Vercel Postgres
  - Option 3: Local SQLite (development)

### Deployment
- **Platform**: Vercel (무료)
- **CI/CD**: GitHub Actions

## 📱 사용자 스토리

### Story 1: 일정 입력
```
As a 사용자
I want to 자연어로 일정을 입력하고 싶다
So that 빠르게 여러 일정을 추가할 수 있다
```

### Story 2: 일정 확인
```
As a 사용자
I want to 주간 캘린더에서 일정을 한눈에 보고 싶다
So that 이번 주 일정을 파악할 수 있다
```

### Story 3: AI 추천
```
As a 사용자
I want to AI가 일정 충돌을 알려주길 원한다
So that 일정을 미리 조정할 수 있다
```

## 🎨 UI/UX 설계

### 메인 화면
- 상단: AI 입력 창 (자연어)
- 중앙: 캘린더 뷰
- 우측: 할일 리스트
- 하단: 오늘의 일정

### 색상 시스템
- 🔴 발표/미팅: Red
- 🔵 수업: Blue
- 🟢 일상/루틴: Green
- 🟡 미정: Yellow

## 🚀 MVP 기능 (1차)

### Must Have
- ✅ AI 자연어 일정 파싱
- ✅ 캘린더 뷰 (주간)
- ✅ 할일 CRUD
- ✅ 반복 일정

### Should Have
- ✅ AI 일정 충돌 감지
- ✅ 우선순위 자동 설정
- ✅ 다크모드

### Nice to Have
- ⏳ 알림 시스템
- ⏳ 모바일 앱
- ⏳ 음성 입력

## 📊 성공 지표

- 일정 파싱 정확도: 90% 이상
- 사용자 일정 입력 시간: 50% 단축
- 일정 충돌 감지율: 95% 이상

## 🗺 개발 로드맵

### Week 1: 기본 구조
- Next.js 프로젝트 생성
- shadcn/ui 설정
- 기본 레이아웃

### Week 2: AI 통합
- AI SDK 통합
- 자연어 파싱 구현
- 데이터베이스 연결

### Week 3: 캘린더 & UI
- 캘린더 컴포넌트
- 할일 리스트
- 반복 일정

### Week 4: 배포 & 테스트
- Vercel 배포
- 사용자 테스트
- 버그 수정

## 💼 비즈니스 모델

### 무료 티어
- 월 30개 일정
- 기본 AI 파싱

### 프로 티어
- 무제한 일정
- 고급 AI 분석
- 알림 기능
- 팀 공유

