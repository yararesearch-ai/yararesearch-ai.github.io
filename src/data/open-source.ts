// src/data/open-source.ts
// Authoritative source of truth for YARA Research open-source repositories

export interface OpenSourceCategory {
  label:
    | 'Research Frameworks'
    | 'Experimental Implementations'
    | 'Benchmarks'
    | 'Datasets'
    | 'Research Utilities'
    | 'Developer Tools';
  desc: string;
}

export interface OpenSourceProgrammeLink {
  id: string;
  label: string;
  href: string;
}

export interface OpenSourceRepo {
  name: string;
  title: string;
  subtitle?: string;
  category: OpenSourceCategory['label'];
  description: string;
  status: string;
  statusType: 'active' | 'proposed';
  language: string;
  license: string;
  link: string;
  published: boolean;
  quickstart?: string;
  highlights?: string[];
  programmes?: OpenSourceProgrammeLink[];
}

export const OPEN_SOURCE_CATEGORIES: readonly OpenSourceCategory[] = [
  {
    label: 'Research Frameworks',
    desc: 'Reusable frameworks developed during research projects',
  },
  {
    label: 'Experimental Implementations',
    desc: 'Code produced during experiments and prototyping',
  },
  {
    label: 'Benchmarks',
    desc: 'Evaluation harnesses and benchmark datasets',
  },
  {
    label: 'Datasets',
    desc: 'Research datasets and curated data collections',
  },
  {
    label: 'Research Utilities',
    desc: 'Tools that support research activities',
  },
  {
    label: 'Developer Tools',
    desc: 'Tools released for the broader developer community',
  },
] as const;

export const OPEN_SOURCE_REPOS: readonly OpenSourceRepo[] = [
  {
    name: 'kahola',
    title: 'KAHOLA',
    subtitle: 'Reasoning, Verification & Test-Time Compute Research Harness',
    category: 'Research Frameworks',
    description:
      'A lightweight, Rust-first research harness for studying inference-time reasoning and test-time compute. Centers on the Verifier Arena—caching candidate trajectories once (SHA-256 JSONL) to compare rule, step-arithmetic, GenPRM, HTTP sidecar, sandboxed tool, and ensemble verifiers head-to-head with reproducible run manifests and HTML reports.',
    status: 'Active · v0.1.0',
    statusType: 'active',
    language: 'Rust / Python',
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
    name: 'beyond-agentic-benchmarks',
    title: 'beyond-agentic-benchmarks',
    category: 'Benchmarks',
    description:
      'Comparative evaluation harness for deterministic workflows vs autonomous agent loops on structured enterprise tasks.',
    status: 'In Development',
    statusType: 'active',
    language: 'Python',
    license: 'Apache-2.0',
    link: 'https://github.com/yararesearch-ai',
    published: false,
  },
  {
    name: 'lightweight-ai-runtime',
    title: 'lightweight-ai-runtime',
    category: 'Research Frameworks',
    description:
      'Experimental modular execution runtime providing state-machine orchestration, permission boundaries, and context efficiency.',
    status: 'Initial Prototype',
    statusType: 'active',
    language: 'TypeScript / Rust',
    license: 'MIT',
    link: 'https://github.com/yararesearch-ai',
    published: false,
  },
  {
    name: 'local-intelligence-toolkit',
    title: 'local-intelligence-toolkit',
    category: 'Research Utilities',
    description:
      'Reference implementations for quantized local model routing, adaptive context selection, and constrained decoding.',
    status: 'Planned',
    statusType: 'proposed',
    language: 'Python / C++',
    license: 'Apache-2.0',
    link: 'https://github.com/yararesearch-ai',
    published: false,
  },
] as const;
