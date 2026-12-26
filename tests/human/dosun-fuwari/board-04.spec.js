// Dosun-Fuwari, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('dosun-fuwari', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZG9zdW4tZnV3YXJpIiwiZCI6eyJuIjo2LCJnIjoiLi4wMTAxMDEwMTA1Li4wMTAyMDUwNTA1MDIwMjAyMDAwMDA1MDcuLjAwMDAwMy4uMDcwNDA0MDYwMy4uLi4wNC4uMDYwNjA2IiwicHJlc2V0IjoiMDExMDAwMDAwMDAxMDAwMDAwMjAwMTIwMDIwMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "A3 over A4 can not follow the rules with empty or an iron ball at A3. So A3 is a balloon.",
      set: [[12,2]] },
    // 2
    { hint: "E3 over E4 can not follow the rules with empty or an iron ball at E3. So E3 is a balloon.",
      set: [[16,2]] },
    // 3
    { hint: "E2 over E3 can not follow the rules with empty or an iron ball at E2. So E2 is a balloon.",
      set: [[10,2]] },
    // 4
    { hint: "E1 over E2 can not follow the rules with empty or an iron ball at E1. So E1 is a balloon.",
      set: [[4,2]] },
    // 5
    { hint: "The room with A4 can not follow the rules with empty or a balloon at A5. So A5 is an iron ball.",
      set: [[24,3]] },
    // 6
    { hint: "The room with E4 can not follow the rules with empty or a balloon at E5. So E5 is an iron ball.",
      set: [[28,3]] },
    // 7
    { hint: "E5 over E6 can not follow the rules with empty or a balloon at E6. So E6 is an iron ball.",
      set: [[34,3]] },
    // 8
    { hint: "The room with F1 can not follow the rules with a balloon at F1. F1 is empty or an iron ball.\nF1 over F2 can not follow the rules with an iron ball at F1. So F1 is empty.",
      set: [[5,1]] },
    // 9
    { hint: "The room with D3 can not follow the rules with a balloon at D3. D3 is empty or an iron ball.\nD3 over D4 can not follow the rules with an iron ball at D3. So D3 is empty.",
      set: [[15,1]] },
    // 10
    { hint: "The room with D3 can not follow the rules with empty or a balloon at C4. So C4 is an iron ball.",
      set: [[20,3]] },
    // 11
    { hint: "C4 over C5 can not follow the rules with empty or a balloon at C5. So C5 is an iron ball.",
      set: [[26,3]] },
    // 12
    { hint: "The room with B5 can not follow the rules with a balloon or an iron ball at B6. So B6 is empty.",
      set: [[31,1]] },
    // 13
    { hint: "The room with F1 can not follow the rules with a balloon at D2. D2 is empty or an iron ball.\nD2 over D3 can not follow the rules with an iron ball at D2. So D2 is empty.",
      set: [[9,1]] },
    // 14
    { hint: "The room with F1 can not follow the rules with empty or a balloon at F3. So F3 is an iron ball.",
      set: [[17,3]] },
    // 15
    { hint: "The room with B1 can not follow the rules with a balloon at D1. D1 is empty or an iron ball.\nD1 over D2 can not follow the rules with an iron ball at D1. So D1 is empty.",
      set: [[3,1]] },
    // 16
    { hint: "The room with B1 can not follow the rules with empty or a balloon at B2. So B2 is an iron ball.",
      set: [[7,3]] },
    // 17
    { hint: "B2 over B3 can not follow the rules with empty or a balloon at B3. So B3 is an iron ball.",
      set: [[13,3]] },
    // 18
    { hint: "The room with C2 can not follow the rules with a balloon or an iron ball at C2. So C2 is empty.",
      set: [[8,1]] },
    // 19
    { hint: "The room with C2 can not follow the rules with a balloon or an iron ball at C3. So C3 is empty.",
      set: [[14,1]] },
    // 20
    { hint: "The room with D5 can not follow the rules with an iron ball at D5. D5 is empty or a balloon.\nD4 over D5 can not follow the rules with a balloon at D5. So D5 is empty.",
      set: [[27,1]] },
    // 21
    { hint: "The room with D5 can not follow the rules with an iron ball at D6. D6 is empty or a balloon.\nD5 over D6 can not follow the rules with a balloon at D6. So D6 is empty.",
      set: [[33,1]] },
    // 22
    { hint: "The room with D5 can not follow the rules with empty or an iron ball at F6. So F6 is a balloon.",
      set: [[35,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
