# AGENTS.md — AI Agent Guidelines & Operations Manual

This document provides operational instructions, constraints, and validation recipes for AI coding agents working on **SV Learn**.

---

## 1. Quick Technical Context

- **Platform**: React Native (0.88.x) + React 19 via **Expo SDK 58**.
- **Language**: TypeScript 5.9+ (strict mode enabled).
- **Domain**: SystemVerilog (IEEE 1800-2017) & UVM 1.2 interactive education for hardware engineers.
- **Storage**: Offline-first via `@react-native-async-storage/async-storage` wrapped in `ProgressContext`.
- **Navigation**: React Navigation 7 (Tab Navigator + Native Stack).
- **Theme**: Dark engineering palette defined in [`src/theme/colors.ts`](src/theme/colors.ts).

---

## 2. Essential Commands

| Task | Command |
| :--- | :--- |
| **Type Check** | `npx tsc --noEmit` |
| **Start Dev Server** | `npx expo start -c` |
| **Test iOS Bundle** | `npx expo export --platform ios --dump-sourcemap false --output-dir temp_build; Remove-Item -Recurse -Force temp_build` |
| **Check Dependencies** | `npx expo-doctor` |

> **Crucial Rule**: Always run `npx tsc --noEmit` before concluding any turn. Never submit code with TypeScript compilation errors.

---

## 3. Strict Rules of Engagement for AI Agents

1. **Theme Consistency**:
   - Always import color tokens from [`src/theme/colors.ts`](src/theme/colors.ts).
   - **Never** hardcode arbitrary hex colors in screen or component stylesheets.
2. **Typography & Monospace**:
   - Signal names, ports, keywords, and system tasks must use `'Courier'` font family to distinguish hardware constructs from descriptive text.
3. **State & Persistence**:
   - User progress, bookmarks, and quiz scores must flow through [`useProgress()`](src/context/ProgressContext.tsx).
   - Do not alter the AsyncStorage key `@sv_learn_user_progress_v1` without a structured migration helper.
4. **iOS Safe Area Compliance**:
   - Always respect `useSafeAreaInsets()` for top headers and bottom navigation bars. Never use hardcoded bottom heights on iOS.
5. **Windows & OneDrive Environment Gotcha**:
   - Reparse tags from OneDrive cloud files can cause Metro `readlink` errors if unhandled. Metro file-map in `node_modules` must catch `EINVAL`.

---

## 4. Common Agent Task Recipes

### Recipe 1: Adding a New SystemVerilog Lesson
1. Define the lesson inside [`src/data/curriculum.ts`](src/data/curriculum.ts) under the relevant module.
2. Follow the `Lesson` interface in [`src/types/index.ts`](src/types/index.ts).
3. Ensure every lesson contains:
   - Clear hardware motivation (why SV added it vs Verilog).
   - A synthesizable/simulation code snippet with syntax highlighting.
   - Key engineering takeaways.
   - An optional embedded concept check question.

### Recipe 2: Adding an SVA Timing Diagram
Inside any `LessonSection` in [`src/data/curriculum.ts`](src/data/curriculum.ts), provide:
```typescript
timingDiagram: {
  clock: ['T1', 'T2', 'T3', 'T4', 'T5'],
  signals: [
    { name: 'clk', values: [1, 1, 1, 1, 1] },
    { name: 'req', values: [0, 1, 0, 0, 0] },
    { name: 'gnt', values: [0, 0, 1, 0, 0] }
  ],
  annotation: 'T2: req asserts -> |-> triggers -> T3: gnt asserts (Pass)'
}
```

### Recipe 3: Adding a Cheat Sheet Reference
Add to [`src/data/references.ts`](src/data/references.ts) matching `ReferenceItem` schema with valid category:
`'Datatypes' | 'Keywords' | 'System Tasks' | 'Operators' | 'Directives' | 'UVM Macros'`.

---

## 5. Reference Documentation
For full architectural details, data schemas, and design philosophy, consult [`ARCHITECTURE.md`](ARCHITECTURE.md).
