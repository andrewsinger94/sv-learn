import { QuizQuestion } from '../types';

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'q1',
    topicId: 'sv-foundations',
    topicTitle: 'Foundations & Data Types',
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
    topicTitle: 'Foundations & Data Types',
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
