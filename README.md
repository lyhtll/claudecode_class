# 내 독서 노트 (My Reading Tracker)

개인용 독서 기록 관리 앱입니다. 읽은 책, 읽는 중인 책, 읽고 싶은 책을 체계적으로 기록하고, 별점과 감상을 남길 수 있습니다.

## 기술 스택

- **Frontend**: Next.js 16 (App Router) + React 19 + Tailwind CSS v4
- **Backend**: Supabase (PostgreSQL + Auth)
- **Components**: shadcn/ui
- **Language**: TypeScript

## 시작하기

### 1. Supabase 프로젝트 셋업

#### 1-1. Supabase 프로젝트 생성
1. [supabase.com/dashboard](https://app.supabase.com)에서 "New Project" 클릭
2. 프로젝트 이름 입력, 리전 선택, 데이터베이스 비밀번호 설정
3. 프로젝트 생성 완료

#### 1-2. API 키 복사
1. Project Settings → API로 이동
2. **Project URL**과 **anon public key** 복사
3. 프로젝트 루트의 `.env.local`에 아래와 같이 입력:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
```

#### 1-3. 인증 설정
1. Authentication → URL Configuration로 이동
2. Site URL: `http://localhost:3000` (로컬 개발용)
3. Redirect URLs: `http://localhost:3000/**` 추가
4. Authentication → Email → "Confirm email" **비활성화** (개인용이므로)

#### 1-4. 데이터베이스 테이블 생성
1. SQL Editor (왼쪽 사이드바) → New query 클릭
2. `supabase/migrations/0001_books.sql` 파일의 SQL을 복사해서 붙여넣기
3. "Run" 클릭

### 2. 로컬 개발 환경 셋업

#### 2-1. 의존성 설치
```bash
npm install
```

#### 2-2. 개발 서버 실행
```bash
npm run dev
```

브라우저에서 `http://localhost:3000`으로 접속

#### 2-3. 첫 로그인
1. `/login` 페이지에서 이메일과 비밀번호로 회원가입
2. 자동으로 홈 페이지(`/`)로 리다이렉트됨
3. 책을 추가하고 관리 시작!

## 기능

- 📚 **책 관리**: 추가, 수정, 삭제
- 🏷️ **상태 관리**: "읽고 싶음", "읽는 중", "완독" 분류
- ⭐ **별점 기록**: 1~5점 평가
- 📝 **감상 메모**: 책에 대한 생각과 느낌 기록
- 📅 **독서 기간 추적**: 시작일, 완독일 기록 및 자동 계산
- 🔍 **검색 & 필터**: 제목/저자 검색, 상태별 필터링
- 🔐 **인증**: Supabase Auth를 통한 안전한 개인정보 관리

## 배포

### Vercel에 배포하기

#### 1. GitHub 리포지토리 생성 및 코드 푸시
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/your-username/reading-tracker.git
git push -u origin main
```

#### 2. Vercel 배포
1. [vercel.com](https://vercel.com)에서 계정 생성
2. "Import Project" → GitHub 리포지토리 선택
3. Environment Variables 설정:
   - `NEXT_PUBLIC_SUPABASE_URL`: Supabase Project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Supabase anon key

#### 3. Supabase 설정 업데이트
1. Supabase Dashboard → Authentication → URL Configuration
2. Site URL: 배포된 Vercel URL (예: `https://reading-tracker.vercel.app`)
3. Redirect URLs: `https://reading-tracker.vercel.app/**` 추가

배포 후 `https://reading-tracker.vercel.app`에서 앱 사용 가능!

## 프로젝트 구조

```
reading-tracker/
├── app/
│   ├── page.tsx                 # 홈 페이지 (Server Component)
│   ├── login/
│   │   ├── page.tsx            # 로그인 페이지
│   │   └── actions.ts          # 인증 Server Actions
│   ├── books/
│   │   └── [id]/page.tsx       # 책 상세 페이지 (Server Component)
│   ├── actions.ts              # Books CRUD Server Actions
│   └── layout.tsx
├── components/
│   ├── home-client.tsx         # 홈 페이지 클라이언트 UI
│   ├── book-detail-client.tsx  # 책 상세 클라이언트 UI
│   ├── book-card.tsx           # 책 카드 컴포넌트
│   ├── book-form.tsx           # 책 추가/수정 폼
│   ├── rating-stars.tsx        # 별점 컴포넌트
│   ├── status-filter.tsx       # 상태 필터 컴포넌트
│   └── ui/                     # shadcn/ui 컴포넌트
├── lib/
│   ├── supabase/
│   │   └── server.ts           # Supabase 서버 클라이언트
│   ├── types.ts                # TypeScript 타입
│   ├── mock-data.ts            # 상수 데이터
│   └── utils.ts                # 유틸리티 함수
├── middleware.ts               # 세션 갱신 & 인증 게이트
├── supabase/migrations/
│   └── 0001_books.sql          # 데이터베이스 스키마
├── .env.local                  # 환경 변수 (git 무시)
└── README.md
```

## 보안

- **Row Level Security (RLS)**: 각 사용자는 자신의 책만 조회/수정/삭제 가능
- **Server Actions & Server Components**: 모든 데이터 작업이 서버에서 처리되어 클라이언트에 노출 안 됨
- **JWT 인증**: Supabase Auth의 JWT 토큰 기반 인증
- **HTTPS Only**: 배포 환경에서는 HTTPS 강제

## 추가 기능 아이디어

- 📖 도서 통계 (월별/년도별 독서량)
- 🏆 독서 목표 설정 및 추적
- 🏷️ 태그 기능
- 📤 데이터 내보내기 (CSV, JSON)
- 📱 모바일 앱 (React Native)

## 라이선스

MIT

## 문의 및 피드백

문제 발생 시 GitHub Issues를 통해 보고해주세요.
