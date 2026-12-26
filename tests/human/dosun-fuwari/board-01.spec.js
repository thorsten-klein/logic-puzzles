// Dosun-Fuwari, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('dosun-fuwari', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiZG9zdW4tZnV3YXJpIiwiZCI6eyJuIjo0LCJnIjoiLi4uLjAwMDAwMi4uMDMwMDAyMDEwMzAwMDEwMTAzMDMiLCJwcmVzZXQiOiIwMDAwMjAyMTAyMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "C1 over C2 can not follow the rules with empty or an iron ball at C1. So C1 is a balloon.",
      set: [[2,2]] },
    // 2
    { hint: "The room with A2 can not follow the rules with empty or a balloon at A3. So A3 is an iron ball.",
      set: [[8,3]] },
    // 3
    { hint: "A3 over A4 can not follow the rules with empty or a balloon at A4. So A4 is an iron ball.",
      set: [[12,3]] },
    // 4
    { hint: "The room with B3 can not follow the rules with a balloon or an iron ball at B4. So B4 is empty.",
      set: [[13,1]] },
    // 5
    { hint: "The room with C1 can not follow the rules with a balloon at D1. D1 is empty or an iron ball.\nD1 over D2 can not follow the rules with an iron ball at D1. So D1 is empty.",
      set: [[3,1]] },
    // 6
    { hint: "The room with C1 can not follow the rules with empty or a balloon at D3. So D3 is an iron ball.",
      set: [[11,3]] },
    // 7
    { hint: "D3 over D4 can not follow the rules with empty or a balloon at D4. So D4 is an iron ball.",
      set: [[15,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
