// src/data/research.ts
// Authoritative source of truth for research programmes and projects
// Content drawn strictly from the YARA Research Founding Blueprint

export const RESEARCH_PROGRAMMES = [
  {
    id: 'P01',
    slug: 'intelligence-reasoning',
    title: 'Intelligence & Reasoning',
    shortTitle: 'Intelligence & Reasoning',
    description:
      'Investigating the nature, architectures and mechanisms of machine intelligence, from reasoning and inference to model architecture and knowledge representation.',
    researchAreas: [
      'LLM reasoning and inference-time scaling',
      'Small language models',
      'Multimodal intelligence',
      'Model architecture and adaptation',
      'Synthetic data and knowledge representation',
    ],
    questions: [
      'How do language models perform multi-step reasoning?',
      'What scaling laws apply at inference time?',
      'Can smaller models reason more reliably through specialisation?',
    ],
    accent: 'blue' as const,
    status: 'active' as const,
    icon: 'brain',
  },
  {
    id: 'P02',
    slug: 'agentic-agentless-systems',
    title: 'Agentic & Agentless Systems',
    shortTitle: 'Agentic & Agentless',
    description:
      'Investigating autonomous and non-autonomous approaches to intelligent task execution, comparing agent architectures, agentless alternatives, and hybrid strategies.',
    researchAreas: [
      'Agent architectures',
      'Agentless intelligence',
      'Multi-agent coordination',
      'Planning and orchestration',
      'Tool use and execution systems',
    ],
    questions: [
      'When do deterministic workflows outperform autonomous agents?',
      'What are the reliability trade-offs between agentic and agentless systems?',
      'Can hybrid architectures achieve both reliability and flexibility?',
    ],
    accent: 'cyan' as const,
    status: 'active' as const,
    icon: 'network',
  },
  {
    id: 'P03',
    slug: 'ai-engineering-software-systems',
    title: 'AI Engineering & Software Systems',
    shortTitle: 'AI Engineering',
    description:
      'Researching how AI transforms software engineering and development infrastructure, from coding agents to AI-native software development lifecycles.',
    researchAreas: [
      'Coding agent architectures',
      'AI-native SDLC',
      'Specification-driven development',
      'Automated testing and verification',
      'AI-assisted software architecture',
    ],
    questions: [
      'How can AI agents reliably write, test and review production code?',
      'What does an AI-native software development lifecycle look like?',
      'Can specification-driven development improve AI coding accuracy?',
    ],
    accent: 'violet' as const,
    status: 'active' as const,
    icon: 'code',
  },
  {
    id: 'P04',
    slug: 'local-ai-efficient-intelligence',
    title: 'Local AI & Efficient Intelligence',
    shortTitle: 'Local AI',
    description:
      'Making AI more efficient, accessible and independent of centralised infrastructure, through local inference, model optimisation and resource-aware computing.',
    researchAreas: [
      'Local model inference',
      'Quantisation and optimisation',
      'SLMs and specialised models',
      'Model routing',
      'Edge AI and resource-aware computing',
    ],
    questions: [
      'What performance is achievable from quantised models on consumer hardware?',
      'How should local AI systems route between models based on task requirements?',
      'Can edge-deployed models match cloud performance on specialised tasks?',
    ],
    accent: 'blue' as const,
    status: 'active' as const,
    icon: 'cpu',
  },
  {
    id: 'P05',
    slug: 'knowledge-context-memory',
    title: 'Knowledge, Context & Memory',
    shortTitle: 'Knowledge & Memory',
    description:
      'Understanding how intelligent systems acquire, retain, retrieve and use information, from context engineering to persistent knowledge architectures.',
    researchAreas: [
      'Context engineering',
      'Long-term memory architectures',
      'Knowledge graphs',
      'Retrieval-augmented generation',
      'Persistent knowledge systems',
    ],
    questions: [
      'How should intelligent systems manage context across long interactions?',
      'What persistent memory architectures improve reasoning over time?',
      'Can knowledge graphs improve factual grounding in LLM outputs?',
    ],
    accent: 'cyan' as const,
    status: 'active' as const,
    icon: 'database',
  },
  {
    id: 'P06',
    slug: 'ai-safety-evaluation-governance',
    title: 'AI Safety, Evaluation & Governance',
    shortTitle: 'Safety & Evaluation',
    description:
      'Ensuring intelligent systems are reliable, secure, measurable and accountable, through rigorous evaluation, guardrails and responsible AI practices.',
    researchAreas: [
      'AI evaluations and benchmarks',
      'Agent security',
      'Guardrails and policy enforcement',
      'Interpretability and observability',
      'Responsible AI and governance',
    ],
    questions: [
      'How should autonomous agents be evaluated for safety and reliability?',
      'What security vulnerabilities exist in tool-using agent systems?',
      'How can AI systems be made more interpretable without sacrificing performance?',
    ],
    accent: 'violet' as const,
    status: 'active' as const,
    icon: 'shield',
  },
  {
    id: 'P07',
    slug: 'agent-native-systems-programming',
    title: 'Agent-Native Systems Programming',
    shortTitle: 'Agent-Native Systems',
    description:
      'Investigating language-level foundations for intelligent systems - combining systems programming, functional abstractions, agent-oriented models, and formal verification to inform the design of YAL.',
    researchAreas: [
      'Cognitive type systems',
      'Agent ownership and memory models',
      'Typed effect systems for tool execution',
      'Agent concurrency and isolated coordination',
      'Formal verification and action contracts',
      'Capability-based security',
      'Probabilistic computation semantics',
    ],
    questions: [
      'How should a type system represent LLM inputs, outputs, and uncertain decisions?',
      'Who owns an agent\'s state, memory, and execution context across concurrent lifetimes?',
      'How can tool calls and externally visible actions be statically tracked via typed effects?',
      'What properties of autonomous agent execution can be formally proved before runtime?',
      'How can capability-based identity prevent agents from accessing unauthorized resources?',
      'How do probabilistic outputs, retries, and nondeterminism compose with deterministic typed programs?',
    ],
    accent: 'blue' as const,
    status: 'active' as const,
    icon: 'terminal',
  },
] as const;

