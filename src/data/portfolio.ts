import heroArtwork from "../assets/images/art_hero_sculpture_1796137861422.jpg";

export const HERO_ARTWORK = {
  src: "https://files.catbox.moe/j2tokf.jpeg",
  fallbackSrc: heroArtwork,
  alt: "Sh1n4r4",
  label: "Sh1n4r4 — Founder of The-HolyC-Foundation",
};

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: "Systems" | "Networking" | "Compilers" | "Security";
  year: string;
  url: string;
  stack: string;
  summary: string;
  architectureNote: string;
  highlights: string[];
  specs: { label: string; value: string }[];
  accentColor: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "linux-for-rust-nvme",
    index: "01",
    title: "linux-for-rust-nvme",
    category: "Systems",
    year: "2026",
    url: "https://github.com/Sh1n4r4/linux-for-rust-nvme",
    stack: "Rust · Linux Kernel · NVMe",
    summary:
      "Kernel-level storage optimization for NVMe architectures with zero-copy data paths and lock-free async I/O.",
    architectureNote:
      "Built to strip away unnecessary context switches across high-throughput storage pipelines. Pairing Rust ownership invariants with lock-free submission queues sustains sub-millisecond tail latency under heavy load.",
    highlights: [
      "Zero-copy DMA buffer orchestration across NUMA nodes",
      "Lock-free per-core completion polling with deterministic latency",
      "Safe Rust abstractions over raw hardware descriptor rings",
    ],
    specs: [
      { label: "Latency", value: "0.2 ms" },
      { label: "Uptime", value: "99.9%" },
      { label: "Path", value: "Zero-Copy" },
    ],
    accentColor: "#D92626",
  },
  {
    id: "templeos-network",
    index: "02",
    title: "TempleOS-Network",
    category: "Networking",
    year: "2025",
    url: "https://github.com/The-HolyC-Foundation/TempleOS-Network",
    stack: "HolyC · Ring-0 TCP/IP · Bare-Metal",
    summary:
      "Ring-0 networking stack for the HolyC ecosystem, bridging single-address-space computing with modern protocols.",
    architectureNote:
      "Executes directly in kernel ring-0 without POSIX abstraction layers. Packet framing, ARP resolution, and socket state machines run natively against physical frame buffers.",
    highlights: [
      "Minimalist TCP/IP state machine authored natively in HolyC",
      "Direct NIC ring-buffer integration inside flat identity memory",
      "Transparent packet inspection with zero background daemon bloat",
    ],
    specs: [
      { label: "Privilege", value: "Ring-0" },
      { label: "Stack", value: "TCP / IP" },
      { label: "Memory", value: "Flat Space" },
    ],
    accentColor: "#1E40AF",
  },
  {
    id: "holyc-compiler",
    index: "03",
    title: "holyc-compiler",
    category: "Compilers",
    year: "2025",
    url: "https://github.com/The-HolyC-Foundation/holyc-compiler",
    stack: "C++ · LLVM IR · JIT",
    summary:
      "High-performance compiler toolchain for sovereign computing featuring register allocation and live JIT execution.",
    architectureNote:
      "Unites rapid interactive compilation with aggressive backend optimization passes. Lexical parsing, AST lowering, and SSA optimization deliver predictable native machine code.",
    highlights: [
      "Custom frontend preserving HolyC idioms and inline assembly",
      "LLVM IR lowering with target-specific vectorization passes",
      "Interactive JIT mode for instant low-level iteration",
    ],
    specs: [
      { label: "Backend", value: "LLVM" },
      { label: "Mode", value: "JIT + AOT" },
      { label: "Target", value: "x86_64" },
    ],
    accentColor: "#D97706",
  },
  {
    id: "gnu-wireguard",
    index: "04",
    title: "GNU-WireGuard",
    category: "Security",
    year: "2026",
    url: "https://github.com/Sh1n4r4/GNU-WireGuard",
    stack: "C · Kernel Crypto · Zero-Trust",
    summary:
      "Hardened kernel-space encrypted communication layer for GNU systems with minimal attack surface.",
    architectureNote:
      "Engineered around verifiable cryptographic state transitions and silent packet drops so endpoints remain invisible to unauthenticated network probes.",
    highlights: [
      "Stateless handshake resilient against replay and probe scanning",
      "Kernel-space packet encapsulation avoiding userspace copies",
      "Auditable, minimal codebase built for long-term assurance",
    ],
    specs: [
      { label: "Cipher", value: "ChaCha20" },
      { label: "Layer", value: "Kernel" },
      { label: "Model", value: "Zero-Trust" },
    ],
    accentColor: "#D92626",
  },
  {
    id: "covenant",
    index: "05",
    title: "Covenant",
    category: "Systems",
    year: "2026",
    url: "https://gitlab.com/covenan1/covenant",
    stack: "REBOL · Tensor Engine · Autodiff",
    summary:
      "Lightweight AI and automatic differentiation framework written in REBOL, built for deterministic tensor computation and streaming large-dataset training.",
    architectureNote:
      "Engineered around a centralized computational graph with explicit execution order, pre-allocated memory pools, and zero interactive distillation overhead. Separates data, operations, and gradients cleanly for inspectable CPU-first ML workloads.",
    highlights: [
      "Deterministic computational graph and backpropagation engine in pure REBOL",
      "Memory pre-allocation achieving up to 40% faster tensor ops under 2GB peak RAM",
      "Full neural primitives: Linear, Conv1D, BatchNorm1d, Adam/SGD/RMSprop, and schedulers",
    ],
    specs: [
      { label: "Language", value: "REBOL" },
      { label: "Memory", value: "<2 GB Peak" },
      { label: "Host", value: "GitLab" },
    ],
    accentColor: "#1E40AF",
  },
];

