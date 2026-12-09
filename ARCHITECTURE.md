# SV Learn — Architecture & Design Philosophy

## 1. Mission & Pedagogical Philosophy

**SV Learn** is an offline-first iOS learning platform built with React Native (Expo SDK 58) and TypeScript. Its primary mission is to provide hardware design and verification engineers — including complete beginners with no prior HDL background — with a **bumper-to-bumper, interactive mastery curriculum starting from ground-zero digital logic and Verilog fundamentals all the way through advanced SystemVerilog (IEEE 1800-2017) and UVM 1.2**.

### Core Pedagogical Principles
1. **Syntax + Hardware Intuition**: Every construct explains both the *syntax* and the underlying *hardware/simulation engine mechanism* (e.g., event scheduler regions, 2-state vs 4-state memory footprint, preponed sampling in assertions).
2. **Defect-Driven Examples**: Highlighting common anti-patterns (e.g., unintended latches, blocking assignments in sequential blocks, missing `virtual` keywords) alongside the correct idioms.
3. **Visual Timing Traces**: Cycle-by-cycle waveform diagrams for temporal logic and SVA implication operators (`|->`, `|=>`, `##N`, `[*N]`).
4. **Immediate Concept Verification**: Micro-quizzes and interactive bug-hunting challenges embedded directly into lesson flows.
5. **Zero-Latency Offline Reference**: Complete offline access to searchable IEEE 1800 system tasks, operators, and UVM macros.

---

## 2. System Architecture & Tech Stack

```
┌────────────────────────────────────────────────────────┐
│                      App Root                          │
│   (SafeAreaProvider + ProgressProvider + Navigation)   │
└──────────────────────────┬─────────────────────────────┘
                           │
       ┌───────────────────┴───────────────────┐
       ▼                                       ▼
┌──────────────────────────────┐ ┌──────────────────────────────┐
│     Bottom Tab Navigator     │ │   Native Stack Navigator     │
│ ├── Dashboard (Home)         │ │ └── LessonDetailScreen       │
│ ├── Syllabus (Curriculum)    │ │                              │
│ ├── Practice (Exercises)     │ │                              │
│ ├── Reference (Cheat Sheet)  │ │                              │
│ └── Bookmarks (Saved)        │ │                              │
└──────────────┬───────────────┘ └──────────────┬───────────────┘
               │                                │
               └───────────────┬────────────────┘
                               ▼
┌────────────────────────────────────────────────────────┐
│                   Component Layer                      │
│ ├── SVCodeHighlighter (SystemVerilog Tokenizer & View) │
│ ├── WaveformVisualizer (SVA Timing Diagram Grid)       │
│ ├── QuizCard (Multiple-choice card)                    │
│ └── ExerciseView (mcq / bug / fill / waveform)         │
└──────────────────────────────┬─────────────────────────┘
                               ▼
┌────────────────────────────────────────────────────────┐
│               Data & State Management                  │
│ ├── ProgressContext (AsyncStorage Local Cache)         │
│ ├── curriculum.ts (Modules, Lessons, Section Schema)   │
│ ├── quizzes.ts (Legacy questions, reused by exercises) │
│ ├── exercises.ts (Practice exercise bank)              │
│ └── references.ts (IEEE 1800 & UVM Reference Manual)   │
└────────────────────────────────────────────────────────┘
```

### Key Technologies
- **Runtime**: React Native `0.88.x` / React `19.x` via **Expo SDK 58**.
- **Type Safety**: TypeScript 5.9+ with strict null and type checks.
- **Navigation**: React Navigation 7.x (`@react-navigation/native`, `bottom-tabs`, `native-stack`).
- **Offline Storage**: `@react-native-async-storage/async-storage` for progress, streaks, quiz scores, and bookmarks.
- **Design System**: Hardware engineering dark palette (Deep Slate `#0B0F19`, Cyan `#06B6D4`, Emerald `#10B981`, Violet `#8B5CF6`, Amber `#F59E0B`).

---

## 3. Directory Layout & Module Responsibilities

