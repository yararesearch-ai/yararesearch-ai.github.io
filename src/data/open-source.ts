// src/data/open-source.ts
// Authoritative source of truth for YARA Research open-source repositories

export type CategoryAccent = 'blue' | 'violet' | 'cyan' | 'emerald' | 'amber' | 'rose';

export interface OpenSourceCategory {
  label:
    | 'Research Frameworks'
    | 'Experimental Implementations'
    | 'Benchmarks'
    | 'Datasets'
    | 'Research Utilities'
    | 'Developer Tools';
  shortLabel: string;
  symbol: string;
  accent: CategoryAccent;
  desc: string;
}

export interface OpenSourceProgrammeLink {
  id: string;
  label: string;
  href: string;
}

export interface OpenSourceRepo {
  atomicNumber: string;
  symbol: string;
  name: string;
  title: string;
  displayTitle: string;
  subtitle?: string;
  category: OpenSourceCategory['label'];
  description: string;
  status: string;
  tag: string;
  statusType: 'active' | 'proposed';
  language: string;
  shortStack: string;
  license: string;
  link: string;
  published: boolean;
  quickstart?: string;
  highlights?: string[];
  programmes?: OpenSourceProgrammeLink[];
}

export interface ReservedElementSlot {
  atomicNumber: string;
  category: OpenSourceCategory['label'];
  label: string;
}

export const OPEN_SOURCE_CATEGORIES: readonly OpenSourceCategory[] = [
  {
    label: 'Research Frameworks',
    shortLabel: 'Frameworks',
    symbol: 'Rf',
    accent: 'blue',
    desc: 'Reusable frameworks developed during research projects',
  },
  {
    label: 'Experimental Implementations',
    shortLabel: 'Experimental',
    symbol: 'Ei',
    accent: 'violet',
    desc: 'Code produced during experiments and prototyping',
  },
  {
    label: 'Benchmarks',
    shortLabel: 'Benchmarks',
    symbol: 'Bm',
    accent: 'cyan',
    desc: 'Evaluation harnesses and benchmark datasets',
  },
  {
    label: 'Datasets',
    shortLabel: 'Datasets',
    symbol: 'Ds',
    accent: 'emerald',
    desc: 'Research datasets and curated data collections',
  },
  {
    label: 'Research Utilities',
    shortLabel: 'Utilities',
    symbol: 'Ru',
    accent: 'amber',
    desc: 'Tools that support research activities',
  },
  {
    label: 'Developer Tools',
    shortLabel: 'Dev Tools',
    symbol: 'Dt',
    accent: 'rose',
    desc: 'Tools released for the broader developer community',
  },
] as const;