export interface PrincipleItem {
  index: string;
  title: string;
  tag: string;
  description: string;
  accent: string;
  shape: "circle" | "square" | "triangle" | "bars";
}

export const PRINCIPLES: PrincipleItem[] = [
  {
    index: "01",
    title: "Expressive Typography",
    tag: "Visual Hierarchy",
    description:
      "Stark high-contrast scale, quantized ink planes, and crystal-clear proportion that turn every interface into a bold print statement.",
    accent: "#D92626",
    shape: "circle",
  },
  {
    index: "02",
    title: "Kinetic Choreography",
    tag: "Stepped & Fluid Motion",
    description:
      "Sharp GPU-composited animations, physical easing, and responsive transitions that give graphic print surfaces living energy.",
    accent: "#1E40AF",
    shape: "bars",
  },
  {
    index: "03",
    title: "Sovereign Ownership",
    tag: "Privacy First",
    description:
      "Software crafted to respect user autonomy from browser state down to ring-0 memory—zero bloat, zero hidden telemetry.",
    accent: "#D97706",
    shape: "triangle",
  },
  {
    index: "04",
    title: "Bare-Metal Speed",
    tag: "Deterministic",
    description:
      "Every draw call, allocation, and instruction cycle tuned so bold posterized aesthetics never compromise raw runtime speed.",
    accent: "#D92626",
    shape: "square",
  },
];

export interface PracticeItem {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  disciplines: string[];
  accent: string;
  masteryTitle: string;
  masteryParagraphs: string[];
  whyChooseTitle: string;
  whyChooseParagraphs: string[];
  deliverables: { title: string; detail: string }[];
}

