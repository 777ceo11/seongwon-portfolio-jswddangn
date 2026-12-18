// 포트폴리오 바로가기와 서비스 목록은 이 파일만 고치면 됩니다.

// 왼쪽 메뉴에서 바로 이동할 포트폴리오 쪽
export const CHAPTERS = [
  { title: "프로필", page: 2 },
  { title: "Plate AI", page: 4 },
  { title: "ILLO 영어 회화 스터디", page: 10 },
  { title: "천안형 GPT 데이터 구축", page: 12 },
  { title: "그 밖의 시도", page: 15 },
];

// 쪽마다 화면 낭독기에 읽어 줄 설명. 개수가 곧 전체 쪽수입니다.
export const PAGES = [
  "표지. Business Problem Solver 정성원",
  "프로필. 학력, 경력, 교육, 활동, 자격증, 핵심 역량",
  "프로젝트 목록. Plate AI, ILLO, 천안형 GPT, 그 밖의 시도",
  "Plate AI. 차를 몰라도 살지 말지 판단할 수 있게. 문제, 해결, 내 역할",
  "Plate AI. 부족한 건 정보가 아니라 해석이었어요. 이용 전 설문 63명 결과",
  "Plate AI. 자동화보다 수요를 먼저 확인했어요. 사람이 개입하는 MVP",
  "Plate AI. 정보를 늘리는 대신 결론을 앞세웠어요. 구매 판정 4단계",
  "Plate AI. 실제로 만든 리포트 화면 두 건",
  "Plate AI. 리포트를 읽고 구매를 다시 판단했어요. 결과와 배운 점",
  "ILLO 대학생 영어 회화 스터디. 누구나 말할 기회를 갖는 스터디",
  "ILLO. 리더가 없어도 대화가 이어지게 만든 1:1 대화 도구",
  "천안형 GPT. 기준부터 맞추고 반복은 자동화했어요",
  "천안형 GPT. 하루 30건이던 일을 700건으로 늘린 자동화 과정",
  "천안형 GPT. 막힌 곳은 기준과 도구로 풀었어요",
  "그 밖의 시도. 차량 문 우산, Meal Eat",
  "마무리. 배우는 데 그치지 않고, 직접 실행하는 사람",
];

export const GROUPS = [
  {
    id: "games", title: "게임", tone: "peach",
    items: [
      // url이 없으면 링크 없는 "제작 중" 카드가 됩니다. 배포하면 url만 추가하세요.
      { name: "학부생 키우기", img: "campus",
        desc: "대학 캠퍼스를 배경으로 학부생을 키우는 도트 그래픽 육성 게임. 지금 다듬고 있습니다." },
      { name: "Premium AI Tetris", img: "tetris", url: "https://tetris-swsw.vercel.app/",
        desc: "방향키로 블록을 쌓아 세 줄을 지우면 미션 성공. 얼마나 빨리 끝냈는지 시간을 잽니다." },
      { name: "INU 벽돌깨기", img: "brick-breaker", url: "https://block-mid-test-sw.vercel.app/",
        desc: "빨간 벽돌 세 개를 먼저 깨면 성공. 목숨은 세 개, 클리어 시간으로 순위를 겨룹니다." },
      { name: "Fruit Match", img: "fruit-match", url: "https://card-game-eosin-eta.vercel.app/",
        desc: "뒤집힌 카드 열여섯 장에서 같은 과일을 찾는 기억력 게임. 걸린 시간과 뒤집은 횟수를 셉니다." },
    ],
  },
  {
    id: "ai", title: "AI 도구", tone: "sky",
    items: [
      { name: "AI 발표 청중 시뮬레이터", img: "ask-ai", url: "https://project-sw-mu.vercel.app/",
        desc: "대본을 넣고 교수, 투자자, 대학생 중 청중을 고르면 AI가 예상 질문을 던집니다." },
      { name: "ChartSense", img: "chart-sense", url: "https://chart-sense.pages.dev/",
        desc: "캔들 차트 이미지를 올리면 AI가 모양을 보고 상승, 하락, 횡보를 판단합니다." },
      { name: "AI 일기 감성 분석", img: "ai-diary", url: "https://ai-diary-sw.vercel.app/",
        desc: "하루를 적으면 AI가 감정을 다섯 가지로 읽고, 제목과 공감의 말을 건넵니다." },
    ],
  },
  {
    id: "daily", title: "생활", tone: "paper",
    items: [
      { name: "온라인 대나무숲", img: "bamboo", url: "https://online-bamboo.vercel.app/",
        desc: "줄에 매달린 굴비에게 30자로 속마음을 외치는 익명 공간. 굴비가 글을 읽어 줍니다." },
      { name: "ILLO STUDY", img: "illo-study", url: "https://illo-study.vercel.app/",
        desc: "영어 회화 질문 60개를 난이도별로 뽑는 슬롯머신. 단어와 예시 답변이 함께 나옵니다." },
      { name: "감자의 옷차림 추천", img: "weather-potato", url: "https://weather-potato.pages.dev/",
        desc: "기상청 날씨를 불러와 지금 기온에 맞는 옷차림을 감자 캐릭터가 추천합니다." },
      { name: "Post-it Board", img: "post-it", url: "https://post-it-memo.vercel.app/",
        desc: "할 일, 아이디어, 기타로 나눠 붙이는 메모판. 분류별로 골라 볼 수 있습니다." },
    ],
  },
  {
    id: "fun", title: "테스트와 재미", tone: "black",
    items: [
      { name: "사랑꾼 테스트", img: "dear-my-love", url: "https://dear-my-love.pages.dev/",
        desc: "내가 답한 질문 열 개를 연인이 맞히는 퀴즈. 결과는 카드로 만들어 공유합니다." },
      { name: "내 몸 티어", img: "body-tier", url: "https://my-body-tier.pages.dev/",
        desc: "키, 몸무게, 나이를 넣으면 게임 랭크처럼 S+부터 C까지 티어를 매겨 줍니다." },
      { name: "신들의 번호", img: "god-lotto", url: "https://god-lotto-number-gen.pages.dev/",
        desc: "신을 고르고 넣을 번호와 뺄 번호를 정하면 로또 번호를 뽑아 주는 생성기입니다." },
    ],
  },
];