```
src/
├── types/
│   └── index.ts                 # Canonical domain interfaces (Module, Lesson, QuizQuestion, ReferenceItem, UserProgress)
├── theme/
│   └── colors.ts                # Unified dark color palette and syntax highlight theme tokens
├── context/
│   └── ProgressContext.tsx      # Global state provider managing completions, scores, and bookmarks in AsyncStorage
├── components/
│   ├── SVCodeHighlighter.tsx    # Native tokenizer for SV keywords, types, $tasks, directives, strings, and comments
│   ├── WaveformVisualizer.tsx   # Render engine for cycle-by-cycle SVA timing diagrams
│   ├── QuizCard.tsx             # Interactive multiple-choice card with instant explanation callouts
│   └── ExerciseView.tsx         # Renders any Exercise by type (mcq, bug, fill, waveform) and reports correctness
├── data/
│   ├── curriculum.ts            # Syllabus content structured across 6 core engineering domains
│   ├── quizzes.ts               # Legacy quiz questions (mapped into exercises.ts as mcq)
│   ├── exercises.ts             # Practice exercise bank, keyed by moduleId
│   └── references.ts            # Fast-lookup dictionary for datatypes, keywords, $tasks, and UVM macros
├── screens/
│   ├── HomeScreen.tsx           # Dashboard with mastery %, daily streak, and resume next lesson card
│   ├── CurriculumScreen.tsx     # Full syllabus browser with module categorization and completion status
│   ├── LessonDetailScreen.tsx   # Rich lesson reader (sections, highlighted code, timing traces, takeaways, mini-quiz)
│   ├── PracticeScreen.tsx       # Module picker, 10-exercise sessions, score summary (saved as practice:<moduleId>)
│   ├── ReferenceScreen.tsx      # Searchable, category-filtered SystemVerilog & UVM cheat sheet
│   └── BookmarksScreen.tsx      # Bookmarked lessons and cheat sheet entries
└── navigation/
    └── AppNavigator.tsx         # Bottom tab navigator and root stack
```

---

## 4. Extension Guidelines for Future Agent Sessions

When expanding or modifying this codebase in future agent turns, follow these strict patterns:

### A. Adding a New Curriculum Lesson
1. Open [`src/data/curriculum.ts`](src/data/curriculum.ts).
2. Locate the appropriate `Module` object (or create a new one matching `ModuleCategory` in [`src/types/index.ts`](src/types/index.ts)).
3. Add a new `Lesson` object adhering to the schema:
   ```typescript
   {
     id: 'unique-lesson-kebab-id',
     moduleId: 'parent-module-id',
     title: 'Short Descriptive Title',
     subtitle: 'One-line engineering outcome',
     durationMinutes: 10,
     difficulty: 'Beginner' | 'Intermediate' | 'Advanced',
     sections: [
       {
         id: 'sec-1',
         title: 'Section Header',
         explanation: 'Clear technical explanation...',
         codeSnippet: '// Valid SystemVerilog code here...',
         codeCaption: 'Optional caption describing code',
         keyTakeaways: ['Bullet 1', 'Bullet 2'],
         timingDiagram: { ... } // Optional SVA timing diagram
       }
     ],
     summary: '2-sentence wrap-up of the lesson',
     quickCheckQuestion: { ... } // Optional concept check quiz
   }
   ```

### B. Adding Timing Diagrams to Lessons
Add a `timingDiagram` property inside any `LessonSection`:
```typescript
timingDiagram: {
  clock: ['T1', 'T2', 'T3', 'T4', 'T5'],
  signals: [
    { name: 'clk', values: [1, 1, 1, 1, 1] },
    { name: 'req', values: [0, 1, 0, 0, 0] },
    { name: 'ack', values: [0, 0, 0, 1, 0] }
  ],
  annotation: 'Explanation of assertion trigger and check window'
}
```

### C. Adding Practice Exercises
Add entries to the `authored` array in [`src/data/exercises.ts`](src/data/exercises.ts) using the factories `mcq`, `bug`, `fill`, `wave`. `moduleId` must match a module id in `curriculum.ts`. Ids must be unique.
- `mcq`: `correctIndex` is the 0-based index into `options`.
- `bug`: `lines` is the code, one string per line; `bugLine` is the 0-based index of the buggy line.
- `fill`: blanks appear in `lines` as `{{0}}`, `{{1}}`, ...; `blanks[n]` is the correct chip text; `chips` includes the answers plus distractors (chip text must be unique).
- `waveform`: `clock` holds column labels; `given` rows are fixed; `target.answer` is the 0/1 array the user must tap in.

Every exercise needs an `explanation`. Verify SystemVerilog correctness carefully, including the explanation's claims.

### D. Adding Reference Items
Add entries to [`src/data/references.ts`](src/data/references.ts) with one of the valid categories: `'Datatypes' | 'Keywords' | 'System Tasks' | 'Operators' | 'Directives' | 'UVM Macros'`.

---

## 5. Coding & UI Standards

- **Theme Consistency**: Always import colors from [`src/theme/colors.ts`](src/theme/colors.ts). Never hardcode hex values in new components.
- **Monospace Code**: All signal names, types, and keywords in text must use the Courier/monospace family for clear hardware distinction.
- **Type Checking**: Always run `npx tsc --noEmit` before concluding any feature to ensure zero TypeScript errors.
- **Offline First**: All user data must flow through [`ProgressContext`](src/context/ProgressContext.tsx) to ensure automatic persistence.
