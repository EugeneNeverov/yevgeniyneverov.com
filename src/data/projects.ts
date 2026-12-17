import type { Lang } from '../lib/paths';

type L = Record<Lang, string>;

export interface Project {
  id: string;
  name: L;
  /** One line shown on the home page and in lists. */
  tagline: L;
  /** What it is and what I did, two or three sentences. */
  text: L;
  kind: L;
  status: L;
  stack: string[];
  links: { label: L; url: string }[];
  /** `page` of an article in src/content/articles about this project. */
  article?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: 'productops-mcp',
    name: { en: 'ProductOps MCP', ru: 'ProductOps MCP' },
    tagline: {
      en: 'Open-source prioritization and Jira sprint-health tools for product managers, inside Claude, Cursor and other AI assistants.',
      ru: 'Открытые инструменты приоритизации и аудита спринтов в Jira для продакт-менеджеров — прямо в Claude, Cursor и других AI-ассистентах.',
    },
    text: {
      en: 'Two local MCP servers. One ranks a backlog with RICE and WSJF, compares the methods and fits the result into team capacity with what-if scenarios, fully offline. The other audits Jira sprint health read-only: cycle time, blockers, scope creep, carry-over and a health score. Calculations are done by code; the model only explains them. Published on npm and in the official MCP Registry, with a Claude Code plugin and agent skills.',
      ru: 'Два локальных MCP-сервера. Первый ранжирует бэклог по RICE и WSJF, сравнивает методы и раскладывает результат на ёмкость команды со сценариями «что если» — полностью офлайн. Второй в режиме только чтения проверяет здоровье спринта в Jira: cycle time, блокеры, разрастание скоупа, переносы и итоговую оценку. Расчёты делает код, модель только объясняет результат. Опубликован в npm и в официальном MCP Registry, есть плагин для Claude Code и агентские навыки.',
    },
    kind: { en: 'Open-source developer tool', ru: 'Open-source инструмент' },
    status: { en: 'Released, v0.2', ru: 'Выпущен, v0.2' },
    stack: ['TypeScript', 'Model Context Protocol', 'npm', 'Apache-2.0'],
    links: [
      { label: { en: 'GitHub', ru: 'GitHub' }, url: 'https://github.com/EugeneNeverov/productops-mcp' },
      { label: { en: 'npm', ru: 'npm' }, url: 'https://www.npmjs.com/package/@productops-mcp/prioritization' },
      { label: { en: 'MCP Registry', ru: 'MCP Registry' }, url: 'https://registry.modelcontextprotocol.io/v0/servers?search=productops' },
    ],
    featured: true,
  },
  {
    id: 'lite-telemetry',
    name: { en: 'lite-telemetry', ru: 'lite-telemetry' },
    tagline: {
      en: 'Open-source Live-Ops analytics for games: D1/D3/D7 retention, funnels and economy health, with no analytics stack to set up.',
      ru: 'Открытая Live-Ops-аналитика для игр: ретеншен D1/D3/D7, воронки и экономика — без настройки аналитического стека.',
    },
    text: {
      en: 'A zero-dependency Python tool that turns raw game events into retention, funnel and economy reports. It includes a built-in HTTP ingestion server, a batch adapter for web and mobile clients, starter clients for Unity and Unreal, and an event contract that also covers Godot. Made for prototypes, game jams, playtests and soft launches.',
      ru: 'Инструмент на Python без зависимостей: превращает сырые игровые события в отчёты по ретеншену, воронкам и экономике. Есть встроенный HTTP-сервер для приёма событий, адаптер пачек из веба и мобильных, стартовые клиенты для Unity и Unreal и контракт событий, который описывает и Godot. Для прототипов, геймджемов, плейтестов и софт-лончей.',
    },
    kind: { en: 'Open-source game dev tool', ru: 'Open-source инструмент для геймдева' },
    status: { en: 'Released, v0.2', ru: 'Выпущен, v0.2' },
    stack: ['Python', 'Unity', 'Unreal Engine', 'Godot', 'MIT'],
    links: [{ label: { en: 'GitHub', ru: 'GitHub' }, url: 'https://github.com/EugeneNeverov/lite-telemetry' }],
    article: 'lite-telemetry-game-analytics',
  },
  {
    id: 'encounter-combiner',
    name: { en: 'encounter-combiner', ru: 'encounter-combiner' },
    tagline: {
      en: 'A procedural generator that combines game mechanics into encounters within a complexity budget, avoiding conflicts and rewarding synergies.',
      ru: 'Процедурный генератор, который сочетает игровые механики в энкаунтеры в рамках бюджета сложности, отсекая конфликты и поощряя синергии.',
    },
    text: {
      en: 'Designers describe mechanics once, with a category, complexity cost, tags, conflicts and synergies. The tool proposes reproducible combinations by seed, has presets for short web and mobile sessions, and exports payloads for Unity, Unreal and Godot. Comes with classic, roguelike and hypercasual packs.',
      ru: 'Дизайнер один раз описывает механики: категорию, стоимость по сложности, теги, конфликты и синергии. Инструмент предлагает воспроизводимые по сиду сочетания, умеет пресеты для коротких веб- и мобильных сессий и выгружает данные для Unity, Unreal и Godot. В комплекте наборы: классика, рогалик и гиперказуал.',
    },
    kind: { en: 'Open-source game design tool', ru: 'Open-source инструмент геймдизайнера' },
    status: { en: 'Released, v0.2', ru: 'Выпущен, v0.2' },
    stack: ['Python', 'Unity', 'Unreal Engine', 'Godot', 'MIT'],
    links: [{ label: { en: 'GitHub', ru: 'GitHub' }, url: 'https://github.com/EugeneNeverov/encounter-combiner' }],
    article: 'encounter-combiner-procedural-generator',
  },
  {
    id: 'quiet-district',
    name: { en: 'Quiet District', ru: 'Тихий округ' },
    tagline: {
      en: 'A shared online world where people remember loved ones and pets: place a memorial, light a candle, leave a gift.',
      ru: 'Общий онлайн-мир, где вспоминают близких и питомцев: можно поставить памятный знак, зажечь свечу, оставить подарок.',
    },
    text: {
      en: 'Visitors walk through a quiet isometric suburb and place a memorial for a person or a pet, by a pond, under a tree or in a garden. Everyone shares one live world: other visitors and their candles are visible in real time, and each memorial can get one candle a day. I built it end to end, from product and monetization (cosmetic items only, no AI avatars of the deceased) to a serverless backend on Cloudflare and Telegram sign-in.',
      ru: 'Посетители гуляют по тихому изометрическому пригороду и ставят памятный знак человеку или питомцу — у пруда, под деревом или в саду. Мир один на всех и живой: других посетителей и их свечи видно в реальном времени, на каждую могилку можно зажечь одну свечу в день. Сделал проект целиком: от продукта и монетизации (только косметические предметы, без AI-аватаров умерших) до серверной части на Cloudflare и входа через Telegram.',
    },
    kind: { en: 'Consumer web product', ru: 'Потребительский веб-продукт' },
    status: { en: 'Live, preparing launch', ru: 'Работает, готовится запуск' },
    stack: ['Cloudflare Workers', 'Telegram Login', 'Paddle'],
    links: [{ label: { en: 'Open', ru: 'Открыть' }, url: 'https://tihiy-okrug.tihiy-okrug.workers.dev/' }],
    featured: true,
  },
  {
    id: 'dual-lens',
    name: { en: 'Dual Lens', ru: 'Двойная оптика' },
    tagline: {
      en: 'A product-leadership framework: check every decision through the builder lens and the buyer lens.',
      ru: 'Фреймворк продуктового лидерства: каждое решение проверяется глазами того, кто строит, и того, кто покупает.',
    },
    text: {
      en: 'My own framework for product leaders, built around a Builder × Buyer model and deliberately different from the classic product triad. It comes as an 11-page playbook, an interactive scorecard and a LinkedIn carousel with one visual identity. The two overlapping circles on this site come from it.',
      ru: 'Собственный фреймворк для продуктовых лидеров на модели «Строим × Покупают», намеренно отличающийся от классической продуктовой триады. Включает плейбук на 11 страниц, интерактивный скоркард и карусель для LinkedIn в едином стиле. Две пересекающиеся линзы на этом сайте — оттуда.',
    },
    kind: { en: 'Framework and playbook', ru: 'Фреймворк и плейбук' },
    status: { en: 'Ready', ru: 'Готов' },
    stack: ['Playbook', 'Interactive scorecard'],
    links: [],
    article: 'dual-lens-framework',
    featured: true,
  },
  {
    id: 'opera-gx-mcp-bridge',
    name: { en: 'Opera GX MCP Bridge', ru: 'Opera GX MCP Bridge' },
    tagline: {
      en: 'A browser extension that lets AI assistants work with Opera GX tabs through the Model Context Protocol.',
      ru: 'Расширение, которое даёт AI-ассистентам работать с вкладками Opera GX через Model Context Protocol.',
    },
    text: {
      en: 'An Opera GX extension with 16 MCP tools: an AI assistant can open, switch, close and organise tabs and windows, and search or clean browsing history. Built around a WebSocket relay between the browser and the MCP client, and published in the Opera Add-ons store.',
      ru: 'Расширение для Opera GX с 16 MCP-инструментами: AI-ассистент может открывать, переключать, закрывать и упорядочивать вкладки и окна, искать и чистить историю. Работает через WebSocket-релей между браузером и MCP-клиентом, опубликовано в каталоге Opera Add-ons.',
    },
    kind: { en: 'Browser extension', ru: 'Расширение для браузера' },
    status: { en: 'Published', ru: 'Опубликовано' },
    stack: ['JavaScript', 'WebSocket', 'Model Context Protocol'],
    links: [],
  },
  {
    id: 'agent-factory',
    name: { en: 'Claude Code Agent Factory', ru: 'Claude Code Agent Factory' },
    tagline: {
      en: 'A suite of 20 plugins for Claude Code, installable from one marketplace.',
      ru: 'Набор из 20 плагинов для Claude Code, устанавливается из одного маркетплейса.',
    },
    text: {
      en: 'Twenty Claude Code plugins with 46 agents and 14 orchestration commands, packaged as one marketplace. Built on the structure of the open-source wshobson/agents repository, with my own plugin for product management.',
      ru: 'Двадцать плагинов для Claude Code с 46 агентами и 14 командами-оркестраторами в одном маркетплейсе. Собран на основе структуры открытого репозитория wshobson/agents, с моим собственным плагином для продакт-менеджмента.',
    },
    kind: { en: 'Developer tooling', ru: 'Инструменты для разработки' },
    status: { en: 'Built', ru: 'Готов' },
    stack: ['Claude Code', 'Plugins'],
    links: [],
    article: 'claude-code-agent-factory',
  },
  {
    id: 'n8n-automations',
    name: { en: 'AI automations on n8n', ru: 'AI-автоматизации на n8n' },
    tagline: {
      en: 'Three production workflows: a daily AI brief, research intake and document analysis.',
      ru: 'Три рабочих сценария: ежедневный AI-бриф, сбор исследований и анализ документов.',
    },
    text: {
      en: 'A Daily AI Brief, a research intake built on Perplexity and a document-analysis pipeline. They connect Notion, Telegram and Google Drive with a local language model on Ollama; confidential documents are routed to the local model so they stay on my own machine.',
      ru: 'Ежедневный AI-бриф, сбор исследований через Perplexity и конвейер анализа документов. Связывают Notion, Telegram и Google Drive с локальной языковой моделью на Ollama; конфиденциальные документы направляются в локальную модель и не покидают мой компьютер.',
    },
    kind: { en: 'Workflow automation', ru: 'Автоматизация процессов' },
    status: { en: 'Production-ready', ru: 'Готовы к работе' },
    stack: ['n8n', 'Ollama', 'Notion', 'Telegram', 'Google Drive'],
    links: [],
    article: 'n8n-ai-automations',
  },
];