export interface ProgrammeDetail {
  initiativeName: string;
  positioning: {
    label: string;
    summary: string;
    nativeAbstractions: string[];
  };
  flagshipDeliverable: {
    type: string;
    title: string;
    description: string;
    note: string;
  };
  generations: {
    generation: string;
    title: string;
    subtitle: string;
    points: string[];
    badge?: string;
  }[];
  paradigmTable: {
    paradigm: string;
    examples: string;
    role: string;
  }[];
  languageComparison: {
    language: string;
    identity: string;
    lesson: string;
    maturity?: string;
  }[];
  designPrinciples?: {
    layers: { name: string; role: string }[];
    guaranteeBoundaries: string[];
    noveltyTiers: { tier: string; meaning: string }[];
  };
  verificationStages?: {
    stage: string;
    title: string;
    goal: string;
  }[];
  benchmarkOverview?: {
    name: string;
    summary: string;
    baselines: string[];
    dimensions: string[];
  };
  workstreams: {
    name: string;
    question: string;
  }[];
  references: {
    year: string;
    category: string;
    title: string;
    authors: string;
    relevance: string;
    url: string;
  }[];
  readingRecommendation: string;
}

export const PROGRAMME_DETAILS: Record<string, ProgrammeDetail> = {
  P07: {
    initiativeName: 'YARA Agent Programming Language Research Programme',
    positioning: {
      label: 'Proposed YAL Research Identity',
      summary:
        'A programming language paradigm combining systems programming, functional programming, agent-oriented programming, and formal verification - moving beyond simply framing YAL as another agent-oriented language.',
      nativeAbstractions: [
        'Intelligent computation',
        'Deterministic computation',
        'Agent autonomy',
        'Distributed coordination',
        'Typed cognition',
        'Capability-based security',
        'Verified actions',
      ],
    },
    flagshipDeliverable: {
      type: 'Founding Research Paper',
      title: 'Towards Agent-Native Systems Programming: Design Principles for YAL',
      description:
        'The first deliverable is a research and language-design paper rather than a compiler. It compares Rust, Blood, Rattle, Turn, ETAS, JADEL, and traditional agent-oriented programming languages to identify open gaps and establish YAL\'s original contributions.',
      note: 'Prior art such as Turn and ETAS must be examined closely - including their type systems, semantics, and limitations - to ensure genuine novelty rather than reinventing existing contributions.',
    },
    generations: [
      {
        generation: 'Generation 1',
        title: 'Traditional AOP',
        subtitle: 'Autonomous software agents',
        points: [
          'Beliefs, desires, and intentions (BDI)',
          'Plans and goals',
          'Agent communication protocols',
          'Coordination and negotiation',
          'Multi-agent systems',
        ],
      },
      {
        generation: 'Generation 2',
        title: 'LLM-Era Agent Programming',
        subtitle: 'Intelligent, model-backed agents',
        points: [
          'LLM reasoning and inference',
          'Tool calling and external APIs',
          'Context management',
          'Memory and retrieval',
          'Human intervention and probabilistic decisions',
        ],
      },
      {
        generation: 'Generation 3',
        title: 'Verified & Governed Agent Systems',
        subtitle: 'Proposed YARA research direction',
        badge: 'Research Direction',
        points: [
          'Typed cognition and formal action contracts',
          'Capability-based security',
          'Durable execution and verifiable orchestration',
          'Runtime governance',
          'Evaluation-aware execution',
        ],
      },
    ],
    paradigmTable: [
      { paradigm: 'Object-oriented', examples: 'Java, C++, C#', role: 'Objects, inheritance, encapsulation' },
      { paradigm: 'Functional', examples: 'Haskell, F#, Elixir', role: 'Functions, immutability, composition' },
      { paradigm: 'Procedural', examples: 'C, Go', role: 'Explicit instructions and control flow' },
      { paradigm: 'Data-oriented', examples: 'Zig, C', role: 'Data layout and efficient execution' },
      { paradigm: 'Actor-oriented', examples: 'Erlang, Elixir', role: 'Isolated processes and message passing' },
      { paradigm: 'Logic-oriented', examples: 'Prolog', role: 'Rules, facts, and inference' },
      { paradigm: 'Capability-oriented', examples: 'Object-capability systems', role: 'Authority and security' },
      { paradigm: 'Systems-oriented', examples: 'Rust, Zig, Blood, Rattle', role: 'Memory, resource control, native execution' },
      { paradigm: 'Agent-oriented', examples: 'JADEL, Jadescript, Turn, ETAS', role: 'Autonomous agents and intelligent workflows' },
    ],
    languageComparison: [
      { language: 'Rust', identity: 'Safe systems programming', lesson: 'Ownership, borrowing, and strong type safety', maturity: 'Production' },
      { language: 'Zig', identity: 'Explicit systems programming', lesson: 'Explicit control and memory management', maturity: 'Established' },
      { language: 'Nim', identity: 'Expressive compiled programming', lesson: 'Metaprogramming and expressiveness', maturity: 'Established' },
      { language: 'Blood', identity: 'Effects-oriented systems programming', lesson: 'Typed effects, service injection, and incremental checks', maturity: 'Early research' },
      { language: 'Rattle', identity: 'Formally verified systems programming', lesson: 'Formal contracts, proofs, and verified compilation', maturity: 'Early research' },
      { language: 'Turn', identity: 'Agentic computation (actor-based)', lesson: 'Cognitive type safety, confidence operator, and isolated context mailboxes', maturity: 'Research' },
      { language: 'ETAS', identity: 'Effect-typed agent programming', lesson: 'Separating deterministic code, nondeterminism, policies, and action traces', maturity: 'Research' },
      { language: 'Koka', identity: 'Effect-oriented functional language', lesson: 'Explicit effect rows and handlers for testable side effects', maturity: 'Established' },
      { language: 'Agent Script', identity: 'Platform-compiled agent authoring', lesson: 'Existing Salesforce text-based baseline combining instructions and deterministic logic', maturity: 'Platform' },
      { language: 'Temporal', identity: 'Durable workflow execution', lesson: 'Checkpointing, replay, and explicit compensation semantics', maturity: 'Production' },
      { language: 'YAL', identity: 'Agent-native systems programming', lesson: 'Unification of systems safety, typed cognition, effects, and verification', maturity: 'Design research' },
    ],
    designPrinciples: {
      layers: [
        {
          name: 'Core + Agent Language Layers',
          role: 'Separating general-purpose deterministic computation from first-class agent, cognition, tool, memory, and policy constructs.',
        },
        {
          name: 'Three-Layer Representation',
          role: 'Conceptual separation between Core HIR (ordinary semantics), backend-neutral Agent IR (identity, context, delegation), and Effect/Policy IR (capabilities, constraints, traces).',
        },
        {
          name: 'Dual-Target Portability',
          role: 'Platform-native compilation with explicit unsupported-feature diagnostics alongside an independent portable runtime - no silent semantic degradation.',
        },
        {
          name: 'Hybrid Ownership Separation',
          role: 'Distinguishing lexical values and runtime-owned resources from agent-local state, durable memory, and external enterprise records.',
        },
      ],
      guaranteeBoundaries: [
        'Statically proven properties, runtime-checked contracts, backend-enforced policies, and unprovable assumptions are reported separately.',
        'Schema validity establishes shape and validation state - it does not prove semantic truth or reasoning quality.',
        'Capability declarations express requirements - runtime and host authorization remain authoritative.',
        'Compensation is a new authorized, potentially fallible external action, not an automatic rollback.',
      ],
      noveltyTiers: [
        { tier: 'Adopt', meaning: 'Reuse established programming-language concepts with proper attribution.' },
        { tier: 'Adapt', meaning: 'Modify established ideas to fit agentic and probabilistic execution.' },
        { tier: 'Combine', meaning: 'Compose complementary paradigms into a coherent programming model.' },
        { tier: 'Novel', meaning: 'Propose new constructs or semantics only when backed by prior-art review.' },
      ],
    },
    verificationStages: [
      { stage: 'Stage A', title: 'Core Calculus', goal: 'Small typed calculus with records, sums, effects, and explicit external operations.' },
      { stage: 'Stage B', title: 'Type Safety', goal: 'Progress and preservation for the core language with stated assumptions.' },
      { stage: 'Stage C', title: 'Effect Soundness', goal: 'Observable operations of well-typed programs stay within declared effect bounds.' },
      { stage: 'Stage D', title: 'Capability Safety', goal: 'Programs may request only capabilities available to their execution context.' },
      { stage: 'Stage E', title: 'Agent Trace Properties', goal: 'Formal trace semantics distinguishing requested, authorized, denied, executed, and committed actions.' },
      { stage: 'Stage F', title: 'Backend Refinement', goal: 'Show supported lowerings preserve source semantics or surface residual runtime obligations.' },
    ],
    benchmarkOverview: {
      name: 'YAEB - Agent Engineering Benchmark (Concept)',
      summary:
        'A planned comparative evaluation methodology to test whether language-level abstractions measurably improve safety, reliability, and maintainability over existing approaches under equivalent requirements.',
      baselines: [
        'Declarative agent builders',
        'Salesforce Agent Script',
        'Agent Script + deterministic platform code',
        'General-purpose agent frameworks',
        'YAL design prototypes',
      ],
      dimensions: [
        'Static defects caught before execution',
        'Unauthorized actions blocked at runtime',
        'Scenario testability & reproducibility',
        'Recovery after interruption',
        'Structured trace & provenance completeness',
        'Model / backend portability & maintenance effort',
      ],
    },
    workstreams: [
      { name: 'Cognitive type systems', question: 'How do we type LLM inputs, outputs, and uncertain decisions?' },
      { name: 'Agent ownership', question: 'Who owns an agent\'s state, memory, and execution context?' },
      { name: 'Effect systems', question: 'How do we statically track tool calls and external actions?' },
      { name: 'Agent concurrency', question: 'How do we safely coordinate thousands of autonomous agents?' },
      { name: 'Formal verification', question: 'What properties can we actually prove about agent execution?' },
      { name: 'Capability security', question: 'How do we prevent agents from accessing unauthorized resources?' },
      { name: 'Probabilistic computation semantics', question: 'How do model-generated results, uncertainty, retries, and nondeterminism interact with ordinary typed programs?' },
    ],
    references: [
      {
        year: '1990',
        category: 'Foundational',
        title: 'Agent-Oriented Programming',
        authors: 'Yoav Shoham',
        relevance: 'Introduces programming autonomous agents using mental-state abstractions (beliefs, capabilities, commitments) beyond conventional objects.',
        url: 'https://doi.org/10.1016/0004-3702(90)90055-5',
      },
      {
        year: '2015',
        category: 'Survey',
        title: 'A Feature Model of Actor, Agent, Functional, Object, and Procedural Programming Languages',
        authors: 'Comparative paradigm literature',
        relevance: 'Structured comparison of programming paradigms and overlapping language features.',
        url: 'https://pure.ul.ie/en/publications/a-feature-model-of-actor-agent-functional-object-and-procedural-p/',
      },
      {
        year: '2017',
        category: 'Survey',
        title: 'A Survey of Agent-Oriented Programming from Software Engineering Perspective',
        authors: 'Xinjun Mao, Qiuzhen Wang, Sen Yang',
        relevance: 'Examines why AOP languages historically struggled for mainstream adoption - syntax alone is insufficient without engineering advantages.',
        url: 'https://journals.sagepub.com/doi/10.3233/WEB-170357',
      },
      {
        year: '2017',
        category: 'Language',
        title: 'Agent-Oriented Model-Driven Development for JADE with the JADEL Programming Language',
        authors: 'Federico Bergenti et al.',
        relevance: 'Native abstractions for agents, behaviours, communication ontologies, and interaction protocols.',
        url: 'https://www.sciencedirect.com/science/article/pii/S1477842416301075',
      },
      {
        year: '2020',
        category: 'Cognitive AOP',
        title: 'Agent Programming in the Cognitive Era',
        authors: 'Autonomous Agents and Multi-Agent Systems',
        relevance: 'Bridges beliefs, goals, plans, intentions, and norms with modern cognitive agent engineering.',
        url: 'https://link.springer.com/article/10.1007/s10458-020-09453-y',
      },
      {
        year: '2025',
        category: 'Verification',
        title: 'Correctness of Agent Interaction Protocols',
        authors: 'Frontiers in Computer Science',
        relevance: 'Examines formal correctness in agent interaction protocols for reliable multi-agent systems.',
        url: 'https://www.frontiersin.org/journals/computer-science/articles/10.3389/fcomp.2025.1659785/full',
      },
      {
        year: '2026',
        category: 'LLM-Era Language',
        title: 'Turn: A Language for Agentic Computation',
        authors: 'Muyukani Kizito (arXiv:2603.08755)',
        relevance: 'Compiled actor-based language with cognitive type safety, confidence operator, isolated context mailboxes, persistent memory, and capability identity.',
        url: 'https://arxiv.org/abs/2603.08755',
      },
      {
        year: '2026',
        category: 'LLM-Era Language',
        title: 'ETAS: An Effect-Typed Language for Agent Systems',
        authors: 'Huiri Tan, Yikun Wang, Puyang Zhang, Shangyu Li, Jiasi Shen (arXiv:2607.17780)',
        relevance: 'Effect-typed abstractions separating deterministic code, agentic nondeterminism, policies, approvals, typed memory, and verifiable action traces.',
        url: 'https://arxiv.org/abs/2607.17780',
      },
      {
        year: 'Ref',
        category: 'Systems Language',
        title: 'Rust - Safe Systems Programming',
        authors: 'Rust Project',
        relevance: 'Multi-paradigm systems baseline combining ownership, trait polymorphism, data-oriented layout, and concurrency safety.',
        url: 'https://www.rust-lang.org/',
      },
      {
        year: 'Ref',
        category: 'Systems Language',
        title: 'Blood - Effects-Oriented Systems Programming (Early Research)',
        authors: 'Blood Language Project',
        relevance: 'Explores typed effects, service injection for testability, structured concurrency, and model checking.',
        url: 'https://github.com/anomalyco/blood',
      },
      {
        year: 'Ref',
        category: 'Systems Language',
        title: 'Rattle - Formally Verified Systems Programming (Early Research)',
        authors: 'Anthropic Research',
        relevance: 'Combines ownership and borrowing with dependent types, formal contracts, proofs, and verified compilation.',
        url: 'https://github.com/anthropics/rattle/',
      },
      {
        year: 'Ref',
        category: 'Platform Baseline',
        title: 'Salesforce Agent Script - Compiled Agent Authoring',
        authors: 'Salesforce Developer Documentation & Open Repository',
        relevance: 'Public text-based agent authoring baseline combining deterministic instructions and LLM reasoning on the Salesforce runtime.',
        url: 'https://github.com/salesforce/agentscript',
      },
    ],
    readingRecommendation:
      'Priority starting point before finalising YAL\'s architecture: review Turn (arXiv:2603.08755) and ETAS (arXiv:2607.17780) side by side - actor isolation and cognitive types versus effect tracking and action-trace verification.',
  },
};

