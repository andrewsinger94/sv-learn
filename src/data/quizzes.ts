import { QuizQuestion } from '../types';

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'qv-1',
    topicId: 'hdl-primer',
    topicTitle: 'Digital Logic & Verilog Primer',
    difficulty: 'Beginner',
    question: 'How does code execution in an HDL differ fundamentally from software languages like C++ or Python?',
    options: [
      'HDLs run line-by-line on a fast CPU',
      'HDL blocks represent physical gates and wires operating concurrently in silicon',
      'HDLs compile into bytecode for a virtual machine',
      'HDLs can only execute one calculation per clock cycle'
    ],
    correctIndex: 1,
    explanation: 'Hardware Description Languages describe physical spatial circuits where all continuous assignments and blocks execute concurrently in parallel.'
  },
  {
    id: 'qv-2',
    topicId: 'hdl-primer',
    topicTitle: 'Digital Logic & Verilog Primer',
    difficulty: 'Beginner',
    question: 'What is the binary value of the literal: 8\'hA5 ?',
    options: [
      '8\'b10100101',
      '8\'b10101010',
      '8\'b11110000',
      '8\'b01011010'
    ],
    correctIndex: 0,
    explanation: 'Hex digit A = 1010 (binary) and 5 = 0101 (binary), producing 8\'b10100101.'
  },
  {
    id: 'qv-3',
    topicId: 'verilog-sequential-core',
    topicTitle: 'Sequential Logic & Verilog Core',
    difficulty: 'Intermediate',
    question: 'Why must non-blocking assignments (<=) be used inside sequential clocked blocks (always_ff)?',
    options: [
      'They prevent simulation race conditions by scheduling parallel register updates across the delta step',
      'They make logic synthesis faster',
      'They are required to define floating-point numbers',
      'They prevent modules from using clocks'
    ],
    correctIndex: 0,
    explanation: 'Non-blocking assignments evaluate all right-hand sides before updating registers, modeling simultaneous clock edge updates in physical flip-flops.'
  },
  {
    id: 'qv-4',
    topicId: 'verilog-sequential-core',
    topicTitle: 'Sequential Logic & Verilog Core',
    difficulty: 'Intermediate',
    question: 'In the classic 2-process FSM template, what is separated into the two distinct blocks?',
    options: [
      'Input buffer vs output buffer',
      'Sequential state flip-flop registers vs combinational next-state/output transition logic',
      'C++ DPI calls vs Verilog tasks',
      'High-voltage transistors vs low-voltage transistors'
    ],
    correctIndex: 1,
    explanation: 'Separating the sequential state register (always_ff) from the combinational next-state decoder (always_comb) ensures clean, latch-free FSM synthesis.'
  },
  {
    id: 'qv-5',
    topicId: 'verilog-sequential-core',
    topicTitle: 'Sequential Logic & Verilog Core',
    difficulty: 'Intermediate',
    question: 'A rising-edge detector is built twice (Moore and Mealy). Which statement is true?',
    options: [
      'The Moore pulse appears in the same cycle the input rises; the Mealy pulse appears one cycle later',
      'The Mealy pulse appears in the same cycle the input rises; the Moore pulse appears one cycle later',
      'Both pulses always appear in the same cycle',
      'Moore machines have no state register'
    ],
    correctIndex: 1,
    explanation: 'Mealy outputs depend on state and the current input, so they react immediately. Moore outputs depend only on state, which updates on the next clock edge.'
  },
  {
    id: 'q1',
    topicId: 'sv-foundations',
    topicTitle: 'SystemVerilog Data Types',
    difficulty: 'Beginner',
    question: 'What is the bit-width of a variable declared as: logic [3:0][7:0] bus_data; ?',
    codeSnippet: `logic [3:0][7:0] bus_data;`,
    options: [
      '12 bits',
      '32 bits',
      '4 bits',
      '28 bits'
    ],
    correctIndex: 1,
    explanation: '4 packed bytes: 4 * 8 = 32 contiguous bits.'
  },
  {
    id: 'q2',
    topicId: 'sv-foundations',
    topicTitle: 'SystemVerilog Data Types',
    difficulty: 'Beginner',
    question: 'Which method returns the total number of bits in any packed or unpacked SystemVerilog variable/struct?',
    codeSnippet: `typedef struct packed { logic [7:0] a, b; } pair_t;\npair_t p;\n// What returns 16?`,
    options: [
      '$length(p)',
      '$bits(p)',
      '$sizeof(p)',
      'p.size()'
    ],
    correctIndex: 1,
    explanation: '$bits(p) is the standard system function returning the bit-width of any variable or type.'
  },
  {
    id: 'q3',
    topicId: 'sv-rtl-modeling',
    topicTitle: 'RTL Modeling',
    difficulty: 'Beginner',
    question: 'Why should always_comb be used instead of always @(*) for combinational logic?',
    options: [
      'always_comb runs faster in hardware after synthesis',
      'always_comb triggers automatically at time zero and enforces combinational intent',
      'always_comb allows non-blocking <= assignments only',
      'always_comb only works with clock inputs'
    ],
    correctIndex: 1,
    explanation: 'always_comb automatically triggers at time zero to avoid uninitialized glitches and triggers compiler errors if latches are inferred.'
  },
  {
    id: 'q4',
    topicId: 'sv-oop-verification',
    topicTitle: 'OOP for Verification',
    difficulty: 'Intermediate',
    question: 'What is the output of the following polymorphic method call?',
    codeSnippet: `class Parent;\n  virtual function void whoami(); $display("Parent"); endfunction\nendclass\nclass Child extends Parent;\n  function void whoami(); $display("Child"); endfunction\nendclass\n\nParent p = Child::new();\np.whoami();`,
    options: [
      'Parent',
      'Child',
      'Compilation Error',
      'null pointer exception'
    ],
    correctIndex: 1,
    explanation: 'Because whoami() is declared virtual in the base class Parent, dynamic dispatch resolves to Child at runtime.'
  },
  {
    id: 'q5',
    topicId: 'sv-constrained-random',
    topicTitle: 'Constrained Randomization',
    difficulty: 'Intermediate',
    question: 'Which operator specifies weighted distribution values inside a constraint block?',
    codeSnippet: `constraint c_dist {\n  len dist { 0 := 10, [1:10] :/ 90 };\n}`,
    options: [
      'weight',
      'dist',
      'prob',
      'ratio'
    ],
    correctIndex: 1,
    explanation: 'The "dist" keyword defines weighted distributions with := (item weight) and :/ (divided across range).'
  },
  {
    id: 'q6',
    topicId: 'sv-assertions-sva',
    topicTitle: 'SVA Assertions',
    difficulty: 'Advanced',
    question: 'In SVA, what does the non-overlapping implication operator "|=>" mean?',
    codeSnippet: `property p_chk;\n  @(posedge clk) req |=> gnt;\nendproperty`,
    options: [
      'If req is true at clock T, gnt must be true at clock T (same cycle)',
      'If req is true at clock T, gnt must be true at clock T+1 (next cycle)',
      'gnt implies req',
      'req and gnt occur simultaneously'
    ],
    correctIndex: 1,
    explanation: '|=> is non-overlapping implication: antecedent at cycle T implies consequent starts at cycle T+1.'
  },
  {
    id: 'q7',
    topicId: 'sv-uvm-basics',
    topicTitle: 'UVM Architecture',
    difficulty: 'Advanced',
    question: 'Which UVM phase is responsible for constructing the testbench component hierarchy using the factory?',
    options: [
      'connect_phase',
      'build_phase',
      'run_phase',
      'report_phase'
    ],
    correctIndex: 1,
    explanation: 'build_phase executes top-down to instantiate and configure all uvm_component objects via the factory.'
  }
];
