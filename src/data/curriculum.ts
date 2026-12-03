import { Module } from '../types';

export const modules: Module[] = [
  {
    id: 'sv-foundations',
    category: 'foundations',
    title: '1. Foundations & Data Types',
    description: 'Master 2-state vs 4-state types, packed/unpacked arrays, dynamic arrays, queues, and user-defined types.',
    icon: 'cpu',
    color: '#06B6D4',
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
    title: '2. RTL Design & Modeling',
    description: 'always_comb, always_ff, always_latch, unique/priority case, and SystemVerilog Interfaces.',
    icon: 'layers',
    color: '#10B981',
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
    title: '3. OOP for Verification',
    description: 'Classes, Objects, Handles, Inheritance, Polymorphism, Virtual Methods, and Casting.',
    icon: 'box',
    color: '#8B5CF6',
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
    title: '4. Constrained Randomization',
    description: 'rand, randc, constraint blocks, distributions, implication, solve...before, and randomize() methods.',
    icon: 'shuffle',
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
    title: '5. SVA (SystemVerilog Assertions)',
    description: 'Immediate vs Concurrent Assertions, Sequences, Properties, and Implication (|-> vs |=>).',
    icon: 'check-circle',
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
    title: '6. UVM Architecture Fundamentals',
    description: 'Universal Verification Methodology component hierarchy, Phasing, ConfigDB, and TLM.',
    icon: 'activity',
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
