module tb;
  reg [3:0] A, B;
  reg [1:0] S;
  wire [3:0] Y;

  logic_unit_4bit dut(.A(A), .B(B), .S(S), .Y(Y));

  initial begin
    A = 4'b1010;
    B = 4'b1100;
    for (integer k = 0; k < 4; k = k + 1) begin
      S = k;
      #10;
      $display("S=%b A=%b B=%b Y=%b", S, A, B, Y);
    end
    $finish;
  end
endmodule
