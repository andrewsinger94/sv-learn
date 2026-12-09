import {
  BugExercise,
  Difficulty,
  Exercise,
  FillExercise,
  McqExercise,
  WaveformExercise,
} from '../types';
import { quizQuestions } from './quizzes';

const H = 'hdl-primer';
const V = 'verilog-sequential-core';
const F = 'sv-foundations';
const R = 'sv-rtl-modeling';
const O = 'sv-oop-verification';
const C = 'sv-constrained-random';
const A = 'sv-assertions-sva';
const U = 'sv-uvm-basics';

const mcq = (
  id: string, moduleId: string, difficulty: Difficulty, question: string,
  options: string[], correctIndex: number, explanation: string, codeSnippet?: string,
): McqExercise => ({ type: 'mcq', id, moduleId, difficulty, question, options, correctIndex, explanation, codeSnippet });

const bug = (
  id: string, moduleId: string, difficulty: Difficulty, question: string,
  lines: string[], bugLine: number, explanation: string,
): BugExercise => ({ type: 'bug', id, moduleId, difficulty, question, lines, bugLine, explanation });

const fill = (
  id: string, moduleId: string, difficulty: Difficulty, question: string,
  lines: string[], blanks: string[], chips: string[], explanation: string,
): FillExercise => ({ type: 'fill', id, moduleId, difficulty, question, lines, blanks, chips, explanation });

const wave = (
  id: string, moduleId: string, difficulty: Difficulty, question: string, clock: string[],
  given: { name: string; values: number[] }[], target: { name: string; answer: number[] }, explanation: string,
): WaveformExercise => ({ type: 'waveform', id, moduleId, difficulty, question, clock, given, target, explanation });

