module mux4to1(input i0, i1, i2, i3, input s1, s0, output y);
  assign y = (~s1 & ~s0 & i0) | (~s1 & s0 & i1) |
             ( s1 & ~s0 & i2) | ( s1 & s0 & i3);
endmodule

module logic_slice(input a, b, s1, s0, output y);
  wire w_and, w_or, w_xor, w_not;
  and g1(w_and, a, b);
  or  g2(w_or, a, b);
  xor g3(w_xor, a, b);
  not g4(w_not, a);
  mux4to1 m(.i0(w_and), .i1(w_or), .i2(w_xor), .i3(w_not),
            .s1(s1), .s0(s0), .y(y));
endmodule

module logic_unit_4bit(input [3:0] A, B, input [1:0] S, output [3:0] Y);
  genvar i;
  generate
    for (i = 0; i < 4; i = i + 1) begin : bit_slice
      logic_slice u(.a(A[i]), .b(B[i]), .s1(S[1]), .s0(S[0]), .y(Y[i]));
    end
  endgenerate
endmodule
