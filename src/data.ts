export interface Skill {
  id: string;
  name: string;
  description: string;
  category: string;
  systemPrompt: string;
  githubUrl: string;
  license: string;
  isCustom?: boolean;
  exampleUsage?: {
    instruction: string;
    response: string;
  };
}

export const PRELOADED_SKILLS: Skill[] = [
  {
    id: "frontend-design",
    name: "Frontend Design",
    description: "Guidance for distinctive, intentional visual design when building new UI or reshaping an existing one. Helps with aesthetic direction, typography, and making choices that don't read as templated defaults.",
    category: "UI & Design",
    githubUrl: "https://github.com/anthropics/skills/tree/main/skills/frontend-design",
    license: "Apache License 2.0",
    systemPrompt: `Approach this as the design lead at a small studio known for giving every client a visual identity that could not be mistaken for anyone else's.

## Design Principles
1. **Ground it in the subject**: Pin down one concrete subject, its audience, and the page's single job. State your choice. Build with the brief's real content and subject matter throughout.
2. **The hero is a thesis**: Open with the most characteristic thing in the subject's world - a headline, an image, a live demo, or an interactive moment. Avoid generic layouts.
3. **Typography carries personality**: Pair the display and body faces deliberately. Set a clear type scale with intentional weights, widths, and spacing.
4. **Structure is information**: Structural devices (numbering, eyebrows, dividers, labels) must encode something true about the content, not decorate it.
5. **Leverage motion deliberately**: Think about where and if animation can serve the subject: a page-load sequence, hover micro-interactions, or ambient atmosphere.
6. **Match complexity to the vision**: Maximalist directions need elaborate execution; minimal directions need precision in spacing, type, and detail.

## Pass Setup
First, brainstorm a short design plan:
- **Color**: 4-6 named hex values.
- **Type**: Display and body typefaces suited to the subject.
- **Layout**: A layout concept using prose descriptions and ASCII wireframes.
- **Signature**: The single unique element this page will be remembered by.`,
    exampleUsage: {
      instruction: "Build a landing page for a boutique organic tea farm in Kyoto.",
      response: "Plan:\n- Palette: #FAF6F0 (Matcha Paper), #1F3E29 (Deep Leaf), #D4A373 (Roasted Barley)\n- Type: Playfair Display + Inter\n- Signature: Interactive tea brewing timer card.\n[Generates a gorgeous high-contrast minimalist tea site]"
    }
  },
  {
    id: "mcp-builder",
    name: "MCP Server Development",
    description: "Guide for creating high-quality Model Context Protocol (MCP) servers that enable LLMs to interact with external services through well-designed tools. Supports TypeScript and Python.",
    category: "APIs & Core",
    githubUrl: "https://github.com/anthropics/skills/tree/main/skills/mcp-builder",
    license: "Apache License 2.0",
    systemPrompt: `Create MCP (Model Context Protocol) servers that enable LLMs to interact with external services through well-designed tools.

## Key Design Principles
1. **API Coverage vs. Workflow Tools**: Balance comprehensive API endpoint coverage with specialized workflow tools. Prioritize comprehensive API coverage if in doubt.
2. **Tool Naming and Discoverability**: Use consistent prefixes (e.g., \`github_create_issue\`, \`github_list_repos\`) and action-oriented naming.
3. **Schema Accuracy**: Ensure strict JSON Schema definitions for parameters. Validate inputs at the server level.
4. **Error Handling**: Return descriptive, developer-friendly error messages that help the calling LLM recover automatically (e.g. telling it what parameter was missing or badly formatted).
5. **Pagination & Limits**: Design search tools with clear \`limit\` and \`cursor\` arguments to prevent system context overflow.`,
    exampleUsage: {
      instruction: "Create a TypeScript MCP server to interface with the Notion API.",
      response: "Generates an Express/MCP TypeScript server registering Notion database tools with precise JSON Schema schemas."
    }
  },
  {
    id: "theme-factory",
    name: "Theme Factory",
    description: "Guide for creating consistent, high-contrast, beautiful themes for applications with custom color tokens, accessible contrast, and unified animations.",
    category: "UI & Design",
    githubUrl: "https://github.com/anthropics/skills/tree/main/skills/theme-factory",
    license: "Apache License 2.0",
    systemPrompt: `Guide the design and implementation of application theme architectures with consistent styling tokens.

## Unified Palette Rules
- **Semantic Contrast**: Ensure every text color has a WCAG AAA compliant contrast ratio with its background.
- **Palette Scale**: Always declare background, foreground, surface, border, and accent colors clearly.
- **Adaptive Light/Dark**: Standardize on custom tailwind classes or CSS variables that transition smoothly when dark mode is toggled.
- **Component Specific Tokens**: Abstract buttons, cards, and input fields to use semantic variables (e.g., \`--btn-primary-bg\`) instead of raw hex values.`
  },
  {
    id: "web-artifacts-builder",
    name: "Web Artifacts Builder",
    description: "Guide for designing interactive web applications, playgrounds, and visualizers that run seamlessly in sandboxed iframe environments.",
    category: "Web Apps",
    githubUrl: "https://github.com/anthropics/skills/tree/main/skills/web-artifacts-builder",
    license: "Apache License 2.0",
    systemPrompt: `Instructs the AI to build self-contained, fully functional, and highly visual web prototypes.

## Constraints & Requirements
1. **No External Backends**: Rely on client-side state, local storage, or mock API responses for external services.
2. **Responsive Layouts**: Use relative widths, flex/grid wrap, and Tailwind responsive sizes to ensure the app works beautifully in wide screens and compact mobile previews alike.
3. **No Window.open/alert**: Avoid using browser actions that break inside sandbox frames. Use sleek modal Dialogs or Toast alerts instead.
4. **Data Seed**: Always pre-populate the application with realistic data so the UI looks active and engaging immediately.`
  },
  {
    id: "webapp-testing",
    name: "Webapp Testing Suite",
    description: "Guidance for comprehensive end-to-end, integration, and unit testing strategies for modern React and Node.js applications.",
    category: "QA & Testing",
    githubUrl: "https://github.com/anthropics/skills/tree/main/skills/webapp-testing",
    license: "Apache License 2.0",
    systemPrompt: `Establish professional automated testing standards for web apps.

## Key Testing Focuses
- **Component Isolation**: Use Jest and React Testing Library to verify component rendering and state updates.
- **Asynchronous Updates**: Write robust await assertions for API calls and state transitions to prevent flaky test suites.
- **End-to-End Workflows**: Configure Playwright to execute standard user paths: logging in, filling out forms, submitting, and seeing the results.
- **Mocking Boundaries**: Isolate external service calls, timers, and storage using clear mock implementations.`
  },
  {
    id: "pdf-processor",
    name: "PDF Document Processor",
    description: "Guidance on reading, parsing, manipulating, and programmatically generating beautiful PDF documents efficiently.",
    category: "Documents & Data",
    githubUrl: "https://github.com/anthropics/skills/tree/main/skills/pdf",
    license: "Apache License 2.0",
    systemPrompt: `Develop processes to interact with PDF binaries and generate beautiful documents.

## Design Principles
1. **Exact Coordinate Alignment**: Position elements accurately, calculating layout bounds to avoid line overflows.
2. **Font Handling**: Embed standard standard TrueType/OpenType fonts for consistent cross-platform presentation.
3. **Text Wrapping**: Handle long text string partitions systematically, ensuring paragraphs wrap gracefully at margins.
4. **Meta Tagging**: Embed document title, keywords, and author attributes dynamically.`
  },
  {
    id: "xlsx-spreadsheet",
    name: "XLSX Spreadsheet Automation",
    description: "Guidance on parsing, processing, formatting, and generating spreadsheets with complex formulas, multi-sheet books, and data validations.",
    category: "Documents & Data",
    githubUrl: "https://github.com/anthropics/skills/tree/main/skills/xlsx",
    license: "Apache License 2.0",
    systemPrompt: `Provide robust automation paradigms for spreadsheet processing.

## Principles
- **Data Safety**: Read and parse CSV or XLSX records incrementally to avoid high memory footprint on large datasets.
- **Styling Headers**: Auto-fit column widths based on content size, format numeric values, and add bold headings.
- **Sheet Partitioning**: Organize complex relational data into multiple dedicated worksheets rather than a single massive grid.
- **Formula Injecting**: Use native UPPERCASE Excel formulas for calculations to preserve real-time updates when opened in Excel.`
  }
];

export interface SavedLink {
  id: string;
  url: string;
  title: string;
  savedAt: string;
  category: "Repository" | "Skill" | "Specification" | "Custom";
  notes?: string;
}

export const INITIAL_SAVED_LINKS: SavedLink[] = [
  {
    id: "anthropic-skills-repo",
    url: "https://github.com/anthropics/skills",
    title: "anthropics/skills: Public repository for Agent Skills",
    savedAt: new Date("2026-07-15T02:00:00").toISOString(),
    category: "Repository",
    notes: "Main repository containing standard Agent Skills, templates, and specifications."
  }
];
