// 📁 포트폴리오 데이터 — 1교시에 직접 채웁니다.
// 화면(App.jsx)은 이 데이터를 읽어서 그립니다. 내용은 여기서, 모양은 화면 코드에서!
//
// - url:     내 배포 사이트 주소 (GitHub Pages 또는 Netlify) — 직접 접속해서 열리는지 확인한 주소만!
// - code:    내 Fork 저장소 주소 (https://github.com/<내아이디>/<저장소이름>)
// - summary: 이 결과물이 무엇인지 한 줄
// - learned: 이 결과물로 배운 점 한 줄 (그 주차 README 회고를 참고하세요)
// - image:   public/screenshots/ 에 넣은 스크린샷 파일 이름 (예: 'w04-calculator.png')

export const profile = {
  name: '허예림',
  intro: '폴리텍대학교 사이버보안 허예림 입니다.',
  github: 'https://github.com/heoyr123',
}

export const projects = [
  {
    week: 4, title: '계산기', repo: '26-w04-calculator',
    tools: ['Gemini', 'GitHub Pages'],
    url: 'https://heoyr123.github.io/26-w04-calculator/',
    code: 'https://github.com/heoyr123/26-w04-calculator',
    summary: '사칙연산이 되는 기본 웹 계산기',
    learned: 'AI가 짜준 코드를 처음 제대로 읽어보고, 내 손으로 직접 수정해서 웹사이트로 배포까지 해본 첫 결과물이라 신기했다.',
    image: 'w04-calculator.png',
  },
  {
    week: 4, title: '반응형 프로필 카드', repo: '26-w04-profilecard',
    tools: ['Gemini', 'GitHub Pages'],
    url: 'https://heoyr123.github.io/26-w04-profilecard/',
    code: 'https://github.com/heoyr123/26-w04-profilecard',
    summary: '화면 크기에 따라 모양이 맞춰지는 내 소개 카드',
    learned: 'CSS로 화면 크기에 맞게 레이아웃을 맞추는 법을 익혔고, GitHub Pages 브랜치 설정이 꼬였을 때 직접 해결하는 법도 배웠다.',
    image: 'w04-profilecard.png',
  },
  {
    week: 5, title: '보안회사 웹사이트 (인라인 생성)', repo: '26-w05-web-inline',
    tools: ['Copilot 인라인', 'GitHub Pages'],
    url: 'https://heoyr123.github.io/26-w05-web-inline/',
    code: 'https://github.com/heoyr123/26-w05-web-inline',
    summary: '코파일럿 자동완성으로 한 줄씩 만든 보안회사 소개 페이지',
    learned: '코파일럿이 바로바로 코드를 추천해 줘서 편했지만, 전체 틀 없이 한 줄씩 만들다 보니 앞뒤 디자인을 맞추는 게 은근히 손이 많이 갔다.',
    image: 'w05-web-inline.png',
  },
  {
    week: 5, title: '보안회사 웹사이트 (Plan 모드)', repo: '26-w05-web-plan',
    tools: ['Copilot Plan 모드', 'GitHub Pages'],
    url: 'https://heoyr123.github.io/26-w05-web-plan/',
    code: 'https://github.com/heoyr123/26-w05-web-plan',
    summary: '전체 설계를 먼저 짜고 만든 보안회사 소개 페이지',
    learned: '코드를 바로 짜는 것보다 먼저 전체 구조와 계획을 세워두고 시작하니까 훨씬 깔끔하고 일관성 있는 페이지가 나왔다.',
    image: 'w05-web-plan.png',
  },
  {
    week: 6, title: '사과게임', repo: '26-w06-apple',
    tools: ['Copilot Agent', 'PRD', 'GitHub Pages'],
    url: 'https://heoyr123.github.io/26-w06-apple/',
    code: 'https://github.com/heoyr123/26-w06-apple',
    summary: '드래그해서 숫자 합이 10이 되면 터지는 사과 퍼즐 게임',
    learned: '게임 규칙을 먼저 문서(PRD)로 꼼꼼히 정리해서 AI한테 넘기니까 복잡한 드래그 판정도 훨씬 정확하게 만들어줬다.',
    image: 'w06-apple.png',
  },
  {
    week: 7, title: '지뢰찾기', repo: '26-w06-minesweeper',
    tools: ['PRD', 'GitHub Pages'],
    url: 'https://heoyr123.github.io/26-w06-minesweeper/',
    code: 'https://github.com/heoyr123/26-w06-minesweeper',
    summary: '난이도 선택과 깃발 꽂기가 되는 웹 지뢰찾기 게임',
    learned: '주변 지뢰 개수를 세고 빈칸을 한 번에 여는 로직이 생각보다 까다로웠는데, 요구사항을 구체적으로 적어서 해결할 수 있었다.',
    image: 'w06-minesweeper.png',
  },
  {
    week: 8, title: '투두리스트', repo: '26-w08-todo',
    tools: ['Codespaces', 'Tailwind', 'GitHub Pages'],
    url: 'https://heoyr123.github.io/26-w08-todo/',
    code: 'https://github.com/heoyr123/26-w08-todo',
    summary: '할 일을 적고 완료 표시와 필터링을 할 수 있는 체크리스트',
    learned: '브라우저에서 바로 개발하는 Codespaces 환경을 써봤고, 새로고침해도 데이터가 날아가지 않게 저장하는 법을 익혔다.',
    image: 'w08-todo.png',
  },
  {
    week: 9, title: '감정 일기', repo: '26-w09-diary',
    tools: ['React', 'Supabase', 'GitHub Pages'],
    url: 'https://heoyr123.github.io/26-w09-diary/',
    code: 'https://github.com/heoyr123/26-w09-diary',
    summary: '오늘의 기분과 일기를 기록하고 DB에 저장하는 일기장 앱',
    learned: '처음으로 React와 외부 데이터베이스(Supabase)를 연결해서, 내가 쓴 글이 실제로 서버에 저장되고 불러와지는 걸 구현해 봤다.',
    image: 'w09-diary.png',
  },
  {
    week: 10, title: '날씨·미세먼지 대시보드', repo: '26-w10-weather',
    tools: ['Antigravity', 'Open-Meteo API', 'React'],
    url: 'https://heoyr123.github.io/26-w10-weather/',
    code: 'https://github.com/heoyr123/26-w10-weather',
    summary: '실시간 날씨와 미세먼지 수치를 한눈에 보여주는 대시보드',
    learned: '외부 날씨 API에서 실시간 데이터를 받아와 화면에 뿌려주는 흐름을 익혔고, 데이터가 늦게 오거나 에러가 날 때 처리하는 법도 배웠다.',
    image: 'w10-weather.png',
  },
  {
    week: 11, title: '모바일 OTP', repo: '26-w11-mobile-otp',
    tools: ['Web Crypto API', 'React'],
    url: 'https://heoyr123.github.io/26-w11-mobile-otp/',
    code: 'https://github.com/heoyr123/26-w11-mobile-otp',
    summary: '30초마다 일회용 인증번호가 바뀌는 모바일 OTP 웹 앱',
    learned: '따로 무거운 외부 라이브러리 없이 브라우저 기본 보안 기능(Web Crypto API)만으로도 실제 OTP 인증번호를 만들 수 있다는 게 흥미로웠다.',
    image: 'w11-mobile-otp.png',
  },
  {
    week: 12, title: '비밀번호 보안 도구', repo: '26-w12-password',
    tools: ['Vite 직접 구성', 'Web Crypto API', 'HIBP API'],
    url: 'https://heoyr123.github.io/26-w12-password/',
    code: 'https://github.com/heoyr123/26-w12-password',
    summary: '내 비밀번호가 안전한지, 유출된 적 있는지 확인해 주는 보안 도구',
    learned: '비밀번호 전체를 서버에 보내지 않고 해시값 일부만 비교해서 유출 여부를 확인하는 보안 원리를 직접 구현해 보며 배웠다.',
    image: 'w12-password.png',
  },
]
