// Dosun-Fuwari, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('dosun-fuwari', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZG9zdW4tZnV3YXJpIiwiZCI6eyJuIjo2LCJnIjoiMDgwODA2MDcwNzA1MDEuLjA2MDcuLjA1MDEwOTA2MDUwNTA1Li4wOS4uMDIwMjAyMDAwMzAzMDMwMi4uMDAwMDAzLi4wNDA0IiwicHJlc2V0IjoiMDAwMjAwMjAxMDAxMDIwMDAwMDAwMDIwMjAyMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "A1 over A2 can not follow the rules with empty or an iron ball at A1. So A1 is a balloon.",
      set: [[0,2]] },
    // 2
    { hint: "The room with A1 can not follow the rules with empty or a balloon at B1. So B1 is an iron ball.",
      set: [[1,3]] },
    // 3
    { hint: "The room with A2 can not follow the rules with empty or a balloon at A3. So A3 is an iron ball.",
      set: [[12,3]] },
    // 4
    { hint: "E3 over E4 can not follow the rules with empty or an iron ball at E3. So E3 is a balloon.",
      set: [[16,2]] },
    // 5
    { hint: "The room with B3 can not follow the rules with empty or a balloon at B4. So B4 is an iron ball.",
      set: [[19,3]] },
    // 6
    { hint: "B4 over B5 can not follow the rules with empty or a balloon at B5. So B5 is an iron ball.",
      set: [[25,3]] },
    // 7
    { hint: "The room with B5 can not follow the rules with a balloon or an iron ball at D5. So D5 is empty.",
      set: [[27,1]] },
    // 8
    { hint: "B5 over B6 can not follow the rules with empty or a balloon at B6. So B6 is an iron ball.",
      set: [[31,3]] },
    // 9
    { hint: "The room with A5 can not follow the rules with a balloon or an iron ball at A6. So A6 is empty.",
      set: [[30,1]] },
    // 10
    { hint: "The room with B5 can not follow the rules with a balloon or an iron ball at C6. So C6 is empty.",
      set: [[32,1]] },
    // 11
    { hint: "The room with C1 can not follow the rules with empty at C1. C1 is a balloon or an iron ball.\nC1 over C2 can not follow the rules with an iron ball at C1. So C1 is a balloon.",
      set: [[2,2]] },
    // 12
    { hint: "The room with C1 can not follow the rules with empty or a balloon at C3. So C3 is an iron ball.",
      set: [[14,3]] },
    // 13
    { hint: "The room with F1 can not follow the rules with a balloon at F1. F1 is empty or an iron ball.\nF1 over F2 can not follow the rules with an iron ball at F1. So F1 is empty.",
      set: [[5,1]] },
    // 14
    { hint: "The room with D4 can not follow the rules with a balloon at D4. D4 is empty or an iron ball.\nD4 over D5 can not follow the rules with an iron ball at D4. So D4 is empty.",
      set: [[21,1]] },
    // 15
    { hint: "The room with F1 can not follow the rules with a balloon at D3. D3 is empty or an iron ball.\nD3 over D4 can not follow the rules with an iron ball at D3. So D3 is empty.",
      set: [[15,1]] },
    // 16
    { hint: "The room with F1 can not follow the rules with empty or a balloon at F3. So F3 is an iron ball.",
      set: [[17,3]] },
    // 17
    { hint: "F3 over F4 can not follow the rules with empty or a balloon at F4. So F4 is an iron ball.",
      set: [[23,3]] },
    // 18
    { hint: "The room with D4 can not follow the rules with a balloon or an iron ball at E5. So E5 is empty.",
      set: [[28,1]] },
    // 19
    { hint: "The room with D1 can not follow the rules with a balloon at E1. E1 is empty or an iron ball.\nThe room with D1 can not follow the rules with a balloon at D2. D2 is empty or an iron ball.\nD2 over D3 can not follow the rules with an iron ball at D2. So D2 is empty.",
      set: [[9,1]] },
    // 20
    { hint: "The room with D1 can not follow the rules with empty or a balloon at E1. So E1 is an iron ball.",
      set: [[4,3]] },
    // 21
    { hint: "The room with E6 can not follow the rules with empty at E6. E6 is a balloon or an iron ball.\nE5 over E6 can not follow the rules with a balloon at E6. So E6 is an iron ball.",
      set: [[34,3]] },
    // 22
    { hint: "The room with E6 can not follow the rules with empty or an iron ball at F6. So F6 is a balloon.",
      set: [[35,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