export const RESEARCH_PROJECTS = [
  {
    id: 'YR-001',
    slug: 'beyond-agentic-ai',
    title: 'Beyond Agentic AI',
    subtitle: 'Investigating Agentless and Hybrid Intelligence Architectures',
    programme: 'P02',
    programmeSlug: 'agentic-agentless-systems',
    status: 'active' as const,
    description:
      'Exploring the boundaries between deterministic, agent-based and hybrid approaches to intelligent problem solving. Can we achieve reliable and efficient task execution through deterministic workflows, structured reasoning and selective autonomy?',
    problemStatement:
      'Current autonomous agent architectures often sacrifice reliability for flexibility. This research investigates whether deterministic, agentless or hybrid approaches can achieve comparable or superior results on specific classes of tasks.',
    researchQuestions: [
      'Which tasks actually benefit from autonomous agents?',
      'Where do deterministic systems perform better?',
      'What are the trade-offs in latency, cost and reliability?',
      'Can hybrid architectures improve performance?',
      'How should agentless systems be evaluated?',
    ],
    expectedOutputs: [
      'Research paper or technical report',
      'Open-source benchmark',
      'Reference implementation',
      'Experimental dataset',
    ],
    startedDate: '2026-11',
  },
  {
    id: 'YR-002',
    slug: 'lightweight-ai-runtime',
    title: 'Lightweight AI Runtime',
    subtitle: 'Researching Modular Execution Architectures for Intelligent Systems',
    programme: 'P02',
    programmeSlug: 'agentic-agentless-systems',
    status: 'active' as const,
    description:
      'Investigating the architecture and engineering principles behind lightweight, modular intelligent runtimes. Can we develop a modular AI runtime that provides essential orchestration without depending on heavyweight agent frameworks?',
    problemStatement:
      'Existing AI agent frameworks carry significant runtime complexity, hidden dependencies and unpredictable execution behaviour. This research investigates minimal, modular runtime alternatives.',
    researchQuestions: [
      'Can we develop a modular AI runtime with essential orchestration capabilities?',
      'What are the core primitives required for a lightweight agent runtime?',
      'How should execution state, tool invocation and context management be architected?',
      'What observability and failure recovery mechanisms are needed?',
    ],
    expectedOutputs: [
      'Technical architecture paper',
      'Open-source runtime prototype',
      'Comparative benchmark',
      'Design principles',
    ],
    startedDate: '2026-11',
  },
  {
    id: 'YR-003',
    slug: 'efficient-local-intelligence',
    title: 'Efficient Local Intelligence',
    subtitle: 'Exploring Small Models, Local Inference and Context Efficiency',
    programme: 'P04',
    programmeSlug: 'local-ai-efficient-intelligence',
    status: 'proposed' as const,
    description:
      'Investigating how small language models, local inference, retrieval and intelligent context selection can be combined to deliver efficient AI systems on resource-constrained hardware.',
    problemStatement:
      'Large cloud-dependent AI models create cost, privacy and latency barriers for many use cases. This research investigates whether smaller, locally-deployed models can achieve practical intelligence with appropriate engineering.',
    researchQuestions: [
      'What performance is achievable from quantised small models on consumer hardware?',
      'How can retrieval and context engineering compensate for reduced model capacity?',
      'What hybrid local/cloud routing strategies optimise cost and performance?',
    ],
    expectedOutputs: [
      'Benchmark comparing local vs cloud inference on representative tasks',
      'Context efficiency evaluation methodology',
      'Open-source local inference toolkit',
    ],
    startedDate: null,
  },
  {
    id: 'YR-004',
    slug: 'agent-native-systems-yal',
    title: 'YAL: Agent-Native Systems Language',
    subtitle: 'Designing Type, Effect, Ownership, and Verification Primitives for Agentic Software',
    programme: 'P07',
    programmeSlug: 'agent-native-systems-programming',
    status: 'active' as const,
    description:
      'Investigating the language-design foundations for YAL - an agent-native systems programming language combining systems safety, functional abstractions, agent-oriented models, and formal verification. The first milestone is a rigorous comparative design paper rather than a compiler.',
    problemStatement:
      'Existing enterprise platforms already offer text-based agent authoring (such as Salesforce Agent Script) alongside imperative code and declarative flows, while traditional Agent-Oriented Programming (AOP) languages historically struggled for mainstream adoption because syntax alone lacked sufficient engineering guarantees. This project investigates whether unifying general-purpose systems programming with cognitive types, hybrid ownership, typed effects, capability security, portable intermediate representations, and staged formal verification measurably improves reliability and maintainability over existing baselines.',
    researchQuestions: [
      'How should a type system represent LLM inputs, outputs, confidence, and uncertain decisions?',
      'Who owns an agent\'s state, memory, and execution context across concurrent lifetimes?',
      'How can tool calls and externally visible actions be statically tracked via typed effects?',
      'What properties of autonomous agent execution can be formally proved before runtime?',
      'How can capability-based identity prevent unauthorized resource access by autonomous agents?',
      'How do probabilistic outputs, retries, and nondeterminism compose with ordinary typed programs?',
    ],
    expectedOutputs: [
      'Foundational design paper: Towards Agent-Native Systems Programming: Design Principles for YAL',
      'Comparative taxonomy & Adopt/Adapt/Combine/Novel prior-art matrix covering Rust, Zig, Nim, Blood, Rattle, Koka, Temporal, JADEL, Agent Script, Turn, and ETAS',
      'Conceptual three-layer IR & hybrid ownership model separating lexical resources from durable memory',
      'Staged formal verification roadmap (Core calculus through backend refinement) and YAEB evaluation methodology',
    ],
    startedDate: '2027-01',
  },
] as const;

