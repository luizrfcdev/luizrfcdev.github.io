import type { Text, TextList } from '../i18n';

export interface Print {
  /** File name inside src/assets/prints. {lang} becomes pt or en (Korean uses en). */
  file: string;
  device: 'phone' | 'browser';
  label: Text;
}

export interface Project {
  id: string;
  name: string;
  /** Icon tile: file inside src/assets/logos, gradient (top, bottom) and symbol size relative to the tile. */
  logo: { file: string; tile: [string, string]; size: string };
  status: Text;
  title?: Text;
  summary: Text;
  /** With challenge and solution the project is shown as a case study. */
  challenge?: Text;
  solution?: Text;
  how: TextList;
  stack: string[];
  repo: string;
  live?: { url: string; label: Text };
  prints: Print[];
}

export const projects: Project[] = [
  {
    id: 'koreanflashgen',
    name: 'KoreanFlashGen',
    logo: { file: 'koreanflashgen.png', tile: ['#ffffff', '#dfe7f8'], size: '62%' },
    status: { en: 'Live, paid subscription', pt: 'No ar, com assinatura paga', ko: '유료 구독 서비스 운영 중' },
    title: {
      en: 'AI-Powered Korean Flashcard Generator',
      pt: 'Gerador de flashcards de coreano com IA',
      ko: 'AI 기반 한국어 플래시카드 생성기',
    },
    summary: {
      en: 'An AI-powered language learning platform that helps Korean learners create structured, personalized flashcards from vocabulary in seconds.',
      pt: 'Uma plataforma de aprendizado de idiomas com IA que ajuda estudantes de coreano a criar flashcards estruturados e personalizados a partir de vocabulário, em segundos.',
      ko: '한국어 학습자가 단어만으로 체계적인 맞춤형 플래시카드를 몇 초 만에 만들 수 있도록 돕는 AI 기반 언어 학습 플랫폼입니다.',
    },
    challenge: {
      en: 'Creating high-quality flashcards requires more than translating individual words. Learners need contextual explanations, natural example sentences, and accurate translations to build meaningful study materials.',
      pt: 'Criar bons flashcards exige mais do que traduzir palavras isoladas. Quem estuda precisa de explicações em contexto, frases de exemplo naturais e traduções precisas para montar um material de estudo útil.',
      ko: '좋은 플래시카드를 만들려면 단어를 하나씩 번역하는 것만으로는 부족합니다. 의미 있는 학습 자료가 되려면 맥락에 맞는 설명, 자연스러운 예문, 정확한 번역이 필요합니다.',
    },
    solution: {
      en: 'Built an AI-powered content generation pipeline using structured LLM outputs and schema validation to generate complete learning materials in batches. Developed the platform’s backend, frontend, and subscription infrastructure, including payment processing, webhooks, and usage controls.',
      pt: 'Construí um pipeline de geração de conteúdo com IA que usa saídas estruturadas de LLM e validação de schema para gerar materiais de estudo completos em lotes. Desenvolvi o backend, o frontend e a infraestrutura de assinaturas da plataforma, incluindo pagamentos, webhooks e controle de uso.',
      ko: '구조화된 LLM 출력과 스키마 검증을 활용해 완성된 학습 자료를 일괄 생성하는 AI 콘텐츠 생성 파이프라인을 구축했습니다. 결제 처리, 웹훅, 사용량 제어를 포함한 구독 인프라와 백엔드, 프론트엔드도 직접 개발했습니다.',
    },
    how: {
      en: [
        'Structured LLM outputs with schema validation.',
        'Batch generation of 10 flashcards in approximately 4 seconds.',
        'Subscription management and payment webhooks.',
        'Token usage tracking and rate limiting.',
      ],
      pt: [
        'Saídas estruturadas de LLM com validação de schema.',
        'Geração em lote de 10 flashcards em cerca de 4 segundos.',
        'Gestão de assinaturas e webhooks de pagamento.',
        'Monitoramento do uso de tokens e limite de requisições.',
      ],
      ko: [
        '스키마 검증을 적용한 구조화된 LLM 출력.',
        '플래시카드 10장을 약 4초 만에 일괄 생성.',
        '구독 관리 및 결제 웹훅.',
        '토큰 사용량 추적 및 요청 제한.',
      ],
    },
    stack: ['Next.js', 'NestJS', 'TypeScript', 'PostgreSQL', 'LLM APIs'],
    repo: 'https://github.com/luizrfcdev/koreanflashgen-showcase',
    live: { url: 'https://koreanflashgen.com', label: { en: 'Open the site', pt: 'Abrir o site', ko: '사이트 열기' } },
    prints: [
      { file: 'koreanflashgen-home-{lang}.png', device: 'browser', label: { en: 'Home page', pt: 'Página inicial', ko: '첫 화면' } },
      { file: 'koreanflashgen-words-{lang}.png', device: 'browser', label: { en: 'Paste the words', pt: 'Colar as palavras', ko: '단어 입력' } },
      { file: 'koreanflashgen-card-{lang}.png', device: 'browser', label: { en: 'Set up the card', pt: 'Montar o card', ko: '카드 구성' } },
      { file: 'koreanflashgen-style-{lang}.png', device: 'browser', label: { en: 'Choose the image style', pt: 'Escolher o estilo das imagens', ko: '이미지 스타일 선택' } },
      { file: 'koreanflashgen-images-{lang}.png', device: 'browser', label: { en: 'AI searches the images', pt: 'A IA busca as imagens', ko: 'AI 이미지 검색' } },
      { file: 'koreanflashgen-generating-{lang}.png', device: 'browser', label: { en: 'Generate the deck', pt: 'Gerar o deck', ko: '덱 생성' } },
      { file: 'koreanflashgen-done-{lang}.png', device: 'browser', label: { en: 'Download for Anki', pt: 'Baixar para o Anki', ko: 'Anki용 다운로드' } },
    ],
  },
  {
    id: 'jisikcore',
    name: 'JisikCore',
    logo: { file: 'jisikcore.svg', tile: ['#1d3a3b', '#050d0e'], size: '74%' },
    status: { en: 'Study project, deployed on AWS', pt: 'Projeto de estudo, publicado na AWS', ko: '학습 프로젝트, AWS에 배포' },
    title: {
      en: 'RAG-Based Korean Learning Assistant',
      pt: 'Assistente de estudo de coreano com RAG',
      ko: 'RAG 기반 한국어 학습 어시스턴트',
    },
    summary: {
      en: 'An AI-powered Korean learning assistant that answers questions using a curated knowledge base built from personal study materials, providing contextual explanations grounded in trusted learning resources.',
      pt: 'Um assistente de estudo de coreano com IA que responde perguntas a partir de uma base de conhecimento selecionada, feita com materiais de estudo pessoais, e dá explicações em contexto apoiadas em fontes confiáveis.',
      ko: '개인 학습 자료로 구축한 지식 베이스를 바탕으로 질문에 답하고, 신뢰할 수 있는 자료에 근거해 맥락에 맞는 설명을 제공하는 AI 한국어 학습 어시스턴트입니다.',
    },
    challenge: {
      en: 'General-purpose AI models can generate inaccurate explanations or introduce information that is not covered by a learner’s actual study materials. Providing reliable, source-grounded answers requires controlling both information retrieval and response generation.',
      pt: 'Modelos de IA de uso geral podem gerar explicações imprecisas ou trazer informações que não estão no material de quem estuda. Para dar respostas confiáveis e baseadas em fontes, é preciso controlar tanto a busca das informações quanto a geração da resposta.',
      ko: '범용 AI 모델은 부정확한 설명을 만들어 내거나 학습자의 실제 자료에 없는 내용을 덧붙일 수 있습니다. 출처에 근거한 신뢰할 수 있는 답변을 제공하려면 정보 검색과 답변 생성을 모두 제어해야 합니다.',
    },
    solution: {
      en: 'Built a Retrieval-Augmented Generation (RAG) pipeline that processes study documents, creates semantic embeddings, and retrieves relevant content using vector search. The system uses retrieval thresholds and grounding guardrails to prevent unsupported answers, while providing citations linked to the original documents and pages.',
      pt: 'Construí um pipeline de Retrieval-Augmented Generation (RAG) que processa documentos de estudo, cria embeddings semânticos e recupera o conteúdo relevante com busca vetorial. O sistema usa limiares de relevância e guardrails para evitar respostas sem fundamento, e traz citações ligadas aos documentos e páginas originais.',
      ko: '학습 문서를 처리해 시맨틱 임베딩을 생성하고, 벡터 검색으로 관련 내용을 찾는 RAG(검색 증강 생성) 파이프라인을 구축했습니다. 검색 임계값과 가드레일로 근거 없는 답변을 방지하고, 원본 문서와 페이지로 연결되는 출처를 함께 제공합니다.',
    },
    how: {
      en: [
        'Document ingestion and recursive text chunking.',
        'Semantic embeddings and vector indexing.',
        'Similarity-based retrieval with relevance thresholds.',
        'Grounded response generation and hallucination guardrails.',
        'Source citations linked to original study materials.',
      ],
      pt: [
        'Ingestão de documentos e divisão recursiva do texto.',
        'Embeddings semânticos e indexação vetorial.',
        'Busca por similaridade com limiares de relevância.',
        'Respostas fundamentadas e guardrails contra alucinações.',
        'Citações ligadas aos materiais de estudo originais.',
      ],
      ko: [
        '문서 수집 및 재귀적 텍스트 청킹.',
        '시맨틱 임베딩 및 벡터 인덱싱.',
        '관련도 임계값을 적용한 유사도 기반 검색.',
        '근거 기반 답변 생성 및 환각 방지 가드레일.',
        '원본 학습 자료로 연결되는 출처 표시.',
      ],
    },
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'pgvector', 'LLM APIs', 'Flutter'],
    repo: 'https://github.com/luizrfcdev/jisikcore-showcase',
    prints: [
      { file: 'jisikcore-home.jpg', device: 'phone', label: { en: 'Home', pt: 'Tela inicial', ko: '홈' } },
      { file: 'jisikcore-answer.jpg', device: 'phone', label: { en: 'Answer with sources', pt: 'Resposta com fontes', ko: '출처가 있는 답변' } },
      { file: 'jisikcore-refusal.jpg', device: 'phone', label: { en: 'Not in the notes', pt: 'Fora das apostilas', ko: '자료에 없는 질문' } },
    ],
  },
  {
    id: 'workoutpad',
    name: 'WorkoutPad',
    logo: { file: 'workoutpad.png', tile: ['#fff4ea', '#e9d3c2'], size: '100%' },
    status: { en: 'In development', pt: 'Em desenvolvimento', ko: '개발 중' },
    title: {
      en: 'AI-Powered Workout Tracking',
      pt: 'Registro de treinos com IA',
      ko: 'AI 기반 운동 기록',
    },
    summary: {
      en: 'A mobile fitness application designed to simplify workout tracking through natural language input, allowing users to log their training without manually filling out complex forms.',
      pt: 'Um aplicativo mobile de treino que simplifica o registro com linguagem natural: a pessoa anota o treino sem preencher formulários complexos.',
      ko: '자연어 입력으로 운동 기록을 간편하게 만드는 모바일 피트니스 앱입니다. 복잡한 양식을 일일이 채우지 않고도 운동을 기록할 수 있습니다.',
    },
    challenge: {
      en: 'Traditional workout trackers require users to navigate multiple fields and manually enter exercise details, sets, repetitions, and weights. This creates unnecessary friction during workout sessions.',
      pt: 'Aplicativos de treino tradicionais obrigam a passar por vários campos e digitar exercícios, séries, repetições e cargas um a um. Isso atrapalha o treino sem necessidade.',
      ko: '기존 운동 기록 앱에서는 여러 입력란을 오가며 운동 종목, 세트, 반복 횟수, 중량을 직접 입력해야 합니다. 이 과정이 운동의 흐름을 불필요하게 끊습니다.',
    },
    solution: {
      en: 'Developing an AI-powered parsing pipeline that converts natural language workout descriptions into strictly structured training data. The system combines LLM-based extraction, few-shot prompting, output validation, and fallback parsing to ensure consistent data for the application interface.',
      pt: 'Estou desenvolvendo um pipeline de parsing com IA que converte descrições de treino em linguagem natural em dados rigorosamente estruturados. O sistema combina extração com LLM, few-shot prompting, validação da saída e parsing de fallback para garantir dados consistentes na interface do aplicativo.',
      ko: '자연어로 적은 운동 내용을 엄격하게 구조화된 데이터로 변환하는 AI 파싱 파이프라인을 개발하고 있습니다. LLM 기반 추출, 퓨샷 프롬프팅, 출력 검증, 폴백 파싱을 결합해 앱 화면에 일관된 데이터를 제공합니다.',
    },
    how: {
      en: [
        'Natural language processing for workout logging.',
        'LLM-based structured data extraction.',
        'Few-shot prompting and output validation.',
        'Deterministic fallback parsing for reliable UI rendering.',
      ],
      pt: [
        'Processamento de linguagem natural para registrar treinos.',
        'Extração de dados estruturados com LLM.',
        'Few-shot prompting e validação da saída.',
        'Parsing de fallback determinístico para uma interface confiável.',
      ],
      ko: [
        '운동 기록을 위한 자연어 처리.',
        'LLM 기반 구조화 데이터 추출.',
        '퓨샷 프롬프팅 및 출력 검증.',
        '안정적인 UI 렌더링을 위한 결정론적 폴백 파싱.',
      ],
    },
    stack: ['Flutter', 'Dart', 'LLM APIs', 'PostgreSQL'],
    repo: 'https://github.com/luizrfcdev/workoutpad-showcase',
    prints: [
      { file: 'workoutpad-note.jpg', device: 'phone', label: { en: 'Write the workout', pt: 'Anotar o treino', ko: '운동 기록' } },
      { file: 'workoutpad-calendar.jpg', device: 'phone', label: { en: 'Training days', pt: 'Dias de treino', ko: '운동한 날' } },
      { file: 'workoutpad-workouts.jpg', device: 'phone', label: { en: 'Workout history', pt: 'Histórico de treinos', ko: '운동 내역' } },
      { file: 'workoutpad-plans.jpg', device: 'phone', label: { en: 'Workout plans', pt: 'Fichas de treino', ko: '운동 루틴' } },
      { file: 'workoutpad-load.jpg', device: 'phone', label: { en: 'Load progress', pt: 'Evolução da carga', ko: '중량 변화' } },
      { file: 'workoutpad-volume.jpg', device: 'phone', label: { en: 'Volume progress', pt: 'Evolução do volume', ko: '볼륨 변화' } },
      { file: 'workoutpad-menu.jpg', device: 'phone', label: { en: 'Menu', pt: 'Menu', ko: '메뉴' } },
    ],
  },
  {
    id: 'podomoro',
    name: 'Podomoro',
    logo: { file: 'podomoro.png', tile: ['#45454b', '#0b0b0d'], size: '58%' },
    status: { en: 'On Google Play', pt: 'No Google Play', ko: 'Google Play 출시' },
    summary: {
      en: 'A grape-themed Pomodoro timer for studying. The name plays on 포도, Korean for grape.',
      pt: 'Um timer Pomodoro para estudar, com tema de uva. O nome brinca com 포도, uva em coreano.',
      ko: '포도를 테마로 한 공부용 뽀모도로 타이머입니다. 이름은 포도와 뽀모도로를 합쳤습니다.',
    },
    how: {
      en: [
        'Drag the dial to set anything from 5 to 120 minutes.',
        'Each study topic has its own colour, and a heatmap keeps the history.',
        'It keeps running in the background, with sound and vibration at the end.',
      ],
      pt: [
        'Arraste o círculo para escolher de 5 a 120 minutos.',
        'Cada tema de estudo tem sua cor, e um mapa de calor guarda o histórico.',
        'Continua rodando em segundo plano e avisa com som e vibração no fim.',
      ],
      ko: [
        '다이얼을 돌려 5분에서 120분까지 설정합니다.',
        '공부 주제마다 색이 다르고, 히트맵으로 기록을 볼 수 있습니다.',
        '백그라운드에서도 계속 작동하고, 끝나면 소리와 진동으로 알려 줍니다.',
      ],
    },
    stack: ['Flutter', 'BLoC', 'Firebase', 'Hive'],
    repo: 'https://github.com/luizrfcdev/podomoro-showcase',
    live: {
      url: 'https://play.google.com/store/apps/details?id=com.luizrfcdev.podomoro_bloc',
      label: { en: 'See it on Google Play', pt: 'Ver no Google Play', ko: 'Google Play에서 보기' },
    },
    prints: [
      { file: 'podomoro-timer-light.jpg', device: 'phone', label: { en: 'Set the time', pt: 'Escolher o tempo', ko: '시간 설정' } },
      { file: 'podomoro-focus-light.jpg', device: 'phone', label: { en: 'Focus session', pt: 'Sessão de foco', ko: '집중 세션' } },
      { file: 'podomoro-history-light.jpg', device: 'phone', label: { en: 'Study history', pt: 'Histórico', ko: '공부 기록' } },
      { file: 'podomoro-profile-light.jpg', device: 'phone', label: { en: 'Profile and streaks', pt: 'Perfil e sequência', ko: '프로필과 연속 기록' } },
      { file: 'podomoro-settings-light.jpg', device: 'phone', label: { en: 'Settings', pt: 'Configurações', ko: '설정' } },
      { file: 'podomoro-timer-dark.jpg', device: 'phone', label: { en: 'Set the time, dark mode', pt: 'Escolher o tempo, modo escuro', ko: '시간 설정, 다크 모드' } },
      { file: 'podomoro-focus-dark.jpg', device: 'phone', label: { en: 'Focus session, dark mode', pt: 'Sessão de foco, modo escuro', ko: '집중 세션, 다크 모드' } },
      { file: 'podomoro-history-dark.jpg', device: 'phone', label: { en: 'Study history, dark mode', pt: 'Histórico, modo escuro', ko: '공부 기록, 다크 모드' } },
      { file: 'podomoro-profile-dark.jpg', device: 'phone', label: { en: 'Profile and streaks, dark mode', pt: 'Perfil e sequência, modo escuro', ko: '프로필과 연속 기록, 다크 모드' } },
      { file: 'podomoro-settings-dark.jpg', device: 'phone', label: { en: 'Settings, dark mode', pt: 'Configurações, modo escuro', ko: '설정, 다크 모드' } },
    ],
  },
];
