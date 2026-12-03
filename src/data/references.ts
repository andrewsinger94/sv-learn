import { ReferenceItem } from '../types';

export const referenceItems: ReferenceItem[] = [
  {
    id: 'ref-logic',
    category: 'Datatypes',
    name: 'logic',
    syntax: 'logic [width-1:0] var_name;',
    description: '4-state (0, 1, X, Z) single or multi-bit signal. Replaces Verilog reg and wire for single-driver nets.',
    example: 'logic [31:0] data_bus;',
    standard: 'IEEE 1800-2017'
  },
  {
    id: 'ref-bit',
    category: 'Datatypes',
    name: 'bit',
    syntax: 'bit [width-1:0] var_name;',
    description: '2-state (0, 1) unsigned bit vector. Default initial value 0. Faster simulation for testbenches.',
    example: 'bit [7:0] byte_data = 8\'hA5;',
    standard: 'IEEE 1800-2017'
  },
  {
    id: 'ref-int',
    category: 'Datatypes',
    name: 'int',
    syntax: 'int signed_val;',
    description: '2-state 32-bit signed integer. Equivalent to C int. Initializes to 0.',
    example: 'int loop_idx = 0;',
    standard: 'IEEE 1800-2017'
  },
  {
    id: 'ref-always-comb',
    category: 'Keywords',
    name: 'always_comb',
    syntax: 'always_comb begin ... end',
    description: 'Procedural block explicitly declaring combinational logic. Compilers check for inferred latches.',
    example: 'always_comb begin\n  out = sel ? in_a : in_b;\nend',
    standard: 'IEEE 1800-2017'
  },
  {
    id: 'ref-always-ff',
    category: 'Keywords',
    name: 'always_ff',
    syntax: 'always_ff @(posedge clk or negedge rst_n) begin ... end',
    description: 'Procedural block for sequential flip-flop logic with clock/reset sensitivity.',
    example: 'always_ff @(posedge clk) begin\n  q <= d;\nend',
    standard: 'IEEE 1800-2017'
  },
  {
    id: 'ref-cast',
    category: 'System Tasks',
    name: '$cast',
    syntax: 'status = $cast(dest_handle, src_handle);',
    description: 'Dynamic downcasting for class handles or checking enum value ranges. Returns 1 on success, 0 on failure.',
    example: 'if (!$cast(child_pkt, base_pkt)) begin\n  $error("Downcast failed!");\nend',
    standard: 'IEEE 1800-2017'
  },
  {
    id: 'ref-bits',
    category: 'System Tasks',
    name: '$bits',
    syntax: 'bit_count = $bits(expression_or_type);',
    description: 'Returns the total number of bits required to store the given variable, packed array, or struct.',
    example: 'int sz = $bits(header_struct);',
    standard: 'IEEE 1800-2017'
  },
  {
    id: 'ref-urandom-range',
    category: 'System Tasks',
    name: '$urandom_range',
    syntax: '$urandom_range(maxval, minval = 0)',
    description: 'Generates a pseudo-random unsigned integer in the range [minval, maxval] using testbench RNG seed.',
    example: 'int delay = $urandom_range(10, 1);',
    standard: 'IEEE 1800-2017'
  },
  {
    id: 'ref-sva-overlapping',
    category: 'Operators',
    name: '|-> (Overlapping Implication)',
    syntax: 'antecedent |-> consequent',
    description: 'SVA implication: if antecedent matches at cycle T, consequent starts evaluation in the SAME cycle T.',
    example: 'req |-> gnt_now;',
    standard: 'IEEE 1800-2017'
  },
  {
    id: 'ref-sva-non-overlapping',
    category: 'Operators',
    name: '|=> (Non-Overlapping Implication)',
    syntax: 'antecedent |=> consequent',
    description: 'SVA implication: if antecedent matches at cycle T, consequent starts evaluation in the NEXT cycle T+1 (shorthand for |-> ##1).',
    example: 'req |=> ##[1:5] ack;',
    standard: 'IEEE 1800-2017'
  },
  {
    id: 'ref-uvm-comp-utils',
    category: 'UVM Macros',
    name: '`uvm_component_utils',
    syntax: '`uvm_component_utils(class_name)',
    description: 'Registers a uvm_component class with the UVM factory to allow dynamic overrides.',
    example: 'class my_driver extends uvm_driver;\n  `uvm_component_utils(my_driver)\n  ...\nendclass',
    standard: 'UVM 1.2'
  }
];