const HALF = ['T0', 'T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
const HALF_CLK = { name: 'clk', values: [0, 1, 0, 1, 0, 1, 0, 1] };
const CYCLES = ['C0', 'C1', 'C2', 'C3', 'C4', 'C5'];

const authored: Exercise[] = [
  // ---------- Module 0: Digital Logic & Verilog Primer ----------
  mcq('h-1', H, 'Beginner', "What is 4'b1010 in decimal?", ['5', '12', '10', '15'], 2, '1010 binary = 8 + 2 = 10.'),
  mcq('h-2', H, 'Beginner', 'What is the value of y?', ["1'b0", "1'b1", "4'b1111", "1'bx"], 1,
    'The reduction AND (&) folds all four bits into one bit. 1 & 1 & 1 & 1 = 1.',
    "logic [3:0] a = 4'b1111;\nlogic y;\nassign y = &a;"),
  mcq('h-3', H, 'Beginner', "What is {4'hA, 4'h5}?", ["8'h5A", "8'hAA", "8'hA5", "8'h55"], 2,
    'Concatenation puts the first item in the upper bits: A then 5 gives 8\'hA5.'),
  mcq('h-4', H, 'Beginner', "What is {3{2'b10}}?", ["6'b101010", "6'b111000", "6'b100000", "6'b101101"], 0,
    "Replication repeats 2'b10 three times: 10 10 10."),
  mcq('h-5', H, 'Beginner', "What is x?", ["4'h3", "4'hC", "4'h8", "4'hF"], 1,
    "Bits [7:4] of 8'hC3 are the upper nibble, C.", "logic [7:0] v = 8'hC3;\nlogic [3:0] x = v[7:4];"),
  mcq('h-6', H, 'Beginner', 'Two assign statements appear in a module. Does their order in the file matter?', [
    'Yes, they run top to bottom', 'No, they describe parallel hardware and run concurrently',
    'Only if they use the same clock', 'Only inside initial blocks'], 1,
    'Each assign is a separate piece of hardware, so source order has no effect.'),
  bug('h-7', H, 'Beginner', 'Tap the line that stops this from being a full adder.', [
    'module full_adder(input logic a, b, cin, output logic sum, cout);',
    '  assign sum  = a & b & cin;',
    '  assign cout = (a & b) | (cin & (a ^ b));',
    'endmodule'], 1, 'The sum of a full adder is the XOR of the three inputs: a ^ b ^ cin.'),
  bug('h-8', H, 'Intermediate', 'Tap the line where outputs are wired to the wrong signals.', [
    'full_adder fa0 (.a(a[0]), .b(b[0]), .cin(cin), .sum(sum[0]), .cout(c1));',
    'full_adder fa1 (.a(a[1]), .b(b[1]), .cin(c1),  .sum(c2),     .cout(sum[1]));'], 1,
    'sum and cout are swapped: .sum should drive sum[1] and .cout should drive the next carry.'),
  fill('h-9', H, 'Beginner', 'Make is_zero high only when every bit of result is 0.',
    ['logic is_zero;', 'assign is_zero = ~({{0}}result);'], ['|'], ['|', '&', '^', '&&'],
    'Reduction OR is 1 if any bit is 1, so ~(|result) is 1 only when all bits are 0.'),
  fill('h-10', H, 'Beginner', 'Declare a hex literal 8 bits wide.',
    ['logic [7:0] byte_val = {{0}}FF;'], ["8'h"], ["8'h", "8'b", "8'd", "'o"],
    "8'h marks an 8-bit hexadecimal number. FF is not a legal binary or decimal digit string."),

  // ---------- Module 1: Sequential Logic & Verilog Core ----------
  mcq('v-1', V, 'Beginner', 'Which assignment operator belongs inside always_comb?', ['<=', '=', '=>', '->'], 1,
    'Combinational logic uses blocking assignments (=). Non-blocking (<=) is for clocked logic.'),
  mcq('v-2', V, 'Beginner', 'Which sensitivity list gives an asynchronous active-low reset?', [
    '@(posedge clk or posedge rst_n)', '@(posedge clk)', '@(posedge clk or negedge rst_n)', '@(negedge clk)'], 2,
    'Active-low reset asserts on the falling edge of rst_n, so negedge rst_n goes in the list.'),
  mcq('v-3', V, 'Intermediate', 'In a Moore FSM, what do the outputs depend on?', [
    'State and inputs', 'State only', 'Inputs only', 'The clock period'], 1,
    'Moore output = f(state). Mealy output = f(state, input).'),
  mcq('v-4', V, 'Intermediate', 'Why add a default branch to an FSM case statement?', [
    'It makes the clock faster', 'It covers illegal states and prevents inferred latches',
    'It is required for enums', 'It enables non-blocking assignments'], 1,
    'default assigns next_state for any unlisted state, avoiding latches and recovering from illegal values.'),
  mcq('v-5', V, 'Beginner', "With `timescale 1ns/1ps, what is the clock period?", ['5 ns', '10 ns', '20 ns', '2.5 ns'], 1,
    'The clock toggles every 5 ns, so one full period is 10 ns (100 MHz).', 'always #5 clk = ~clk;'),
  mcq('v-6', V, 'Beginner', 'Which system task ends a simulation?', ['$stop_all', '$end', '$finish', '$exit'], 2,
    '$finish terminates the simulation.'),
  bug('v-7', V, 'Intermediate', 'Tap the line that breaks the flip-flop chain.', [
    'always_ff @(posedge clk) begin', '  q1 <= d;', '  q2 = q1;', 'end'], 2,
    "Blocking assignment in a clocked block: q2 would take q1's NEW value, collapsing two flops into one."),
  bug('v-8', V, 'Intermediate', 'Tap the line with the reset polarity bug.', [
    'always_ff @(posedge clk or negedge rst_n) begin', '  if (rst_n)', '    q <= 1\'b0;', '  else', '    q <= d;', 'end'], 1,
    'rst_n is active-low, so reset when !rst_n. As written, q clears while reset is NOT asserted.'),
  fill('v-9', V, 'Beginner', 'Complete the sensitivity list for a rising clock and falling reset.',
    ['always_ff @({{0}} clk or {{1}} rst_n)'], ['posedge', 'negedge'], ['posedge', 'negedge', 'level', 'edge'],
    'posedge clk for the clock, negedge rst_n for an active-low asynchronous reset.'),
  fill('v-10', V, 'Beginner', 'Generate a clock that toggles every 5 time units.',
    ['always #5 clk = {{0}}clk;'], ['~'], ['~', '+', '&', '#'], '~clk inverts the bit each time, so the clock toggles.'),
  fill('v-11', V, 'Intermediate', 'Complete the state register of a 2-process FSM.',
    ['always_ff @(posedge clk or negedge rst_n)', '  if (!rst_n) state <= IDLE;', '  else        state <= {{0}};'],
    ['next_state'], ['next_state', 'state', 'IDLE', 'rst_n'],
    'The register loads the combinational next-state value on each clock edge.'),
  wave('v-12', V, 'Beginner', 'D flip-flop (no reset, q starts at 0). Tap q to match the clock edges.', HALF,
    [HALF_CLK, { name: 'd', values: [0, 0, 1, 1, 0, 0, 1, 1] }], { name: 'q', answer: [0, 0, 0, 1, 1, 0, 0, 1] },
    'q copies d only at rising edges (T1, T3, T5, T7) and holds in between.'),
  wave('v-13', V, 'Intermediate', 'Two flops in a chain using <=. Tap q2 (q1 is given).', HALF,
    [HALF_CLK, { name: 'd', values: [1, 1, 1, 1, 0, 0, 0, 0] }, { name: 'q1', values: [0, 1, 1, 1, 1, 0, 0, 0] }],
    { name: 'q2', answer: [0, 0, 0, 1, 1, 1, 1, 0] },
    'q2 samples the OLD value of q1 at each edge, so it follows q1 one clock later.'),
  wave('v-14', V, 'Intermediate', 'Moore rising-edge detector. Tap the moore pulse.', CYCLES,
    [{ name: 'sig', values: [0, 0, 1, 1, 1, 0] }], { name: 'moore', answer: [0, 0, 0, 1, 0, 0] },
    'Moore outputs come from the state register, so the pulse appears one cycle after sig rises.'),
  wave('v-15', V, 'Intermediate', 'Mealy rising-edge detector. Tap the mealy pulse.', CYCLES,
    [{ name: 'sig', values: [0, 0, 1, 1, 1, 0] }], { name: 'mealy', answer: [0, 0, 1, 0, 0, 0] },
    'Mealy output uses state AND input, so it pulses in the same cycle sig rises.'),

  // ---------- Module 2: SystemVerilog Data Types ----------
  mcq('f-1', F, 'Beginner', 'Which of these is a 2-state type?', ['logic', 'wire', 'reg', 'bit'], 3,
    'bit holds only 0 or 1. logic, wire and reg are 4-state (0, 1, X, Z).'),
  mcq('f-2', F, 'Beginner', 'What does this print?', ['0', '4', '8', 'x'], 1,
    'new[4] allocates four elements, so size() is 4.', 'int a[];\ninitial begin\n  a = new[4];\n  $display("%0d", a.size());\nend'),
  mcq('f-3', F, 'Beginner', 'Which declares a queue of ints?', ['int q[];', 'int q[$];', 'int q{};', 'queue int q;'], 1,
    '[$] is the queue syntax.'),
  mcq('f-4', F, 'Beginner', 'How many bits does this packed struct occupy?', ['8', '11', '12', '16'], 2, '4 + 8 = 12 bits.',
    'typedef struct packed {\n  logic [3:0] a;\n  logic [7:0] b;\n} t;'),
  mcq('f-5', F, 'Intermediate', 'What is the default base type of an enum with no explicit type?', ['bit', 'logic', 'int', 'byte'], 2,
    'Enums default to int. Specify enum logic [N:0] for synthesizable state encodings.'),
  mcq('f-6', F, 'Intermediate', 'Which kind of array can be sliced like a bit vector, e.g. x[7:4]?', [
    'Unpacked array', 'Packed array', 'Dynamic array', 'Associative array'], 1,
    'Packed arrays are contiguous bit vectors. Unpacked arrays are collections of elements.'),
  bug('f-7', F, 'Beginner', 'Tap the line that fails at runtime.', [
    'int arr[];', 'initial begin', '  arr[0] = 5;', 'end'], 2,
    'A dynamic array has size 0 until you call new[]. Writing arr[0] before allocating is out of range.'),
  bug('f-8', F, 'Intermediate', 'Tap the line that is wrong.', [
    'typedef enum logic [1:0] {', '  IDLE, RUN, DONE, ERR, HALT', '} state_e;'], 1,
    'Two bits only encode 4 values, but five names are listed. Widen to logic [2:0].'),
  fill('f-9', F, 'Beginner', 'Make this struct a single contiguous bit vector.',
    ['typedef struct {{0}} { logic [3:0] a; logic [3:0] b; } byte_t;'], ['packed'], ['packed', 'unpacked', 'virtual', 'static'],
    'packed places members contiguously, so the struct can be assigned like a vector.'),
  fill('f-10', F, 'Beginner', 'Declare a queue of ints.', ['int q[{{0}}];'], ['$'], ['$', '*', '&', '@'],
    'q[$] is a queue that grows and shrinks at runtime.'),

  // ---------- Module 3: SystemVerilog RTL Modeling ----------
  mcq('r-1', R, 'Beginner', 'Which block is for an intentional latch?', ['always_comb', 'always_ff', 'always_latch', 'initial'], 2,
    'always_latch states latch intent explicitly so tools do not warn.'),
  mcq('r-2', R, 'Beginner', 'What does a modport define?', [
    'A clock frequency', 'Signal directions from one user\'s point of view', 'A memory size', 'A class hierarchy'], 1,
    'Modports give master, slave or monitor modules their own input/output view of the interface.'),
  mcq('r-3', R, 'Intermediate', 'What does `unique case` tell the tool?', [
    'Exactly one branch should match; warn otherwise', 'Cases may overlap freely',
    'Cases run in parallel threads', 'Only the default branch is used'], 0,
    'unique case reports a violation if no branch or more than one branch matches.'),
  mcq('r-4', R, 'Intermediate', 'An always_comb has an if with no else, so the output is not assigned on every path. What is inferred?', [
    'A flip-flop', 'A latch', 'A multiplexer', 'Nothing'], 1,
    'Unassigned paths keep the old value, which requires memory: a latch.'),
  mcq('r-5', R, 'Intermediate', 'What does `.*` do in an instance port list?', [
    'Connects all ports by position', 'Connects ports to same-named signals', 'Disconnects unused ports', 'Imports a package'], 1,
    'Implicit named connection: every port connects to a signal of the same name.'),
  mcq('r-6', R, 'Beginner', 'Which block runs once at time 0 and is used mainly in testbenches?', ['always_ff', 'initial', 'always_comb', 'assign'], 1,
    'initial executes once at the start of simulation.'),
  bug('r-7', R, 'Intermediate', 'Tap the line that violates always_comb style.', [
    'always_comb begin', '  y <= a & b;', 'end'], 1,
    'Combinational logic uses blocking assignments (=). Non-blocking is for clocked blocks.'),
  fill('r-8', R, 'Beginner', 'Complete the procedural block type for a flip-flop.',
    ['always_{{0}} @(posedge clk) q <= d;'], ['ff'], ['ff', 'comb', 'latch', 'seq'], 'always_ff declares sequential, clocked logic.'),
  fill('r-9', R, 'Intermediate', 'Complete the modport so the master receives ready.',
    ['modport master (output valid, data, {{0}} ready);'], ['input'], ['input', 'output', 'inout', 'ref'],
    'From the master\'s view, ready is driven by the slave, so it is an input.'),

  // ---------- Module 4: OOP for Verification ----------
  mcq('o-1', O, 'Intermediate', 'What is pkt.addr after this runs?', ['0', '5', 'x', 'Error'], 1,
    'p2 = p copies the handle, not the object. Both handles point at the same object.',
    'packet p, p2;\ninitial begin\n  p = new();\n  p2 = p;\n  p2.addr = 5;\n  $display("%0d", p.addr);\nend'),
  mcq('o-2', O, 'Intermediate', 'Which keyword calls the parent class version of a method?', ['parent', 'base', 'super', 'this'], 2,
    'super.method() calls the parent implementation.'),
  mcq('o-3', O, 'Intermediate', 'What does $cast(dst, src) return on success?', ['0', '1', 'null', 'The handle'], 1,
    '$cast returns 1 if the cast is legal and 0 if it fails.'),
  mcq('o-4', O, 'Intermediate', 'Which makes an independent shallow copy of an object?', [
    'p2 = p;', 'p2 = new p;', 'p2 = null;', 'p2 = $cast(p);'], 1,
    '`new p` allocates a new object and copies the fields. `p2 = p` only copies the handle.'),
  mcq('o-5', O, 'Beginner', 'What happens when you call a method on a null handle?', [
    'It returns 0', 'A runtime error', 'It auto-creates the object', 'It is ignored'], 1,
    'Dereferencing null is a runtime error. Always call new() first.'),
  mcq('o-6', O, 'Advanced', 'A base handle holds a derived object. The method is NOT virtual. Which version runs?', [
    'Derived', 'Base', 'Both', 'Neither'], 1,
    'Without virtual, the call binds to the handle\'s declared type (the base class).'),
  bug('o-7', O, 'Beginner', 'Tap the line that causes a null dereference.', [
    'packet p;', 'initial begin', '  p.addr = 8;', 'end'], 2, 'p was declared but never constructed with new().'),
  bug('o-8', O, 'Advanced', 'Derived classes will override show(). Tap the line that breaks polymorphism.', [
    'class base_pkt;', '  function void show(); $display("base"); endfunction', 'endclass'], 1,
    'show() must be declared virtual in the base class for derived overrides to be called through base handles.'),
  fill('o-9', O, 'Beginner', 'Declare a class that inherits from base_pkt.',
    ['class error_pkt {{0}} base_pkt;'], ['extends'], ['extends', 'implements', 'inherits', 'derives'], 'SystemVerilog uses extends.'),
  fill('o-10', O, 'Intermediate', 'Safely downcast a base handle to a child handle.',
    ['if (!{{0}}(child_h, base_h)) $error("bad cast");'], ['$cast'], ['$cast', 'cast', '$bits', '$typename'],
    '$cast checks the real object type at runtime and returns 0 on failure.'),

  // ---------- Module 5: Constrained Randomization ----------
  mcq('c-1', C, 'Beginner', 'What does randomize() return when constraints conflict?', ['1', '0', 'x', 'null'], 1,
    'It returns 0 on failure. Always check the result.'),
  mcq('c-2', C, 'Beginner', 'Which values can x take?', ['2, 3, 4', '1, 2, 3, 4, 5', '1 and 5 only', '2 through 5'], 1,
    'inside {[1:5]} is an inclusive range.', 'rand bit [3:0] x;\nconstraint c { x inside {[1:5]}; }'),
  mcq('c-3', C, 'Intermediate', 'What is the probability that x is 1?', ['25%', '50%', '75%', '100%'], 2,
    'Weights 1 and 3 give 3/(1+3) = 75% for the value 1.', 'rand bit x;\nconstraint c { x dist { 0 := 1, 1 := 3 }; }'),
  mcq('c-4', C, 'Advanced', 'What does `solve a before b` change?', [
    'Which values are legal', 'The probability distribution, not legality', 'The evaluation order in time', 'Nothing at all'], 1,
    'It biases the solver\'s choice order and distribution but never changes the legal solution set.'),
  mcq('c-5', C, 'Intermediate', 'A 2-bit randc variable is randomized repeatedly. How many calls before any value repeats?', [
    '2', '3', '4', '8'], 2, 'randc cycles through all 4 values in random order before repeating.'),
  mcq('c-6', C, 'Intermediate', 'How do you stop one variable from being randomized?', [
    'v.rand_mode(0)', 'v.stop()', 'delete v', 'v = null'], 0, 'rand_mode(0) disables randomization of that variable.'),
  bug('c-7', C, 'Beginner', 'Tap the line that stops v from being randomized.', [
    'class t;', '  bit [7:0] v;', '  constraint c { v > 5; }', 'endclass'], 1,
    'v needs the rand keyword. Without it, randomize() leaves it unchanged.'),
  bug('c-8', C, 'Beginner', 'Tap the line with the syntax error.', [
    'constraint c_addr {', '  addr inside {[0:255]}', '  addr % 4 == 0;', '}'], 1, 'Every constraint expression ends with a semicolon.'),
  fill('c-9', C, 'Beginner', 'Declare a variable that is uniformly random (repeats allowed).',
    ['{{0}} bit [7:0] addr;'], ['rand'], ['rand', 'randc', 'random', 'static'], 'rand allows repeats. randc cycles without repeating.'),
  fill('c-10', C, 'Beginner', 'Constrain addr to a range.', ['addr {{0}} {[0:255]};'], ['inside'], ['inside', 'in', 'within', 'dist'],
    'inside tests membership in a set or range.'),
  fill('c-11', C, 'Beginner', 'Call the solver and check for failure.', ['if (!tr.{{0}}()) $error("fail");'], ['randomize'],
    ['randomize', 'rand', 'random', 'generate'], 'randomize() invokes the constraint solver.'),

  // ---------- Module 6: SVA ----------
  mcq('a-1', A, 'Beginner', 'What does ##2 mean in a sequence?', ['Wait 2 ns', 'Wait 2 clock cycles', 'Repeat twice', 'Delay by 2 states'], 1,
    '##N is a delay of N clock cycles of the assertion clock.'),
  mcq('a-2', A, 'Intermediate', 'What is the purpose of disable iff (!rst_n)?', [
    'Disable the clock', 'Do not evaluate the property during reset', 'Make the check combinational', 'Force failure'], 1,
    'It aborts and suppresses checking while reset is active.'),
  mcq('a-3', A, 'Beginner', 'When is $rose(x) true?', ['x is 1', 'x went from 0 to 1 at this clock', 'x is stable', 'x changed at all'], 1,
    '$rose compares the sampled value now to the value one clock ago.'),
  mcq('a-4', A, 'Intermediate', 'When does this assertion pass?', [
    'ack is high in the same cycle as req', 'ack arrives 1 to 3 cycles after req', 'ack arrives exactly 3 cycles after req', 'ack never arrives'], 1,
    '|-> starts the consequent in the same cycle, then ##[1:3] allows a delay of 1 to 3 cycles.',
    'req |-> ##[1:3] ack;'),
  mcq('a-5', A, 'Intermediate', 'What is the difference between an immediate and a concurrent assertion?', [
    'Concurrent assertions are clocked and sampled; immediate ones evaluate when executed',
    'No difference', 'Immediate assertions need a clock', 'Concurrent assertions only work in classes'], 0,
    'Immediate assertions run like a procedural statement. Concurrent assertions are clock-sampled temporal checks.'),
  mcq('a-6', A, 'Advanced', 'When is a property that uses |-> vacuously true?', [
    'When the antecedent never matches', 'When the consequent fails', 'Never', 'When reset is high'], 0,
    'If the antecedent does not match, there is nothing to check, so it passes vacuously.'),
  bug('a-7', A, 'Intermediate', 'Spec: ack must arrive the cycle AFTER req. Tap the wrong line.', [
    'property p_ack;', '  @(posedge clk) req |-> ack;', 'endproperty'], 1, 'Use |=> for the next cycle. |-> checks the same cycle.'),
  bug('a-8', A, 'Intermediate', 'Spec: ignore this check during reset. Tap the line that needs the fix.', [
    'property p_ack;', '  @(posedge clk) req |=> ack;', 'endproperty'], 1, 'Add disable iff (!rst_n) after the clocking event.'),
  fill('a-9', A, 'Beginner', 'ack must be high the cycle after req.', ['req {{0}} ack;'], ['|=>'], ['|=>', '|->', '##1', '&&'],
    '|=> is non-overlapping implication.'),
  fill('a-10', A, 'Intermediate', 'Ignore the check during reset.', ['@(posedge clk) {{0}} iff (!rst_n) req |=> ack;'],
    ['disable'], ['disable', 'enable', 'if', 'while'], 'disable iff aborts evaluation while its condition is true.'),
  wave('a-11', A, 'Intermediate', 'For req |=> ack, tap the ack that satisfies the property exactly.', ['C0', 'C1', 'C2', 'C3', 'C4', 'C5'],
    [{ name: 'req', values: [0, 1, 0, 0, 1, 0] }], { name: 'ack', answer: [0, 0, 1, 0, 0, 1] },
    'Each req at cycle N requires ack at cycle N+1 (C2 and C5).'),

  // ---------- Module 7: UVM ----------
  mcq('u-1', U, 'Beginner', 'Which phase connects TLM ports between components?', ['build_phase', 'connect_phase', 'run_phase', 'report_phase'], 1,
    'connect_phase runs after build_phase and wires ports to exports.'),
  mcq('u-2', U, 'Beginner', 'How does a driver get transactions?', [
    'Directly from the DUT', 'Through seq_item_port from the sequencer', 'From the scoreboard', 'From the factory'], 1,
    'The driver pulls items from the sequencer via seq_item_port.'),
  mcq('u-3', U, 'Intermediate', 'What does raising an objection do in run_phase?', [
    'Aborts the test', 'Keeps the phase alive until dropped', 'Flushes the factory', 'Starts a new sequence'], 1,
    'run_phase ends when all objections are dropped. Raise one to keep the test running.'),
  mcq('u-4', U, 'Beginner', 'What does a UVM monitor do?', [
    'Drives pins', 'Observes pins and publishes transactions', 'Generates random items', 'Controls phases'], 1,
    'Monitors are passive observers.'),
  mcq('u-5', U, 'Intermediate', 'What is uvm_config_db commonly used for?', [
    'Storing simulation waves', 'Passing handles like virtual interfaces and settings down the hierarchy', 'Compiling code', 'Randomizing items'], 1,
    'It shares configuration and virtual interface handles between the test and components.'),
  mcq('u-6', U, 'Beginner', 'Which UVM class is the transaction data unit?', ['uvm_driver', 'uvm_monitor', 'uvm_sequence_item', 'uvm_env'], 2,
    'uvm_sequence_item holds the fields of one transaction.'),
  bug('u-7', U, 'Intermediate', 'Tap the line that prevents factory overrides.', [
    'function void build_phase(uvm_phase phase);', '  super.build_phase(phase);',
    '  drv = my_driver::new("drv", this);', 'endfunction'], 2, 'Use my_driver::type_id::create so the factory can substitute types.'),
  bug('u-8', U, 'Advanced', 'Tap the line with the wrong kind of method.', [
    'class my_drv extends uvm_driver #(my_txn);', '  virtual function void run_phase(uvm_phase phase);', '  endfunction', 'endclass'], 1,
    'run_phase consumes time, so it must be a virtual task, not a function.'),
  fill('u-9', U, 'Beginner', 'Register a component with the factory.', ['`uvm_{{0}}_utils(my_driver)'], ['component'],
    ['component', 'object', 'class', 'factory'], 'Components use `uvm_component_utils. Objects use `uvm_object_utils.'),
  fill('u-10', U, 'Intermediate', 'Create a component through the factory.', ['drv = my_driver::type_id::{{0}}("drv", this);'],
    ['create'], ['create', 'new', 'alloc', 'build'], 'type_id::create goes through the factory.'),
  fill('u-11', U, 'Intermediate', 'Fetch the next item in a driver.', ['seq_item_port.{{0}}(req);'], ['get_next_item'],
    ['get_next_item', 'put', 'read', 'get_item'], 'get_next_item blocks until the sequencer provides an item.'),
];

const legacyQuiz: Exercise[] = quizQuestions.map((q) => ({
  type: 'mcq',
  id: `quiz-${q.id}`,
  moduleId: q.topicId,
  difficulty: q.difficulty,
  question: q.question,
  codeSnippet: q.codeSnippet,
  options: q.options,
  correctIndex: q.correctIndex,
  explanation: q.explanation,
}));

export const exercises: Exercise[] = [...authored, ...legacyQuiz];
