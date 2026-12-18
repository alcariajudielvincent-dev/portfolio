/**
 * Portfolio Projects Data
 * -----------------------
 * Add new projects by appending an object to the `projects` array below.
 * Filter categories in the Projects section are generated automatically
 * from each project's `category` field.
 *
 * Project object schema:
 * {
 *   id: string,               // Unique slug (e.g., "my-new-app")
 *   title: string,            // Display title
 *   tagline: string,          // Short one-line subtitle
 *   category: string,         // Used for filter tabs (e.g., "Full-Stack", "Frontend", "Systems")
 *   year: string,             // Release year
 *   status: string,           // e.g., "Production", "Open Source", "Beta"
 *   featured: boolean,        // Highlights project with a subtle badge
 *   summary: string,          // Concise overview shown on the project card
 *   description: string,      // Detailed description shown in the interactive modal
 *   highlights: string[],     // Key technical achievements / engineering notes
 *   metrics: { label: string, value: string }[], // Quantifiable impact or benchmarks
 *   tech: string[],           // Stack tags
 *   liveUrl: string,          // Live demo URL (use "#" or omit if unavailable)
 *   repoUrl: string,          // Source repository URL
 *   visualType: "telemetry" | "canvas" | "terminal" // Built-in schematic preview style
 * }
 */

export const projects = [
  {
    id: 'aether-trace',
    title: 'Aether Trace',
    tagline: 'Real-time distributed telemetry & latency explorer',
    category: 'Full-Stack',
    year: '2025',
    status: 'Production',
    featured: true,
    summary:
      'High-throughput observability platform for inspecting microservice traces, live log streams, and p99 latency anomalies with sub-second filtering.',
    description:
      'Engineered to bridge the gap between raw OpenTelemetry pipelines and developer ergonomics. Aether Trace streams high-cardinality trace spans over multiplexed WebSockets into a virtualized waterfall timeline, enabling engineers to isolate cascading bottlenecks across distributed services without leaving the browser.',
    highlights: [
      'Virtualized span waterfall rendering 5,000+ nested trace segments smoothly at 60fps.',
      'Custom query language with instant autocomplete for filtering by service, status code, and latency percentile.',
      'Edge-buffered ingestion pipeline reducing query cold-start times by 68% under burst load.',
    ],
    metrics: [
      { label: 'Query Latency', value: '14ms' },
      { label: 'Event Throughput', value: '1.2M/s' },
      { label: 'Bundle Size', value: '82 kB' },
    ],
    tech: ['React', 'TypeScript', 'Go', 'ClickHouse', 'WebSockets', 'Tailwind CSS'],
    liveUrl: 'https://example.com/aether-trace',
    repoUrl: 'https://github.com/example/aether-trace',
    visualType: 'telemetry',
  },
  {
    id: 'kinetix-canvas',
    title: 'Kinetix Canvas',
    tagline: 'Local-first collaborative system architecture studio',
    category: 'Frontend',
    year: '2024',
    status: 'Open Source',
    featured: true,
    summary:
      'Infinite spatial canvas for designing cloud topologies and data flows with instant CRDT multiplayer sync, keyboard-first commands, and SVG/code export.',
    description:
      'Built for teams who want the tactile precision of a native design tool combined with code-backed architecture diagrams. Kinetix Canvas pairs an optimistic local-first state engine with deterministic auto-layout algorithms, keeping complex infrastructure diagrams legible, versionable, and fast offline.',
    highlights: [
      'Conflict-free real-time collaboration powered by lightweight CRDT state synchronization.',
      'Spatial quadtree indexing for crisp pan, zoom, and multi-select across thousands of nodes.',
      'One-click export to clean SVG, Mermaid, and declarative Infrastructure-as-Code templates.',
    ],
    metrics: [
      { label: 'Canvas Render', value: '60 fps' },
      { label: 'Sync Latency', value: '< 25ms' },
      { label: 'GitHub Stars', value: '1.4k' },
    ],
    tech: ['React', 'Vite', 'Framer Motion', 'CRDTs', 'Canvas API', 'Rust / WASM'],
    liveUrl: 'https://example.com/kinetix-canvas',
    repoUrl: 'https://github.com/example/kinetix-canvas',
    visualType: 'canvas',
  },
];

export const projectCategories = [
  'All',
  ...Array.from(new Set(projects.map((project) => project.category))),
];
