"""Exhaustive verification of the 4-bit logic unit."""

def logic_unit(a, b, select):
    if select == 0:      # 00: AND
        return a & b
    elif select == 1:    # 01: OR
        return a | b
    elif select == 2:    # 10: XOR
        return a ^ b
    elif select == 3:    # 11: NOT A (4-bit)
        return (~a) & 0xF
    raise ValueError("Select must be 0, 1, 2 or 3")

if __name__ == "__main__":
    names = ["AND", "OR", "XOR", "NOT A"]
    total_failures = 0

    for select, name in enumerate(names):
        tested = passed = 0
        for a in range(16):
            for b in range(16):
                tested += 1
                expected = [a & b, a | b, a ^ b, (~a) & 0xF][select]
                if logic_unit(a, b, select) == expected:
                    passed += 1
        failures = tested - passed
        total_failures += failures
        print(f"{name:5} tested={tested} passed={passed} failed={failures}")

    print("TOTAL FAILURES:", total_failures)