export const OPEN_SOURCE_REPOS: readonly OpenSourceRepo[] = [
  {
    atomicNumber: '01',
    symbol: 'Kh',
    name: 'kahola',
    title: 'KAHOLA',
    displayTitle: 'KAHOLA',
    subtitle: 'Reasoning, Verification & Test-Time Compute Research Harness',
    category: 'Research Frameworks',
    description:
      'A lightweight, Rust-first research harness for studying inference-time reasoning and test-time compute. Centers on the Verifier Arena, caching candidate trajectories once (SHA-256 JSONL) to compare rule, step-arithmetic, GenPRM, HTTP sidecar, sandboxed tool, and ensemble verifiers head-to-head with reproducible run manifests and HTML reports.',
    status: 'Active · v0.1.0',
    tag: 'ACTIVE',
    statusType: 'active',
    language: 'Rust / Python',
    shortStack: 'Rust · Py',
    license: 'Apache-2.0',
    link: 'https://github.com/yararesearch-ai/Kahola',
    published: true,
    quickstart: 'cargo run -- run configs/verifier_arena.toml',
    highlights: [
      'Offline Verifier Arena demo',
      '8 search & selection strategies',
      'Anti-leak verifier boundary',
      'Python HTTP sidecars & RLVR export',
    ],
    programmes: [
      {
        id: 'P01',
        label: 'P01 · Intelligence & Reasoning',
        href: '/research/programmes/intelligence-reasoning',
      },
      {
        id: 'P06',
        label: 'P06 · Safety, Evaluation & Governance',
        href: '/research/programmes/ai-safety-evaluation-governance',
      },
    ],
  },
  {
    atomicNumber: '02',
    symbol: 'Tr',
    name: 'telco-rise',
    title: 'TELCO RISE',
    displayTitle: 'TELCO RISE',
    subtitle: 'AI-Assisted Salesforce CPQ to Revenue Cloud Transformation Factory',
    category: 'Experimental Implementations',
    description:
      'A metadata-driven, AI-assisted platform for discovering and transforming telecommunications Salesforce CPQ estates into Salesforce Revenue Cloud without risking active revenue. Combines a Python core (FastAPI, LangGraph, MCP, NetworkX, SQLAlchemy, Typer), a SvelteKit Control Tower web UI, and the EuroConnect Telecom synthetic CPQ snapshot.',
    status: 'Active · v0.1.0',
    tag: 'ACTIVE',
    statusType: 'active',
    language: 'Python / SvelteKit',
    shortStack: 'Py · Svelte',
    license: 'Unspecified',
    link: 'https://github.com/yararesearch-ai/TELCO-RISE-Telco-Revenue-Transformation-Factory',
    published: true,
    quickstart: 'uv run rise discover synthetic-data/euroconnect',
    highlights: [
      'CPQ estate discovery CLI & graph',
      'FastAPI, LangGraph & MCP server',
      'SvelteKit Control Tower web UI',
      'EuroConnect synthetic CPQ dataset',
    ],
    programmes: [
      {
        id: 'P02',
        label: 'P02 · Agentic & Agentless Systems',
        href: '/research/programmes/agentic-agentless-systems',
      },
      {
        id: 'P03',
        label: 'P03 · AI Engineering & Software Systems',
        href: '/research/programmes/ai-engineering-software-systems',
      },
    ],
  },
  {
    atomicNumber: '03',
    symbol: 'Je',
    name: 'yara-jepa-engine',
    title: 'YARA JEPA Engine',
    displayTitle: 'JEPA Engine',
    subtitle: 'Rust-Native Runtime & Research Framework for JEPA and World Models',
    category: 'Research Frameworks',
    description:
      'A portable, local-first, zero-Python Rust runtime and research framework for Joint-Embedding Predictive Architectures (JEPA) and world models built on Burn 0.22. Includes a 13-crate workspace covering I-JEPA, V-JEPA, V-JEPA 2 contracts, video media decoding, local model storage, training loops, REST API, CLI, and Rust SDK.',
    status: 'Active · v0.1.0-alpha.0',
    tag: 'ACTIVE',
    statusType: 'active',
    language: 'Rust (Burn 0.22)',
    shortStack: 'Rust · Burn',
    license: 'Apache-2.0',
    link: 'https://github.com/yararesearch-ai/YARA-JEPA-Engine',
    published: true,
    quickstart: 'cargo run -p yara-jepa-cli -- system info',
    highlights: [
      '13-crate zero-Python Rust workspace',
      'I-JEPA, V-JEPA & V-JEPA 2 crates',
      'CPU Flex & Apple Silicon Metal',
      'Safetensors + SHA-256 + REST API',
    ],
    programmes: [
      {
        id: 'P01',
        label: 'P01 · Intelligence & Reasoning',
        href: '/research/programmes/intelligence-reasoning',
      },
      {
        id: 'P04',
        label: 'P04 · Local AI & Efficient Intelligence',
        href: '/research/programmes/local-ai-efficient-intelligence',
      },
    ],
  },
  {
    atomicNumber: '04',
    symbol: 'Lr',
    name: 'lightweight-ai-runtime',
    title: 'lightweight-ai-runtime',
    displayTitle: 'Lightweight Runtime',
    subtitle: 'Modular Execution & State-Machine Runtime',
    category: 'Research Frameworks',
    description:
      'Experimental modular execution runtime providing state-machine orchestration, permission boundaries, and context efficiency.',
    status: 'Initial Prototype',
    tag: 'PROTOTYPE',
    statusType: 'active',
    language: 'TypeScript / Rust',
    shortStack: 'TS · Rust',
    license: 'MIT',
    link: 'https://github.com/yararesearch-ai',
    published: false,
  },
  {
    atomicNumber: '05',
    symbol: 'Ba',
    name: 'beyond-agentic-benchmarks',
    title: 'beyond-agentic-benchmarks',
    displayTitle: 'Agentic Benchmarks',
    subtitle: 'Deterministic vs Autonomous Agent Evaluation Harness',
    category: 'Benchmarks',
    description:
      'Comparative evaluation harness for deterministic workflows vs autonomous agent loops on structured enterprise tasks.',
    status: 'In Development',
    tag: 'IN DEV',
    statusType: 'active',
    language: 'Python',
    shortStack: 'Python',
    license: 'Apache-2.0',
    link: 'https://github.com/yararesearch-ai',
    published: false,
  },
  {
    atomicNumber: '06',
    symbol: 'Li',
    name: 'local-intelligence-toolkit',
    title: 'local-intelligence-toolkit',
    displayTitle: 'Local Intel Toolkit',
    subtitle: 'Quantized Routing & Constrained Decoding Utilities',
    category: 'Research Utilities',
    description:
      'Reference implementations for quantized local model routing, adaptive context selection, and constrained decoding.',
    status: 'Planned',
    tag: 'PLANNED',
    statusType: 'proposed',
    language: 'Python / C++',
    shortStack: 'Py · C++',
    license: 'Apache-2.0',
    link: 'https://github.com/yararesearch-ai',
    published: false,
  },
] as const;

export const RESERVED_ELEMENT_SLOTS: readonly ReservedElementSlot[] = [
  { atomicNumber: '07', category: 'Experimental Implementations', label: 'Reserved Slot' },
  { atomicNumber: '08', category: 'Benchmarks', label: 'Reserved Slot' },
  { atomicNumber: '09', category: 'Benchmarks', label: 'Reserved Slot' },
  { atomicNumber: '10', category: 'Datasets', label: 'Reserved Slot' },
  { atomicNumber: '11', category: 'Datasets', label: 'Reserved Slot' },
  { atomicNumber: '12', category: 'Research Utilities', label: 'Reserved Slot' },
  { atomicNumber: '13', category: 'Developer Tools', label: 'Reserved Slot' },
  { atomicNumber: '14', category: 'Developer Tools', label: 'Reserved Slot' },
] as const;

export const OPEN_SOURCE_PRINCIPLES = [
  {
    id: '01',
    title: 'Permissive Licensing',
    desc: 'Apache 2.0 or MIT wherever possible for frictionless adoption.',
  },
  {
    id: '02',
    title: 'Reproducibility First',
    desc: 'Exact configs, manifests, and offline steps shipped alongside code.',
  },
  {
    id: '03',
    title: 'No Star-Chasing',
    desc: 'Repositories ship when ready and useful, never with inflated metrics.',
  },
  {
    id: '04',
    title: 'Honest Documentation',
    desc: 'Failure modes, boundaries, and known limits documented up front.',
  },
] as const;
