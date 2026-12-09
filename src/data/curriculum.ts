import { Module } from '../types';

export const modules: Module[] = [
  {
    id: 'hdl-primer',
    category: 'hdl_fundamentals',
    title: '0. Digital Logic & Verilog Primer',
    description: 'Learn to think in hardware. Master HDL concurrency, number representation, continuous assignments, and modular hierarchy from scratch.',
    icon: 'hardware-chip-outline',
    color: '#38BDF8',
    lessons: [
      {
        id: 'thinking-in-hardware',
        moduleId: 'hdl-primer',
        title: 'Thinking in Hardware vs Software',
        subtitle: 'Why an HDL describes physical circuits, not sequential CPU instructions',
        durationMinutes: 8,
        difficulty: 'Beginner',
        sections: [
          {
            id: 'hdl-concept',
            title: 'What is a Hardware Description Language (HDL)?',
            explanation: `In standard programming languages (C++, Python, Java), a single CPU executes lines of code one after another (sequential execution).

In an HDL like Verilog or SystemVerilog, you are describing physical electronic circuits built from logic gates and wires. Every module and statement you write exists simultaneously in silicon.

- Concurrency: Multiple blocks of hardware run at the exact same physical instant in parallel.
- Synthesis: The process where a compiler transforms your Verilog code into physical logic gates (AND, OR, NOT, Flip-Flops).
- Simulation Time: Virtual time measured in nanoseconds (ns) or picoseconds (ps) using simulated clock ticks.`,
            codeSnippet: `// In hardware, these two wires update at the EXACT SAME INSTANT:
assign sum  = a ^ b;  // XOR gate
assign cout = a & b;  // AND gate`,
            codeCaption: 'Two continuous assignments representing parallel logic gates in silicon',
            keyTakeaways: [
              "Verilog code describes physical spatial hardware, not sequential CPU memory instructions.",
              "All 'assign' statements and procedural blocks run in parallel at all times."
            ]
          },
          {
            id: 'number-literals',
            title: 'Number Literals & Bit Vectors',
            explanation: `Digital hardware operates on binary wires (0 and 1). Verilog specifies number literals using the format: <size_in_bits>'<base><value>

Bases: 'b (binary), 'h (hexadecimal), 'd (decimal), 'o (octal).

You can slice bit vectors using [MSB:LSB] and group signals using concatenation {a, b} or replication {N{bit}}.`,
            codeSnippet: `// 4-bit binary literal (value 10)
logic [3:0] bin_val = 4'b1010;

// 8-bit hex literal (value 255)
logic [7:0] hex_byte = 8'hFF;

// Slicing: Extract the upper nibble (bits 7 to 4)
logic [3:0] upper_nibble = hex_byte[7:4];

// Concatenation: Glue two 4-bit signals into an 8-bit bus
logic [7:0] full_byte = {upper_nibble, bin_val};

// Replication: Repeat 1'b0 four times -> 4'b0000
logic [3:0] clear_reg = {4{1'b0}};`,
            codeCaption: 'Verilog literal notation, slicing, concatenation, and replication',
            keyTakeaways: [
              "Always specify explicit bit-widths (e.g. 8'hA5 rather than 'hA5) to prevent accidental truncation.",
              "Concatenation {A, B} allows assembling packets, buses, and arithmetic operands."
            ]
          }
        ],
        summary: "HDLs model concurrent physical logic gates rather than sequential CPU steps. Literal format <width>'<base><value> ensures precise bit-width control in hardware.",
        quickCheckQuestion: {
          question: "What is the result of the concatenation expression: {2'b10, {2{1'b1}}} ?",
          options: [
            "4'b1011",
            "4'b1000",
            "4'b1110",
            "4'b1010"
          ],
          correctIndex: 0,
          explanation: "{2{1'b1}} replicates 1'b1 twice to create 2'b11. Concatenating with 2'b10 yields 4'b1011."
        }
      },
      {
        id: 'modules-and-hierarchy',
        moduleId: 'hdl-primer',
        title: 'Modules, Ports, & Hierarchy',
        subtitle: 'Building complex chips out of modular hardware Lego bricks',
        durationMinutes: 9,
        difficulty: 'Beginner',
        sections: [
          {
            id: 'module-def',
            title: 'Module Declaration & Ports',
            explanation: `A 'module' is the fundamental building block of digital design. It defines:
1. Ports: Inputs (signals entering), Outputs (signals leaving), and Inouts (bidirectional pins).
2. Internal Logic: Continuous assignments, registers, sub-module instances, and state machines.`,
            codeSnippet: `// 1-bit Full Adder module
module full_adder (
  input  logic a,
  input  logic b,
  input  logic cin,
  output logic sum,
  output logic cout
);
  assign sum  = a ^ b ^ cin;
  assign cout = (a & b) | (cin & (a ^ b));
endmodule`,
            codeCaption: 'Full adder module with explicit port directions',
            keyTakeaways: [
              "Modules encapsulate hardware functionality behind clean port interfaces.",
              "Use ANSI-style port declarations (input/output inside port list) for clean readability."
            ]
          },
          {
            id: 'module-instantiation',
            title: 'Instantiating Sub-Modules (Named Port Mapping)',
            explanation: `To build larger systems (e.g., a 4-bit Ripple Carry Adder), you instantiate multiple sub-modules and connect them with internal wires.

Always use named port connections: .module_port(local_signal) rather than positional ordering to prevent catastrophic wiring bugs.`,
            codeSnippet: `module adder4 (
  input  logic [3:0] a, b,
  input  logic       cin,
  output logic [3:0] sum,
  output logic       cout
);
  // Internal carry wires between adder stages
  logic c1, c2, c3;

  // Named port instantiation: .port_name(wire_connected)
  full_adder fa0 (.a(a[0]), .b(b[0]), .cin(cin), .sum(sum[0]), .cout(c1));
  full_adder fa1 (.a(a[1]), .b(b[1]), .cin(c1),  .sum(sum[1]), .cout(c2));
  full_adder fa2 (.a(a[2]), .b(b[2]), .cin(c2),  .sum(sum[2]), .cout(c3));
  full_adder fa3 (.a(a[3]), .b(b[3]), .cin(c3),  .sum(sum[3]), .cout(cout));
endmodule`,
            codeCaption: '4-bit adder built by instantiating four 1-bit full adders',
            keyTakeaways: [
              "Named port mapping (.port(wire)) is mandatory in professional RTL design.",
              "Internal logic wires transport signals between hierarchical module instances."
            ]
          }
        ],
        summary: "Modules are the reusable building blocks of digital chips. Connecting sub-modules via named port mapping creates hierarchical, scalable hardware.",
        quickCheckQuestion: {
          question: "Why is named port mapping (.port_name(net)) preferred over positional mapping?",
          options: [
            "It runs faster during logic synthesis",
            "It prevents silent wiring errors when port order changes or is misunderstood",
            "It is required by the Verilog compiler",
            "It reduces the gate count of the design"
          ],
          correctIndex: 1,
          explanation: "Named port mapping explicitly binds signals to ports by name, making it immune to port ordering mistakes."
        }
      },
      {
        id: 'combinational-logic-assign',
        moduleId: 'hdl-primer',
        title: 'Combinational Logic & Continuous Assignment',
        subtitle: 'Designing multiplexers, decoders, ALUs, and bitwise circuits',
        durationMinutes: 9,
        difficulty: 'Beginner',
        sections: [
          {
            id: 'continuous-assign',
            title: 'The assign Statement',
            explanation: `Combinational logic outputs depend SOLELY on their current inputs (no memory or clock).

The 'assign' keyword drives a wire continuously. Whenever any input signal on the right-hand side changes, the output wire updates immediately after gate propagation delay.`,
            codeSnippet: `module alu_comb (
  input  logic [3:0] a, b,
  input  logic [1:0] op,
  output logic [3:0] result,
  output logic       is_zero
);
  // Conditional ternary multiplexer
  assign result = (op == 2'b00) ? (a + b) :
                  (op == 2'b01) ? (a - b) :
                  (op == 2'b10) ? (a & b) : (a ^ b);

  // Reduction operator: NOR of all bits in result
  assign is_zero = ~(|result); // 1 if all bits of result are 0
endmodule`,
            codeCaption: 'Combinational ALU with conditional operator and reduction NOR',
            keyTakeaways: [
              "Combinational circuits have no memory; changes on inputs propagate immediately to outputs.",
              "Use the ternary operator (cond ? val1 : val2) for clean, synthesizable multiplexers.",
              "Reduction operators (&bus, |bus, ^bus) fold an entire vector into a single bit."
            ]
          }
        ],
        summary: "Continuous assignments model pure combinational logic gates where output nets instantly reflect input changes without clocking.",
        quickCheckQuestion: {
          question: "What is the value of the unary reduction OR operation: |(4'b0010) ?",
          options: ["1'b0", "1'b1", "4'b0010", "4'b1111"],
          correctIndex: 1,
          explanation: "The reduction OR (|) computes 0 | 0 | 1 | 0, which evaluates to single-bit 1'b1."
        }
      }
    ]
  },
  {
    id: 'verilog-sequential-core',
    category: 'verilog_core',
    title: '1. Sequential Logic & Verilog Core',
    description: 'Master clock edges, flip-flops, blocking vs non-blocking assignments, FSMs, and parameterized hardware.',
    icon: 'timer-outline',
    color: '#06B6D4',
    lessons: [
      {
        id: 'flip-flops-and-clocks',
        moduleId: 'verilog-sequential-core',
        title: 'Flip-Flops, Clocks, & Resets',
        subtitle: 'Storing state across clock cycles with D flip-flops',
        durationMinutes: 10,
        difficulty: 'Beginner',
        sections: [
          {
            id: 'd-flip-flop',
            title: 'D Flip-Flop & Edge Triggering',
            explanation: `Sequential logic has memory. A D Flip-Flop samples its input data 'D' on the rising edge of the clock (posedge clk) and holds that value at output 'Q' until the next clock tick.

Resets ensure the chip starts in a known, safe state at power-up:
- Asynchronous Reset: Forces output immediately, regardless of clock state (most common in ASIC/SoCs).
- Synchronous Reset: Only resets on the rising edge of the clock.`,
            codeSnippet: `module d_flip_flop (
  input  logic clk,
  input  logic rst_n, // active-low reset
  input  logic d,
  output logic q
);
  // Asynchronous active-low reset
  always_ff @(posedge clk or negedge rst_n) begin
    if (!rst_n) begin
      q <= 1'b0; // Reset state
    end else begin
      q <= d;    // Sample D on clock edge
    end
  end
endmodule`,
            codeCaption: 'Standard D Flip-Flop with asynchronous active-low reset',
            timingDiagram: {
              clock: ['T0', 'T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'],
              signals: [
                { name: 'clk',   values: [0, 1, 0, 1, 0, 1, 0, 1] },
                { name: 'rst_n', values: [0, 0, 1, 1, 1, 1, 1, 1] },
                { name: 'd',     values: [1, 1, 1, 1, 0, 0, 1, 1] },
                { name: 'q',     values: [0, 0, 0, 1, 1, 0, 0, 1] }
              ],
              annotation: 'Rising edges are at T1, T3, T5, T7 (d is stable around each edge). T1: rst_n=0 so q stays 0 even though d=1. T3: edge samples d=1 -> q=1. T5: edge samples d=0 -> q=0. T7: edge samples d=1 -> q=1. Between edges q holds its value, even when d changes (T4, T6).'
            },
            keyTakeaways: [
              "Clocked logic only samples values at the precise moment of 'posedge clk'.",
              "Active-low reset ('rst_n') is the industry standard naming convention in ASIC/FPGA."
            ]
          }
        ],
        summary: "Flip-flops store digital state on clock edges. Resets initialize state at startup, enabling synchronized multi-cycle operations.",
        quickCheckQuestion: {
          question: "When does an asynchronous active-low reset (!rst_n) take effect?",
          options: [
            "Only on the next rising clock edge",
            "Immediately at the exact moment rst_n goes low, without waiting for a clock edge",
            "Only after simulation time advances 10ns",
            "Only on the falling edge of the clock"
          ],
          correctIndex: 1,
          explanation: "Because 'negedge rst_n' is in the sensitivity list, the reset triggers immediately without waiting for a clock tick."
        }
      },
      {
        id: 'blocking-vs-nonblocking',
        moduleId: 'verilog-sequential-core',
        title: 'The Golden Rule: Blocking (=) vs Non-Blocking (<=)',
        subtitle: 'Preventing race conditions and understanding delta-cycle scheduling',
        durationMinutes: 11,
        difficulty: 'Intermediate',
        sections: [
          {
            id: 'blocking-rule',
            title: 'Blocking (=) vs Non-Blocking (<=) Intuition',
            explanation: `This is the #1 source of bugs for engineers learning Verilog:

1. Blocking (=): Evaluates and updates the variable IMMEDIATELY, blocking the next line until done. Used ONLY for combinational logic.
2. Non-Blocking (<=): Evaluates all right-hand sides first at the clock edge, then updates all left-hand sides simultaneously at the end of the delta step. Used ALWAYS for sequential/clocked logic.

If you use '=' in a clocked block, you accidentally create a shift register or a simulation race condition!`,
            codeSnippet: `// ❌ WRONG: Blocking assignments in clocked logic (Race Condition / Shift Register bug)
always_ff @(posedge clk) begin
  a = in_val;
  b = a; // 'b' immediately gets new 'in_val' instead of old 'a'!
end

// ✅ CORRECT: Non-blocking assignments for parallel register transfer
always_ff @(posedge clk) begin
  a <= in_val;
  b <= a; // 'b' gets previous value of 'a' before clock tick!
end`,
            codeCaption: 'Comparison of blocking vs non-blocking assignments in sequential logic',
            keyTakeaways: [
              "THE GOLDEN RULE: Use '<=' for all sequential/clocked blocks (always_ff).",
              "THE GOLDEN RULE: Use '=' for all combinational blocks (always_comb / assign).",
              "Never mix '=' and '<=' in the same procedural block."
            ]
          }
        ],
        summary: "Non-blocking assignments (<=) schedule simultaneous register updates across clock edges, preventing simulation races and accurately modeling physical flip-flops.",
        quickCheckQuestion: {
          question: "Which assignment operator should ALWAYS be used inside clocked sequential blocks (always_ff)?",
          options: [
            "Blocking assignment: =",
            "Non-blocking assignment: <=",
            "Force assignment: force",
            "Pointer assignment: ->"
          ],
          correctIndex: 1,
          explanation: "Non-blocking assignments (<=) correctly model parallel physical flip-flop clock updates."
        }
      },
      {
        id: 'finite-state-machines',
        moduleId: 'verilog-sequential-core',
        title: 'Finite State Machines (FSM) Design',
        subtitle: 'Moore vs Mealy machines and the industry-standard 2-process template',
        durationMinutes: 12,
        difficulty: 'Intermediate',
        sections: [
          {
            id: 'fsm-architecture',
            title: '2-Process FSM Architecture',
            explanation: `Every digital controller is an FSM. The standard design pattern splits the FSM into two clean blocks:
1. Sequential State Register (always_ff): Advances current_state <= next_state on clock ticks.
2. Combinational Next-State & Output Logic (always_comb): Computes next_state and control outputs based on current_state and inputs.`,
            codeSnippet: `typedef enum logic [1:0] {
  IDLE  = 2'b00,
  READ  = 2'b01,
  WRITE = 2'b10,
  DONE  = 2'b11
} state_e;

state_e state_reg, state_next;

// Process 1: State Register (Sequential)
always_ff @(posedge clk or negedge rst_n) begin
  if (!rst_n) state_reg <= IDLE;
  else        state_reg <= state_next;
end

// Process 2: Next-State Logic (Combinational)
always_comb begin
  state_next = state_reg; // Default: stay in current state
  case (state_reg)
    IDLE:  if (req_start) state_next = READ;
    READ:  if (data_rdy)  state_next = WRITE;
    WRITE: if (tx_done)   state_next = DONE;
    DONE:                 state_next = IDLE;
    default:              state_next = IDLE;
  endcase
end`,
            codeCaption: 'Standard 2-process FSM template with SystemVerilog enums',
            keyTakeaways: [
              "Separating sequential state registers from combinational transition logic prevents latch bugs.",
              "Always provide a 'default' case in state machine decoders to recover from single-event upsets (SEUs)."
            ]
          },
          {
            id: 'fsm-moore-vs-mealy',
            title: 'Moore vs Mealy: Where Does the Output Come From?',
            explanation: `Both machines use the same state register and next-state logic. The ONLY difference is how the outputs are computed:

- Moore machine: outputs are a function of the CURRENT STATE ONLY. Output = f(state). Outputs change only after a clock edge (when the state changes), so they are glitch-free and registered-friendly, but the reaction to an input takes an extra clock cycle.
- Mealy machine: outputs are a function of the CURRENT STATE AND THE CURRENT INPUTS. Output = f(state, input). Outputs can react in the same cycle the input changes, usually with fewer states, but they can glitch if the inputs glitch and they create a combinational path from input to output.

In code: Moore and Mealy have an identical always_ff state register. Only the output logic differs - Moore's output block never references an input; Mealy's output block does.

Example: a rising-edge detector that pulses 'pulse' for one cycle when 'sig' goes from 0 to 1.`,
            codeSnippet: `// ---------- MOORE: output depends on state only ----------
typedef enum logic [1:0] { M_LOW, M_RISE, M_HIGH } moore_e;
moore_e m_state, m_next;

always_ff @(posedge clk or negedge rst_n)
  if (!rst_n) m_state <= M_LOW;
  else        m_state <= m_next;

always_comb begin                       // next-state logic
  m_next = m_state;
  case (m_state)
    M_LOW:  if (sig)  m_next = M_RISE;
    M_RISE: m_next = sig ? M_HIGH : M_LOW;
    M_HIGH: if (!sig) m_next = M_LOW;
    default:          m_next = M_LOW;
  endcase
end

assign pulse_moore = (m_state == M_RISE); // state ONLY -> 3 states needed`,
            codeCaption: 'Moore edge detector: the output block looks at the state register and nothing else',
            keyTakeaways: [
              "Moore: output = f(state). The output logic never references an input signal.",
              "A Moore machine often needs more states, because 'I just saw a rising edge' must itself be a state.",
              "Moore outputs update one clock after the input event."
            ]
          },
          {
            id: 'fsm-mealy-impl',
            title: 'Mealy Implementation & Side-by-Side Timing',
            explanation: `The Mealy version of the same detector needs only two states, because the output can look directly at the input 'sig' while in the LOW state. Compare the timing: the Mealy pulse appears in the SAME cycle that 'sig' rises; the Moore pulse appears one cycle later.`,
            codeSnippet: `// ---------- MEALY: output depends on state AND input ----------
typedef enum logic { L_LOW, L_HIGH } mealy_e;
mealy_e l_state, l_next;

always_ff @(posedge clk or negedge rst_n)   // identical register
  if (!rst_n) l_state <= L_LOW;
  else        l_state <= l_next;

always_comb begin                       // next-state logic
  l_next = sig ? L_HIGH : L_LOW;
end

// Output uses state AND the input 'sig'
assign pulse_mealy = (l_state == L_LOW) && sig;`,
            codeCaption: 'Mealy edge detector: the output expression includes the input sig',
            timingDiagram: {
              clock: ['C0', 'C1', 'C2', 'C3', 'C4', 'C5'],
              signals: [
                { name: 'sig',   values: [0, 0, 1, 1, 1, 0] },
                { name: 'mealy', values: [0, 0, 1, 0, 0, 0] },
                { name: 'moore', values: [0, 0, 0, 1, 0, 0] }
              ],
              annotation: 'Each column is one clock cycle. sig rises in C2. The Mealy output pulses in C2 (same cycle, driven by state+input). The Moore output pulses in C3 (after the state register moves to M_RISE).'
            },
            keyTakeaways: [
              "Mealy: output = f(state, input). The output expression includes an input signal.",
              "Mealy reacts a cycle sooner and often uses fewer states, but input glitches pass straight through to the output.",
              "Choose Moore when you need clean, registered-style outputs; choose Mealy when you need minimum latency.",
              "Only the output logic differs - the always_ff state register is identical in both styles."
            ]
          }
        ],
        summary: "Finite State Machines control chip sequencing. The 2-process architecture isolates the sequential state register from the combinational logic. Moore outputs depend only on state (cleaner, one cycle later); Mealy outputs depend on state and inputs (faster, fewer states, glitch-prone).",
        quickCheckQuestion: {
          question: "Which line is a MEALY output (not Moore)?",
          options: [
            "assign pulse = (state == M_RISE);",
            "assign pulse = (state == L_LOW) && sig;",
            "assign busy = (state != IDLE);",
            "assign done = (state == DONE);"
          ],
          correctIndex: 1,
          explanation: "A Mealy output depends on the current state AND an input (sig). The other options use only the state register, so they are Moore outputs."
        }
      },
      {
        id: 'classic-testbench-basics',
        moduleId: 'verilog-sequential-core',
        title: 'Classic Testbench & Simulation from Scratch',
        subtitle: 'Driving stimulus, generating clocks, and checking DUT outputs',
        durationMinutes: 10,
        difficulty: 'Beginner',
        sections: [
          {
            id: 'testbench-structure',
            title: 'How a Testbench Works',
            explanation: `A testbench is a top-level module with NO input/output ports. It instantiates the Device Under Test (DUT), generates clock and reset waveforms, applies stimulus, and inspects the response.

Key Testbench Constructs:
- initial begin ... end: Runs once at time zero for simulation stimulus.
- #N: Advances simulation time by N time units (e.g. #10 is 10ns delay).
- $display / $monitor: Prints console logs with formatting.
- $finish: Terminates the simulation.`,
            codeSnippet: `\`timescale 1ns/1ps

module tb_counter;
  // Testbench signals
  logic clk = 0;
  logic rst_n;
  logic [3:0] count;

  // 1. Clock Generator: 100MHz clock (10ns period -> toggles every 5ns)
  always #5 clk = ~clk;

  // 2. Instantiate DUT
  counter dut (
    .clk   (clk),
    .rst_n (rst_n),
    .count (count)
  );

  // 3. Stimulus Process
  initial begin
    $display("[%0t] Starting Counter Testbench...", $time);
    rst_n = 0; // Assert reset
    #15;       // Hold reset for 15ns
    rst_n = 1; // Release reset
    $display("[%0t] Reset released, counting...", $time);

    #100;      // Let counter run for 100ns
    $display("[%0t] Final Count = %0d", $time, count);
    $finish;   // Stop simulation
  end
endmodule`,
            codeCaption: 'Complete self-contained Verilog testbench with clock generator and stimulus',
            keyTakeaways: [
              "A testbench has no external I/O ports; it wraps the DUT inside virtual simulation space.",
              "Use 'always #5 clk = ~clk;' to build a continuous simulation clock generator."
            ]
          }
        ],
        summary: "Testbenches wrap hardware modules with virtual clocks, resets, and stimulus vectors, inspecting results using system tasks and timing delays.",
        quickCheckQuestion: {
          question: "What is the purpose of an 'initial' block in a Verilog testbench?",
          options: [
            "It runs continuously on every clock edge",
            "It executes procedural code once starting at time 0 to apply simulation stimulus",
            "It synthesizes into physical logic gates on FPGA",
            "It allocates memory on the heap"
          ],
          correctIndex: 1,
          explanation: "An initial block executes once at time 0, making it the primary vehicle for procedural testbench stimulus and control."
        }
      }
    ]
  },
  {
    id: 'sv-foundations',
    category: 'foundations',
    title: '2. SystemVerilog Data Types',
    description: 'Master 2-state vs 4-state types, packed/unpacked arrays, dynamic arrays, queues, and user-defined types.',
    icon: 'layers-outline',
    color: '#10B981',
    lessons: [
      {
        id: 'data-types-logic',
        moduleId: 'sv-foundations',
        title: '2-State vs 4-State Data Types',
        subtitle: 'Why SV introduced logic, bit, byte, int, and real',
        durationMinutes: 7,
        difficulty: 'Beginner',
        sections: [
          {
            id: 'sec-1',
            title: '4-State vs 2-State Overview',
            explanation: `Classic Verilog uses 4-state values (0, 1, X, Z) for hardware modeling. SystemVerilog adds 2-state data types (0, 1) that simulate significantly faster and consume less memory, making them ideal for high-level testbench verification.

- 4-State Types: logic, reg, wire, integer, time (Default initial value: 'x')
- 2-State Types: bit, byte, shortint, int, longint (Default initial value: '0')`,
            codeSnippet: `// 4-state single bit (default 'x')
logic valid_req;

// 2-state 32-bit signed integer (default 0)
int packet_id = 42;

// 2-state 8-bit unsigned bit vector
bit [7:0] data_byte;

// Floating point
real latency_ns = 12.5;`,
            codeCaption: 'Declaration of common 2-state and 4-state variables',
            keyTakeaways: [
              "Use 'logic' for synthesizable RTL design ports and internal signals.",
              "Use 2-state types (bit, int) for testbenches and transaction items to maximize simulation speed.",
              "'logic' resolves the confusing Verilog distinction between 'reg' and 'wire'."
            ]
          },
          {
            id: 'sec-2',
            title: 'Packed vs Unpacked Arrays',
            explanation: `A packed array represents a contiguous vector of bits in hardware (single word or register). An unpacked array represents a collection of elements (e.g. memories, lookup tables).

- Packed dimensions go BEFORE the variable name: logic [3:0][7:0] bus; (4 bytes = 32 bits contiguous)
- Unpacked dimensions go AFTER the variable name: int table [0:15]; (16 separate integer elements)`,
            codeSnippet: `// 2D Packed: 4 bytes, 32 contiguous bits
logic [3:0][7:0] packed_dword;

// Unpacked Array of packed words: 1024 depth of 32-bit words
logic [31:0] memory [0:1023];

// Dynamic Array (unpacked, sized at runtime)
int dynamic_arr[];

initial begin
  dynamic_arr = new[8]; // allocate 8 elements
  dynamic_arr[0] = 100;
  $display("Size of dynamic array: %0d", dynamic_arr.size());
end`,
            codeCaption: 'Packed vectors, unpacked memory arrays, and dynamic arrays',
            keyTakeaways: [
              "Packed arrays can be treated as single integers for arithmetic and bitwise slicing.",
              "Dynamic arrays and Queues ($) expand at runtime for flexible testbench buffers."
            ]
          }
        ],
        summary: "SystemVerilog 'logic' replaces reg/wire for clean design, while 2-state types (bit, int) accelerate testbenches. Packed arrays model bit vectors; dynamic arrays and queues handle variable test data.",
        quickCheckQuestion: {
          question: "What is the default initial value of a 'logic' variable versus an 'int' variable?",
          options: [
            "logic initializes to '0', int initializes to 'x'",
            "logic initializes to 'x', int initializes to '0'",
            "Both initialize to 'z'",
            "Both initialize to '0'"
          ],
          correctIndex: 1,
          explanation: "4-state types like 'logic' default to unknown ('x'), whereas 2-state types like 'int' default to zero ('0')."
        }
      },
      {
        id: 'structs-and-enums',
        moduleId: 'sv-foundations',
        title: 'Typedefs, Structs, and Enums',
        subtitle: 'Creating clear, strongly typed hardware representations',
        durationMinutes: 8,
        difficulty: 'Beginner',
        sections: [
          {
            id: 'sec-structs',
            title: 'Structures (Packed vs Unpacked)',
            explanation: `Structures group related signals. A 'packed struct' is stored as a single contiguous bit vector, making it directly assignable to hardware buses or protocol headers.`,
            codeSnippet: `typedef struct packed {
  logic [3:0]  pkt_type;
  logic [11:0] length;
  logic [15:0] checksum;
} eth_header_t;

eth_header_t header;

initial begin
  header.pkt_type = 4'hA;
  header.length   = 12'd64;
  header.checksum = 16'hFFFF;
  $display("Total bits in packed struct: %0d", $bits(header)); // 32 bits
end`,
            codeCaption: 'Packed structure representing a 32-bit protocol header',
            keyTakeaways: [
              "Packed structs have a deterministic bit-width ($bits) and can be mapped directly to ports.",
              "Unpacked structs are used when holding mixed testbench data."
            ]
          },
          {
            id: 'sec-enums',
            title: 'Enumerated Types (enum)',
            explanation: `Enums assign meaningful names to state machine values and opcodes, preventing invalid states and enhancing waveform readability.`,
            codeSnippet: `typedef enum logic [1:0] {
  IDLE    = 2'b00,
  FETCH   = 2'b01,
  DECODE  = 2'b10,
  EXECUTE = 2'b11
} fsm_state_e;

fsm_state_e current_state, next_state;

initial begin
  current_state = IDLE;
  $display("Current state name: %s", current_state.name());
end`,
            codeCaption: 'Enumerated FSM state type with .name() method',
            keyTakeaways: [
              "Always specify the base type for synthesis: enum logic [1:0] { ... }",
              "Use .name() in $display and assertions to print readable text instead of raw numbers."
            ]
          }
        ],
        summary: "Typedefs, packed structs, and enums create self-documenting, synthesizable hardware data structures with built-in .name() and $bits() introspection.",
        quickCheckQuestion: {
          question: "Which keyword creates a structure that can be assigned directly as a single bit-vector to a hardware bus?",
          options: [
            "struct unpacked",
            "typedef struct packed",
            "union dynamic",
            "class struct"
          ],
          correctIndex: 1,
          explanation: "A 'typedef struct packed' places members contiguously in memory as a single bit-vector."
        }
      }
    ]
  },
  {
    id: 'sv-rtl-modeling',
    category: 'rtl_modeling',
    title: '3. SystemVerilog RTL Modeling',
    description: 'always_comb, always_ff, always_latch, unique/priority case, and SystemVerilog Interfaces.',
    icon: 'grid-outline',
    color: '#8B5CF6',
    lessons: [
      {
        id: 'specialized-always-blocks',
        moduleId: 'sv-rtl-modeling',
        title: 'always_comb, always_ff, & always_latch',
        subtitle: 'Intent-driven procedural blocks for defect-free synthesis',
        durationMinutes: 9,
        difficulty: 'Beginner',
        sections: [
          {
            id: 'sec-always-blocks',
            title: 'Replacing Verilog always @(*)',
            explanation: `Verilog's generic 'always @(*)' caused simulation-synthesis mismatches and accidental latches. SystemVerilog introduces explicit blocks where compilers enforce design intent:

- always_comb: Combinational logic. Auto-computes sensitivity, evaluates at time zero, and throws warnings if a latch is inferred.
- always_ff @(posedge clk or negedge rst_n): Sequential flip-flops. Disallows blocking assignments and warns if multiple clocks or latches are present.
- always_latch: Explicit level-sensitive latches.`,
            codeSnippet: `// Combinational ALU decoder
always_comb begin
  alu_out = 32'd0;
  case (alu_op)
    2'b00: alu_out = a + b;
    2'b01: alu_out = a - b;
    2'b10: alu_out = a & b;
    default: alu_out = a ^ b;
  endcase
end

// Sequential register with asynchronous active-low reset
always_ff @(posedge clk or negedge rst_n) begin
  if (!rst_n) begin
    q_out <= 32'd0;
  end else if (enable) begin
    q_out <= alu_out;
  end
end`,
            codeCaption: 'Correct use of always_comb and always_ff',
            keyTakeaways: [
              "Always use '=' blocking assignments in always_comb.",
              "Always use '<=' non-blocking assignments in always_ff.",
              "always_comb executes automatically at time 0 to prevent initial glitches."
            ]
          }
        ],
        summary: "Specialized procedural blocks (always_comb, always_ff, always_latch) enforce synthesis intent and prevent simulation-synthesis mismatches.",
        quickCheckQuestion: {
          question: "What is a key difference between always_comb and Verilog's always @(*) ?",
          options: [
            "always_comb uses non-blocking assignments",
            "always_comb automatically triggers once at time zero to initialize outputs",
            "always_comb only works with clock edges",
            "always_comb cannot contain case statements"
          ],
          correctIndex: 1,
          explanation: "always_comb automatically evaluates at time 0, preventing uninitialized state glitches that plagued Verilog always @(*)."
        }
      },
      {
        id: 'sv-interfaces',
        moduleId: 'sv-rtl-modeling',
        title: 'SystemVerilog Interfaces & Modports',
        subtitle: 'Bundling signals, clocking domains, and protocol handshakes',
        durationMinutes: 10,
        difficulty: 'Intermediate',
        sections: [
          {
            id: 'sec-interface-def',
            title: 'Interface Concept & Modports',
            explanation: `An 'interface' bundles interconnect signals into a single named construct. This cleans up top-level netlists and allows sharing protocol logic, assertions, and modports between DUT and Testbench.

Modports define signal directions (input, output) from the viewpoint of master, slave, or monitor.`,
            codeSnippet: `interface bus_if(input logic clk, input logic rst_n);
  logic        valid;
  logic        ready;
  logic [31:0] data;

  // Master viewpoint
  modport master (
    input  clk, rst_n, ready,
    output valid, data
  );

  // Slave viewpoint
  modport slave (
    input  clk, rst_n, valid, data,
    output ready
  );
endinterface

// Module using interface modport
module master_agent (
  bus_if.master bus
);
  always_ff @(posedge bus.clk or negedge bus.rst_n) begin
    if (!bus.rst_n) begin
      bus.valid <= 1'b0;
    end else begin
      bus.valid <= 1'b1;
      bus.data  <= 32'hDEADBEEF;
    end
  end
endmodule`,
            codeCaption: 'bus_if interface with master/slave modports connected to a module',
            keyTakeaways: [
              "Interfaces eliminate point-to-point port spaghetti in multi-master SoC buses.",
              "Modports enforce strict directional safety at compile time."
            ]
          }
        ],
        summary: "Interfaces bundle signals into reusable protocol ports. Modports define master/slave port directions and prevent illegal signal drivers.",
        quickCheckQuestion: {
          question: "What is the primary role of a 'modport' inside an interface?",
          options: [
            "To generate clock frequencies",
            "To declare signal directions (input/output) for specific module connections",
            "To allocate dynamic memory",
            "To compile C code through DPI"
          ],
          correctIndex: 1,
          explanation: "Modports restrict access and define signal directions (input, output, inout) for modules connected to the interface."
        }
      }
    ]
  },
  {
    id: 'sv-oop-verification',
    category: 'oop_verification',
    title: '4. OOP for Verification',
    description: 'Classes, Objects, Handles, Inheritance, Polymorphism, Virtual Methods, and Casting.',
    icon: 'cube-outline',
    color: '#EC4899',
    lessons: [
      {
        id: 'classes-and-handles',
        moduleId: 'sv-oop-verification',
        title: 'Classes, Objects, & Constructors',
        subtitle: 'Building reusable transaction and verification components',
        durationMinutes: 10,
        difficulty: 'Intermediate',
        sections: [
          {
            id: 'sec-classes',
            title: 'Class vs Object vs Handle',
            explanation: `In SystemVerilog:
- Class: The blueprint (data fields + methods).
- Handle: The pointer/reference variable (e.g. 'packet pkt;').
- Object: The actual instance allocated in heap memory via 'new()'.

If you declare 'packet pkt;', the handle is currently 'null' until you call 'pkt = new();'.`,
            codeSnippet: `class packet;
  // Class properties
  bit [31:0] addr;
  bit [31:0] data;
  bit        is_write;

  // Custom constructor
  function new(bit [31:0] a = 0, bit [31:0] d = 0);
    this.addr     = a;
    this.data     = d;
    this.is_write = 1'b1;
  endfunction

  function void print();
    $display("[Packet] addr=0x%0h data=0x%0h wr=%0b", addr, data, is_write);
  endfunction
endclass

initial begin
  packet p1;      // handle declared (null)
  p1 = new(32'h1000, 32'hCAFE); // object created
  p1.print();
end`,
            codeCaption: 'Class declaration, constructor with default arguments, and method invocation',
            keyTakeaways: [
              "Always instantiate class handles with 'new()' before dereferencing properties.",
              "The 'this' keyword disambiguates class member variables from local function arguments."
            ]
          }
        ],
        summary: "Classes model dynamic testbench objects. Handles store pointers, while new() allocates memory on the simulation heap.",
        quickCheckQuestion: {
          question: "What is the value of an uninitialized class handle variable?",
          options: ["0", "'x", "null", "undefined"],
          correctIndex: 2,
          explanation: "In SystemVerilog, class handles initialize to 'null' until allocated with 'new()'."
        }
      },
      {
        id: 'polymorphism-virtual-methods',
        moduleId: 'sv-oop-verification',
        title: 'Inheritance & Virtual Methods (Polymorphism)',
        subtitle: 'Dynamic dispatch and extending transactions for error injection',
        durationMinutes: 12,
        difficulty: 'Advanced',
        sections: [
          {
            id: 'sec-virtual-methods',
            title: 'Why virtual methods are crucial',
            explanation: `Inheritance lets a derived class extend a base class. When a base class handle points to a derived class object:
- Without 'virtual': SV executes the base class implementation.
- With 'virtual': SV dynamically executes the derived class implementation (Polymorphism).

This is the cornerstone of all UVM verification environments.`,
            codeSnippet: `class base_packet;
  virtual function void display();
    $display("[Base Packet] Standard payload");
  endfunction
endclass

class error_packet extends base_packet;
  bit [3:0] err_code;

  function void display();
    $display("[Error Packet] Corrupted payload! err=%0d", err_code);
  endfunction
endclass

initial begin
  base_packet pkt_h;
  error_packet err_obj = new();
  err_obj.err_code = 4'h7;

  pkt_h = err_obj; // Base handle points to derived object
  pkt_h.display(); // Prints "[Error Packet]..." because display is virtual!
end`,
            codeCaption: 'Polymorphism in action with virtual methods',
            keyTakeaways: [
              "Declare all methods in base verification classes as 'virtual' unless explicitly forbidden.",
              "Use '$cast(target, source)' for safe dynamic downcasting."
            ]
          }
        ],
        summary: "Virtual methods enable dynamic method dispatch, allowing testbenches to substitute specialized or corrupted transactions without modifying driver code.",
        quickCheckQuestion: {
          question: "What happens if a base class handle references a derived object and calls a non-virtual method?",
          options: [
            "Simulation error occurs",
            "The derived class version is executed",
            "The base class version is executed",
            "The method call is ignored"
          ],
          correctIndex: 2,
          explanation: "Without the 'virtual' keyword, method calls are bound at compile time to the handle's declared type (the base class)."
        }
      }
    ]
  },
  {
    id: 'sv-constrained-random',
    category: 'constrained_random',
    title: '5. Constrained Randomization',
    description: 'rand, randc, constraint blocks, distributions, implication, solve...before, and randomize() methods.',
    icon: 'shuffle-outline',
    color: '#F59E0B',
    lessons: [
      {
        id: 'rand-and-constraints',
        moduleId: 'sv-constrained-random',
        title: 'rand, randc, & Basic Constraints',
        subtitle: 'Generating corner-case stimulus automatically',
        durationMinutes: 11,
        difficulty: 'Intermediate',
        sections: [
          {
            id: 'sec-rand-intro',
            title: 'rand vs randc',
            explanation: `SystemVerilog has a built-in constraint solver:
- rand: Uniform random distribution.
- randc: Cyclic random distribution (permutates through all values without repeating until all are visited).`,
            codeSnippet: `class bus_transaction;
  rand  bit [31:0] addr;
  rand  bit [31:0] data;
  randc bit [2:0]  burst_len;

  // Constraint block
  constraint c_addr_align {
    addr % 4 == 0;                  // 32-bit aligned
    addr inside {[32'h0 : 32'h0FFF]}; // valid region
  }

  constraint c_burst {
    burst_len > 0;
  }
endclass

initial begin
  bus_transaction tr = new();
  repeat (3) begin
    if (!tr.randomize()) begin
      $error("Randomization failed!");
    end else begin
      $display("Addr=0x%0h Burst=%0d", tr.addr, tr.burst_len);
    end
  end
end`,
            codeCaption: 'Constrained random class with alignment and range restrictions',
            keyTakeaways: [
              "Always check the return value of tr.randomize() (returns 1 on success, 0 on conflict).",
              "Use 'inside {[low:high]}' for set and range inclusion."
            ]
          }
        ],
        summary: "rand and randc variables coupled with constraint blocks allow automated generation of legal, corner-case stimulus.",
        quickCheckQuestion: {
          question: "How does 'randc' behave differently from 'rand'?",
          options: [
            "randc is only for constant values",
            "randc cycles randomly through all possible values without repetition before repeating",
            "randc is 4-state while rand is 2-state",
            "randc cannot have constraints"
          ],
          correctIndex: 1,
          explanation: "randc stands for random cyclic — it visits every value in the permutation set before repeating."
        }
      }
    ]
  },
  {
    id: 'sv-assertions-sva',
    category: 'assertions_sva',
    title: '6. SVA (SystemVerilog Assertions)',
    description: 'Immediate vs Concurrent Assertions, Sequences, Properties, and Implication (|-> vs |=>).',
    icon: 'checkmark-circle-outline',
    color: '#EF4444',
    lessons: [
      {
        id: 'sva-implication-operators',
        moduleId: 'sv-assertions-sva',
        title: 'Overlapping (|->) vs Non-Overlapping (|=>) Implication',
        subtitle: 'Formal and dynamic protocol verification at clock cycle precision',
        durationMinutes: 12,
        difficulty: 'Advanced',
        sections: [
          {
            id: 'sec-sva-implication',
            title: 'Implication Operators Explained',
            explanation: `Concurrent assertions evaluate on clock ticks. Implication checks: 'IF antecedent matches, THEN consequent MUST match'.

- Overlapping (|->): Consequent starts evaluating in the SAME clock cycle as antecedent match.
- Non-Overlapping (|=>): Consequent starts evaluating in the NEXT clock cycle (equivalent to |-> ##1).`,
            codeSnippet: `// Property: When req is asserted, ack must be asserted 1 to 3 cycles later
property p_req_ack;
  @(posedge clk) disable iff (!rst_n)
    req |=> ##[1:3] ack;
endproperty

// Assert property on DUT
a_req_ack: assert property (p_req_ack)
  else $error("Protocol Violation: Ack not received within 1-3 cycles of Req!");`,
            codeCaption: 'Concurrent SVA property with non-overlapping implication and cycle window delay',
            timingDiagram: {
              clock: ['T1', 'T2', 'T3', 'T4', 'T5'],
              signals: [
                { name: 'clk', values: [1, 1, 1, 1, 1] },
                { name: 'req', values: [0, 1, 0, 0, 0] },
                { name: 'ack', values: [0, 0, 0, 1, 0] }
              ],
              annotation: 'req asserted at T2 -> |=> triggers check -> ack asserted at T4 (2 cycles later, within [1:3] pass!)'
            },
            keyTakeaways: [
              "|-> means same cycle; |=> means next cycle.",
              "Use 'disable iff (!rst_n)' to disable assertions during reset.",
              "Sampled values in assertions use the Preponed region (stable before clock edge)."
            ]
          }
        ],
        summary: "SVA provides cycle-accurate temporal verification. Implication (|-> and |=>) avoids false failures when trigger conditions are inactive.",
        quickCheckQuestion: {
          question: "Which expression is identical to 'req |=> ack' ?",
          options: [
            "req |-> ack",
            "req |-> ##1 ack",
            "req ##1 ack",
            "req |-> ##0 ack"
          ],
          correctIndex: 1,
          explanation: "Non-overlapping implication '|=>' is exact shorthand for overlapping implication followed by one clock cycle delay '|-> ##1'."
        }
      }
    ]
  },
  {
    id: 'sv-uvm-basics',
    category: 'uvm_basics',
    title: '7. UVM Architecture Fundamentals',
    description: 'Universal Verification Methodology component hierarchy, Phasing, ConfigDB, and TLM.',
    icon: 'pulse-outline',
    color: '#3B82F6',
    lessons: [
      {
        id: 'uvm-components-and-phases',
        moduleId: 'sv-uvm-basics',
        title: 'UVM Components & Phasing',
        subtitle: 'Testbench hierarchy: Driver, Monitor, Sequencer, Scoreboard',
        durationMinutes: 14,
        difficulty: 'Advanced',
        sections: [
          {
            id: 'sec-uvm-arch',
            title: 'Standard UVM Testbench Hierarchy',
            explanation: `UVM standardizes testbench construction:
- uvm_sequence_item: The transaction data unit.
- uvm_driver: Converts transactions into pin-level signal toggles on the interface.
- uvm_monitor: Captures pin activity and broadcasts transactions.
- uvm_scoreboard: Compares actual transactions from monitor against reference model.
- uvm_env: Encapsulates agents, scoreboards, and coverage collectors.`,
            codeSnippet: `class my_driver extends uvm_driver #(my_transaction);
  \`uvm_component_utils(my_driver)

  virtual bus_if vif;

  function new(string name = "my_driver", uvm_component parent = null);
    super.new(name, parent);
  endfunction

  virtual task run_phase(uvm_phase phase);
    forever begin
      seq_item_port.get_next_item(req);
      drive_packet(req);
      seq_item_port.item_done();
    end
  endtask
endclass`,
            codeCaption: 'Standard UVM Driver structure with run_phase and TLM item handshake',
            keyTakeaways: [
              "uvm_component instances exist for the entire simulation; uvm_object/sequence_item are created and destroyed dynamically.",
              "Phases (build_phase, connect_phase, run_phase) synchronize component setup and execution."
            ]
          }
        ],
        summary: "UVM divides testbenches into standardized components (Drivers, Monitors, Scoreboards) orchestrated through synchronized phases.",
        quickCheckQuestion: {
          question: "Which UVM phase is a task (time-consuming) rather than a function (zero-time)?",
          options: [
            "build_phase",
            "connect_phase",
            "run_phase",
            "end_of_elaboration_phase"
          ],
          correctIndex: 2,
          explanation: "run_phase is the only time-consuming phase (task) where simulation time advances. All other major phases are zero-time functions."
        }
      }
    ]
  }
];