export const PUBLICATIONS = [
  {
    id: 'YR-WP-2026-001',
    slug: 'beyond-agentic-ai-architectures',
    title: 'Beyond Agentic AI: Exploring Deterministic, Agent-Based, and Hybrid Intelligence Architectures',
    subtitle: 'A Comparative Research Agenda on Reliability, Latency, and Cost Trade-offs',
    type: 'Working Paper',
    status: 'active' as const,
    programme: 'P02',
    programmeSlug: 'agentic-agentless-systems',
    date: 'November 2026',
    authors: [
      { name: 'Aditya Padwal', role: 'Lead Investigator', affiliation: 'YARA Research' }
    ],
    abstract:
      'As large language models are increasingly integrated into automated systems, contemporary architectures default almost universally to autonomous agent loops. However, iterative agent execution introduces unpredictable latency, compounding failure modes, and high token overhead. This working paper formulates a structured research agenda investigating when deterministic state machines, specialized tool callers, and hybrid architectures outperform unbounded agentic loops on representative enterprise tasks. We outline the theoretical trade-offs, evaluation metrics, and initial experimental methodology for the YR-001 research project.',
    doi: null,
    arxiv: null,
    zenodo: null,
    pdfUrl: null,
    github: 'https://github.com/yararesearch-ai',
    keywords: ['Agentic AI', 'Agentless Systems', 'Reliability Benchmarking', 'LLM Architectures', 'Deterministic Workflows'],
    citationBibtex: `@techreport{padwal2026beyondagentic,
  title={Beyond Agentic AI: Exploring Deterministic, Agent-Based, and Hybrid Intelligence Architectures},
  author={Padwal, Aditya},
  institution={YARA Research},
  year={2026},
  number={YR-WP-2026-001},
  url={https://yararesearch.com/publications/beyond-agentic-ai-architectures}
}`,
  },
  {
    id: 'YR-WP-2027-001',
    slug: 'towards-agent-native-systems-programming-yal',
    title: 'Towards Agent-Native Systems Programming: Design Principles for YAL',
    subtitle: 'Comparative Foundations Across Systems, Agent-Oriented, and Effect-Typed Languages',
    type: 'Working Paper',
    status: 'active' as const,
    programme: 'P07',
    programmeSlug: 'agent-native-systems-programming',
    date: 'January 2027',
    authors: [
      { name: 'Aditya Padwal', role: 'Lead Investigator', affiliation: 'YARA Research' }
    ],
    abstract:
      'Contemporary agent development spans declarative builders, platform-compiled authoring languages such as Salesforce Agent Script, and general-purpose agent frameworks. Yet bringing cognition, tool effects, memory ownership, and safety boundaries into a single coherent compiler model remains an open research problem - and history shows that traditional Agent-Oriented Programming (AOP) languages, pioneered by Shoham (1990) and refined through BDI architectures and JADEL, struggled for mainstream adoption through agent-specific syntax alone. This working paper frames the design space for YAL under Agent-Native Systems Programming: unifying systems programming, functional abstractions, agent-oriented models, and staged formal verification. Using a strict Adopt / Adapt / Combine / Novel prior-art policy, we compare established and emerging systems - including Rust, Zig, Nim, Blood, Rattle, Koka, Temporal, Agent Script, Turn (arXiv:2603.08755), and ETAS (arXiv:2607.17780) - distinguish mature baselines from early research-stage contributions, separate statically proven properties from runtime checks and unprovable assumptions, outline a conceptual Core/Agent/Effect-Policy representation and hybrid ownership model, and define a six-stage verification ladder alongside a comparative evaluation methodology (YAEB).',
    doi: null,
    arxiv: null,
    zenodo: null,
    pdfUrl: null,
    github: 'https://github.com/yararesearch-ai',
    keywords: [
      'YAL',
      'Agent-Native Systems Programming',
      'Cognitive Type Systems',
      'Effect Systems',
      'Agent-Oriented Programming',
      'Formal Verification',
      'Capability Security',
      'Hybrid Ownership',
      'Agent Evaluation',
    ],
    citationBibtex: `@techreport{padwal2027towardsyal,
  title={Towards Agent-Native Systems Programming: Design Principles for YAL},
  author={Padwal, Aditya},
  institution={YARA Research},
  year={2027},
  number={YR-WP-2027-001},
  url={https://yararesearch.com/publications/towards-agent-native-systems-programming-yal}
}`,
  },
] as const;

export type ResearchProgramme = typeof RESEARCH_PROGRAMMES[number];
export type ResearchProject = typeof RESEARCH_PROJECTS[number];
export type Publication = typeof PUBLICATIONS[number];
export type ProgrammeAccent = 'blue' | 'cyan' | 'violet';
export type ProjectStatus = 'proposed' | 'active' | 'in-review' | 'published' | 'completed' | 'archived';
