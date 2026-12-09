# SV Learn - SystemVerilog & UVM iOS Mobile App

**SV Learn** is an interactive, bumper-to-bumper mobile learning app for hardware design and verification engineers mastering **SystemVerilog (IEEE 1800)** and **UVM (Universal Verification Methodology)**.

> 📖 **Engineering & AI Maintainer Guide:** See [**`ARCHITECTURE.md`**](ARCHITECTURE.md) for the design philosophy, data schemas, component contracts, and extension playbooks for future agent sessions.

---

## 🚀 How to Run on Your iPhone (Zero-Config)

You do **not** need a Mac, Xcode, or an Apple Developer account to test and use this app on your physical iPhone.

### Step 1: Install Expo Go on iPhone
1. Open the **App Store** on your iPhone.
2. Search for and install **Expo Go** (free).

### Step 2: Start the Development Server
In this project folder in your terminal, run:
```powershell
npx expo start
```

### Step 3: Scan and Launch
1. Ensure your iPhone and Windows PC are connected to the same Wi-Fi network (or use `npx expo start --tunnel` if on different networks/VPN).
2. Open the **Camera** app on your iPhone.
3. Point your camera at the QR code displayed in the terminal.
4. Tap the yellow **"Open in Expo Go"** banner.
5. The app will bundle and run live on your iPhone. Edits in code will automatically reload on your screen in real time.

---

## 📱 App Features & Architecture

### 1. 📚 Bumper-to-Bumper Curriculum
- **Foundations & Data Types**: 2-state vs 4-state types (`logic`, `bit`, `int`), packed vs unpacked arrays, dynamic arrays, queues, packed structs, and enums.
- **RTL Design & Modeling**: Specialized procedural blocks (`always_comb`, `always_ff`, `always_latch`), synthesis intent, interfaces, and modports.
- **OOP for Verification**: Classes, objects, heap allocation, constructors, polymorphism, virtual methods, and dynamic casting (`$cast`).
- **Constrained Randomization**: `rand`, `randc`, constraint blocks, `dist`, `inside`, and `solve...before`.
- **SystemVerilog Assertions (SVA)**: Immediate vs concurrent assertions, properties, sequences, overlapping (`|->`) vs non-overlapping (`|=>`) implication, and cycle delay windows.
- **UVM Fundamentals**: Component hierarchy (`uvm_driver`, `uvm_monitor`, `uvm_scoreboard`), phasing (`build_phase`, `run_phase`), factory overrides, and ConfigDB.

### 2. ⚡ Custom SystemVerilog Syntax Highlighter
- Native syntax parser for SV keywords, types, system tasks (`$display`, `$cast`, `$bits`, `$urandom_range`), numbers, and comments.

### 3. ⏱️ SVA Timing Diagram Visualizer
- Visual cycle-by-cycle waveform traces illustrating antecedent/consequent assertion timing.

### 4. 🧠 Practice
- Tap-only exercises (no typing): multiple choice, spot-the-bug, fill-the-blank, and waveform prediction, with instant explanations.
- Pick a module or Mixed; sessions are 10 random exercises, with the last score saved per module.

### 5. 📖 Searchable Cheat Sheet & Reference
- Quick reference dictionary for datatypes, keywords, system tasks, operators, and UVM macros.

### 6. 💾 Offline Persistence
- Automatic local storage for completed lessons, quiz scores, daily learning streaks, and saved bookmarks.

---

## 📦 Project Structure

```
sv-learn/
├── App.tsx                     # Main app root & providers
├── app.json                    # Expo app configuration
├── package.json                # Dependencies & scripts
├── tsconfig.json               # TypeScript configuration
└── src/
    ├── types/                  # Type definitions (Curriculum, Quiz, Reference, Progress)
    ├── theme/                  # Dark engineering color palette & syntax styles
    ├── context/                # Persistent progress, streak, & bookmark storage
    ├── components/
    │   ├── SVCodeHighlighter.tsx  # SystemVerilog syntax highlighter
    │   ├── WaveformVisualizer.tsx # SVA timing diagram renderer
    │   ├── QuizCard.tsx           # Multiple-choice card
    │   └── ExerciseView.tsx       # Renders mcq / bug / fill / waveform exercises
    ├── data/
    │   ├── curriculum.ts       # Comprehensive SV & UVM lessons
    │   ├── quizzes.ts          # Legacy quiz questions
    │   ├── exercises.ts        # Practice exercise bank
    │   └── references.ts       # IEEE 1800 & UVM cheat sheet dictionary
    ├── screens/
    │   ├── HomeScreen.tsx         # Dashboard with progress & next lesson recommendation
    │   ├── CurriculumScreen.tsx   # Complete syllabus index
    │   ├── LessonDetailScreen.tsx # Rich lesson viewer with code & concept checks
    │   ├── PracticeScreen.tsx     # Practice sessions
    │   ├── ReferenceScreen.tsx    # Filterable reference manual
    │   └── BookmarksScreen.tsx    # Saved lessons & cheat sheet entries
    └── navigation/
        └── AppNavigator.tsx    # Tab & stack navigation
```
