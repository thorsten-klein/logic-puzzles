// Dosun-Fuwari, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('dosun-fuwari', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZG9zdW4tZnV3YXJpIiwiZCI6eyJuIjo1LCJnIjoiMDAwMDAwLi4wNDAzLi4wMTAxMDQwMzAyMDEwMS4uMDMwMjAxMDUwNTAzMDIwNTA1Li4iLCJwcmVzZXQiOiIwMDAwMjIwMDIwMDAxMTAxMTAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "A1 over A2 can not follow the rules with empty or an iron ball at A1. So A1 is a balloon.",
      set: [[0,2]] },
    // 2
    { hint: "The room with E1 can not follow the rules with empty or a balloon at E2. So E2 is an iron ball.",
      set: [[9,3]] },
    // 3
    { hint: "The room with C2 can not follow the rules with a balloon at C2. C2 is empty or an iron ball.\nC2 over C3 can not follow the rules with an iron ball at C2. So C2 is empty.",
      set: [[7,1]] },
    // 4
    { hint: "The room with C2 can not follow the rules with empty or a balloon at C4. So C4 is an iron ball.",
      set: [[17,3]] },
    // 5
    { hint: "C4 over C5 can not follow the rules with empty or a balloon at C5. So C5 is an iron ball.",
      set: [[22,3]] },
    // 6
    { hint: "The room with A1 can not follow the rules with a balloon at B1. B1 is empty or an iron ball.\nThe room with A1 can not follow the rules with a balloon at C1. C1 is empty or an iron ball.\nC1 over C2 can not follow the rules with an iron ball at C1. So C1 is empty.",
      set: [[2,1]] },
    // 7
    { hint: "The room with A1 can not follow the rules with empty or a balloon at B1. So B1 is an iron ball.",
      set: [[1,3]] },
    // 8
    { hint: "The room with A2 can not follow the rules with a balloon at A3. A3 is empty or an iron ball.\nA3 over A4 can not follow the rules with an iron ball at A3. So A3 is empty.",
      set: [[10,1]] },
    // 9
    { hint: "The room with A2 can not follow the rules with empty or a balloon at A5. So A5 is an iron ball.",
      set: [[20,3]] },
    // 10
    { hint: "The room with B3 can not follow the rules with empty at B3. B3 is a balloon or an iron ball.\nB3 over B4 can not follow the rules with an iron ball at B3. So B3 is a balloon.",
      set: [[11,2]] },
    // 11
    { hint: "The room with B3 can not follow the rules with empty or a balloon at B5. So B5 is an iron ball.",
      set: [[21,3]] },
    // 12
    { hint: "The room with D4 can not follow the rules with an iron ball at D4. D4 is empty or a balloon.\nD3 over D4 can not follow the rules with a balloon at D4. So D4 is empty.",
      set: [[18,1]] },
    // 13
    { hint: "The room with D4 can not follow the rules with an iron ball at E4. E4 is empty or a balloon.\nThe room with D4 can not follow the rules with an iron ball at D5. D5 is empty or a balloon.\nD4 over D5 can not follow the rules with a balloon at D5. So D5 is empty.",
      set: [[23,1]] },
    // 14
    { hint: "The room with D4 can not follow the rules with empty or an iron ball at E4. So E4 is a balloon.",
      set: [[19,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
