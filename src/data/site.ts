import type { Locale, Text } from '../i18n';

export const person = {
  name: 'Luiz Figueiredo',
  email: 'luizrfcdev@gmail.com',
  github: 'https://github.com/luizrfcdev',
  linkedin: 'https://www.linkedin.com/in/luizfigueiredodev/',
};

/** The hero reads `before`, then one of `words` (they roll), then `after`. */
export const hero: Record<Locale, { hello: string; before?: string; words: string[]; after?: string }> = {
  en: { hello: 'Hi, I’m Luiz.', before: 'I build', words: ['ideas that ship.', 'backends.', 'mobile apps.', 'automations.', 'AI assistants.'] },
  pt: { hello: 'Oi, eu sou Luiz.', before: 'Eu construo', words: ['ideias que funcionam.', 'backends.', 'aplicativos.', 'automações.', 'assistentes de IA.'] },
  ko: { hello: '안녕하세요, Luiz입니다.', words: ['아이디어를 현실로', '백엔드를', '모바일 앱을', '자동화 도구를', 'AI 어시스턴트를'], after: '만듭니다.' },
};

export const intro: Text = {
  en: 'Software Engineer and AI Engineer. I specialize in bringing LLMs into real products, from backend to interface.',
  pt: 'Software Engineer e AI Engineer. Especialista em levar LLMs para produtos reais, do backend à interface.',
  ko: '소프트웨어 엔지니어이자 AI 엔지니어입니다. 백엔드부터 인터페이스까지, LLM을 실제 제품에 적용하는 일을 전문으로 합니다.',
};

export const statement: Text = {
  en: 'Software Engineer with experience building mobile products, business systems and AI applications. I work across the entire development cycle, combining architecture, implementation and modern technologies to turn problems into software solutions.',
  pt: 'Engenheiro de Software com experiência no desenvolvimento de produtos mobile, sistemas comerciais e aplicações baseadas em IA. Atuo em todo o ciclo de desenvolvimento, unindo arquitetura, implementação e tecnologias modernas para transformar problemas em soluções de software.',
  ko: '모바일 제품, 비즈니스 시스템, AI 기반 애플리케이션을 개발해 온 소프트웨어 엔지니어입니다. 아키텍처와 구현, 최신 기술을 결합해 개발 전 과정에 참여하며, 문제를 소프트웨어 솔루션으로 바꿉니다.',
};

export const skills: { group: Text; items: string }[] = [
  {
    group: { en: 'AI and LLMs', pt: 'IA e LLMs', ko: 'AI, LLM' },
    items: 'RAG, Embeddings, pgvector, Structured outputs, Few-shot prompting, Tool calling, LLM evaluation, LangChain, LangGraph, Gemini API, DeepSeek API',
  },
  { group: { en: 'Backend', pt: 'Backend', ko: '백엔드' }, items: 'Python, FastAPI, TypeScript, Node.js, NestJS, PostgreSQL, REST APIs' },
  { group: { en: 'Web and mobile', pt: 'Web e mobile', ko: '웹, 모바일' }, items: 'React, Next.js, Flutter, Dart, BLoC, Provider, Hive, Firebase' },
  { group: { en: 'Infrastructure', pt: 'Infraestrutura', ko: '인프라' }, items: 'AWS, Docker, GitHub Actions, Codemagic, Stripe' },
];

export const languages: { group: Text; items: Text } = {
  group: { en: 'Languages', pt: 'Idiomas', ko: '언어' },
  items: {
    en: 'Portuguese native, English TOEFL iBT 100, Korean TOPIK 5',
    pt: 'Português nativo, Inglês TOEFL iBT 100, Coreano TOPIK 5',
    ko: '포르투갈어 모국어, 영어 TOEFL iBT 100, 한국어 TOPIK 5급',
  },
};

export const ui = {
  home: { en: 'Home', pt: 'Início', ko: '홈' },
  projects: { en: 'Projects', pt: 'Projetos', ko: '프로젝트' },
  stack: { en: 'Stack', pt: 'Stack', ko: '기술 스택' },
  contact: { en: 'Contact', pt: 'Contato', ko: '연락처' },
  sections: { en: 'Sections', pt: 'Seções', ko: '섹션' },
  siteLanguage: { en: 'Site language', pt: 'Idioma do site', ko: '사이트 언어' },
  challenge: { en: 'The Challenge', pt: 'O desafio', ko: '과제' },
  solution: { en: 'The Solution', pt: 'A solução', ko: '해결 방법' },
  highlights: { en: 'Technical Highlights', pt: 'Destaques técnicos', ko: '기술적 특징' },
  techStack: { en: 'Tech Stack', pt: 'Tecnologias', ko: '기술 스택' },
  previous: { en: 'Previous screens', pt: 'Telas anteriores', ko: '이전 화면' },
  next: { en: 'Next screens', pt: 'Próximas telas', ko: '다음 화면' },
  screens: { en: 'Screens', pt: 'Telas', ko: '화면' },
  seeProjects: { en: 'See projects', pt: 'Ver projetos', ko: '프로젝트 보기' },
  resume: { en: 'Résumé (PDF)', pt: 'Currículo (PDF)', ko: '이력서 (PDF)' },
  repo: { en: 'About it on GitHub', pt: 'Detalhes no GitHub', ko: 'GitHub에서 자세히' },
  contactTitle: { en: 'You bring the problem. I build the solution.', pt: 'Você traz o problema. Eu construo a solução.', ko: '문제를 들려주세요. 해결책을 만들겠습니다.' },
  copyEmail: { en: 'Copy email', pt: 'Copiar e-mail', ko: '이메일 복사' },
  copied: { en: 'Email copied', pt: 'E-mail copiado', ko: '복사했습니다' },
  email: { en: 'Email', pt: 'E-mail', ko: '이메일' },
} satisfies Record<string, Text>;