export const PRACTICES: PracticeItem[] = [
  {
    index: "01",
    title: "Interface & Motion Design",
    subtitle: "Front-End Architecture & Visual Direction",
    description:
      "Interactive portfolios, kinetic web experiences, and high-contrast design systems crafted with React, TypeScript, and Motion.",
    disciplines: ["React", "TypeScript", "Motion", "Tailwind CSS"],
    accent: "#D92626",
    masteryTitle: "Why I Excel at Interface & Motion Engineering",
    masteryParagraphs: [
      "Most front-end engineers either know how to wire components together without visual taste, or design pretty mockups that collapse into sluggish, unmaintainable DOM trees. Because my foundation comes from low-level systems engineering, I treat the browser like a real-time rendering engine: every animation runs strictly on GPU-composited properties (transform and opacity), state updates are surgical, and layout shifts are eliminated before a single pixel ships.",
      "Over five years of building expressive interfaces, I have developed a sharp eye for typographic hierarchy, contrast discipline, and interactive pacing. Whether it is SVG posterize/threshold image shaders, spring-driven physics, or responsive mobile drawers, I obsess over the micro-details—touch targets, keyboard navigation, reduced-motion accessibility, and clean component boundaries—so the final product feels unmistakable and effortless to use.",
    ],
    whyChooseTitle: "Why Choose Sh1n4r4 When Collaborating",
    whyChooseParagraphs: [
      "Working with me means zero translation loss between design vision and production code. You do not have to manage a separate designer who invents impractical effects and a developer who waters them down—I architect the visual system, motion language, and TypeScript codebase as one unified piece.",
      "I communicate directly, iterate rapidly without ego, and deliver clean, modular React code that your team can actually scale after launch. When you hire me for an interface or product launch, you get memorable visual identity paired with engineering discipline that holds up under real traffic.",
    ],
    deliverables: [
      {
        title: "60fps GPU-Composited Motion",
        detail: "Smooth spring choreography and scroll-driven interactions with zero layout thrashing.",
      },
      {
        title: "Distinctive Design Systems",
        detail: "Bespoke typography, contrast rules, and reusable component libraries—never generic templates.",
      },
      {
        title: "Production TypeScript Quality",
        detail: "Strictly typed, accessible, responsive code built to pass rigorous audits and scale cleanly.",
      },
    ],
  },
  {
    index: "02",
    title: "Systems Architecture",
    subtitle: "Kernel, Compilers & Bare-Metal Computing",
    description:
      "Low-level storage engines, custom compilers, and bare-metal primitives built around memory safety and hardware throughput.",
    disciplines: ["Rust", "HolyC", "LLVM", "Linux Kernel"],
    accent: "#1E40AF",
    masteryTitle: "Why I Excel at Low-Level Systems Architecture",
    masteryParagraphs: [
      "My work on projects like linux-for-rust-nvme, holyc-compiler, and TempleOS-Network comes from refusing to treat hardware and compilers as black boxes. Understanding what happens from AST lowering and LLVM register allocation down to NVMe DMA rings and ring-0 memory lets me diagnose bottlenecks that stay invisible to high-level developers.",
      "I specialize in deterministic performance and minimal abstraction overhead. Whether crafting safe Rust wrappers around raw hardware descriptors, implementing JIT/AOT compiler passes in C++, or writing bare-metal networking primitives in HolyC, I design systems where memory layout, cache locality, and concurrency invariants are crystal clear from day one.",
    ],
    whyChooseTitle: "Why Choose Sh1n4r4 When Collaborating",
    whyChooseParagraphs: [
      "When a team faces hard performance ceilings, flaky concurrency bugs, or complex infrastructure migrations, surface-level patches only buy a few weeks before breaking again. I dig straight to the root architectural constraint—eliminating redundant copies, lock contention, and fragile dependencies permanently.",
      "As founder of The-HolyC-Foundation, I am used to taking ambitious, unconventional technical problems from research prototype to working, documented code. Collaborating with me gives your team an engineer who reads kernel source and assembly fluently while still explaining trade-offs clearly to stakeholders.",
    ],
    deliverables: [
      {
        title: "Zero-Copy Data Pipelines",
        detail: "Eliminating redundant allocations and context switches across I/O and networking layers.",
      },
      {
        title: "Compiler & Toolchain Engineering",
        detail: "Custom frontends, LLVM IR optimization passes, and fast JIT/AOT execution backends.",
      },
      {
        title: "Memory-Safe Hardware Abstractions",
        detail: "Clean Rust and C/C++ interfaces that preserve bare-metal speed without sacrificing safety.",
      },
    ],
  },
  {
    index: "03",
    title: "Security Engineering",
    subtitle: "Kernel Cryptography & Sovereign Infrastructure",
    description:
      "Cryptographic protocol hardening, kernel-space encrypted tunnels, and resilient zero-trust infrastructure.",
    disciplines: ["WireGuard", "TCP/IP", "Zero-Trust", "Audits"],
    accent: "#D97706",
    masteryTitle: "Why I Excel at Security & Protocol Hardening",
    masteryParagraphs: [
      "Real security is born from minimalism and formal clarity—not bolting heavy monitoring agents on top of fragile code. In projects like GNU-WireGuard, my focus is stripping protocols down to verifiable state machines with tiny attack surfaces, stateless handshakes, and zero unauthenticated information leaks.",
      "Because I understand both network stacks and kernel internals, I spot subtle vulnerability classes early: race conditions across privilege boundaries, buffer ownership errors, timing side-channels, and misconfigured trust assumptions between client interfaces and backend services.",
    ],
    whyChooseTitle: "Why Choose Sh1n4r4 When Collaborating",
    whyChooseParagraphs: [
      "Choosing me as a collaborator means security and data sovereignty are baked into your architecture from the first commit rather than bolted on in a panic before release. I build systems that respect user privacy, avoid unnecessary third-party tracking, and stay auditable long after deployment.",
      "You get honest, uncompromising technical feedback, practical threat modeling tailored to your actual risks, and hardened implementations that stay fast under real-world adversarial conditions.",
    ],
    deliverables: [
      {
        title: "Minimal Attack-Surface Design",
        detail: "Lean, auditable codebases with strict privilege separation and zero bloated dependencies.",
      },
      {
        title: "Encrypted Transport & Tunnels",
        detail: "Kernel-space WireGuard integrations and authenticated encryption built for low latency.",
      },
      {
        title: "Architectural Threat Audits",
        detail: "Deep-dive reviews across networking, memory boundaries, and application trust models.",
      },
    ],
  },
];
