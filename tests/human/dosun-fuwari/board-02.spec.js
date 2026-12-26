// Dosun-Fuwari, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('dosun-fuwari', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZG9zdW4tZnV3YXJpIiwiZCI6eyJuIjo1LCJnIjoiMDYwNjAwMDIwMjA0MDAwMC4uMDIwNC4uMDAwMzAzMDUwNTA1MDEwMy4uLi4wMTAxMDEiLCJwcmVzZXQiOiIwMDIwMjIwMDAwMDAwMDEwMDAyMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "A1 over A2 can not follow the rules with empty or an iron ball at A1. So A1 is a balloon.",
      set: [[0,2]] },
    // 2
    { hint: "The room with A1 can not follow the rules with empty or a balloon at B1. So B1 is an iron ball.",
      set: [[1,3]] },
    // 3
    { hint: "B1 over B2 can not follow the rules with empty or a balloon at B2. So B2 is an iron ball.",
      set: [[6,3]] },
    // 4
    { hint: "The room with C1 can not follow the rules with a balloon or an iron ball at C2. So C2 is empty.",
      set: [[7,1]] },
    // 5
    { hint: "The room with A2 can not follow the rules with empty or a balloon at A3. So A3 is an iron ball.",
      set: [[10,3]] },
    // 6
    { hint: "The room with C1 can not follow the rules with a balloon or an iron ball at C3. So C3 is empty.",
      set: [[12,1]] },
    // 7
    { hint: "D3 over D4 can not follow the rules with empty or an iron ball at D3. So D3 is a balloon.",
      set: [[13,2]] },
    // 8
    { hint: "A3 over A4 can not follow the rules with empty or a balloon at A4. So A4 is an iron ball.",
      set: [[15,3]] },
    // 9
    { hint: "The room with D3 can not follow the rules with empty or a balloon at E4. So E4 is an iron ball.",
      set: [[19,3]] },
    // 10
    { hint: "E4 over E5 can not follow the rules with empty or a balloon at E5. So E5 is an iron ball.",
      set: [[24,3]] },
    // 11
    { hint: "The room with D4 can not follow the rules with a balloon or an iron ball at C5. So C5 is empty.",
      set: [[22,1]] },
    // 12
    { hint: "The room with D4 can not follow the rules with a balloon or an iron ball at D5. So D5 is empty.",
      set: [[23,1]] },
    // 13
    { hint: "The room with D1 can not follow the rules with a balloon at D1. D1 is empty or an iron ball.\nThe room with D1 can not follow the rules with a balloon at E2. E2 is empty or an iron ball.\nE2 over E3 can not follow the rules with an iron ball at E2. So E2 is empty.",
      set: [[9,1]] },
    // 14
    { hint: "The room with D1 can not follow the rules with empty or a balloon at D1. So D1 is an iron ball.",
      set: [[3,3]] },
    // 15
    { hint: "The room with A4 can not follow the rules with an iron ball at B4. B4 is empty or a balloon.\nThe room with A4 can not follow the rules with an iron ball at C4. C4 is empty or a balloon.\nC3 over C4 can not follow the rules with a balloon at C4. So C4 is empty.",
      set: [[17,1]] },
    // 16
    { hint: "The room with A4 can not follow the rules with empty or an iron ball at B4. So B4 is a balloon.",
      set: [[16,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
