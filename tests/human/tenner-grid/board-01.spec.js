// Tenner Grid, board 01 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tenner-grid', 1, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoidGVubmVyLWdyaWQiLCJkIjp7InIiOjMsInMiOiIxNCwxMiwxNSwxNSw4LDE3LDUsMjEsMTIsMTYiLCJnIjoiLi41Ni4yLjgwOTg3Mi4uNjAuNTQuMS42MC4uNC4uIn19',
  steps: [
    // 1
    { hint: "Column B (sum 12) can not follow the rules with 0, 1, 2, 3, 5, 6, 7, 8 or 9 at B1. So B1 is 4.",
      set: [[1,5]] },
    // 2
    { hint: "Column D (sum 15) can not follow the rules with 0, 1, 2, 4, 5, 6, 7, 8 or 9 at D2. So D2 is 3.",
      set: [[13,4]] },
    // 3
    { hint: "Column H (sum 21) can not follow the rules with 0, 1, 2, 3, 4, 5, 6, 7 or 8 at H2. So H2 is 9.",
      set: [[17,10]] },
    // 4
    { hint: "Row 2 can not follow the rules with 0, 2, 3, 4, 5, 6, 7, 8 or 9 at E2. So E2 is 1.",
      set: [[14,2]] },
    // 5
    { hint: "Column E (sum 8) can not follow the rules with 0, 1, 2, 3, 4, 5, 6, 8 or 9 at E1. So E1 is 7.",
      set: [[4,8]] },
    // 6
    { hint: "Column C (sum 15) can not follow the rules with 0, 1, 2, 3, 4, 5, 6, 7 or 9 at C3. So C3 is 8.",
      set: [[22,9]] },
    // 7
    { hint: "Column F (sum 17) can not follow the rules with 0, 1, 2, 3, 4, 5, 6, 7 or 8 at F3. So F3 is 9.",
      set: [[25,10]] },
    // 8
    { hint: "Column I (sum 12) can not follow the rules with 0, 1, 2, 3, 4, 5, 6, 8 or 9 at I3. So I3 is 7.",
      set: [[28,8]] },
    // 9
    { hint: "Column J (sum 16) can not follow the rules with 0, 1, 2, 4, 5, 6, 7, 8 or 9 at J3. So J3 is 3.",
      set: [[29,4]] },
    // 10
    { hint: "Row 3 can not follow the rules with 0, 1, 3, 4, 6, 7, 8 or 9 at A3. A3 is 2 or 5.\nRow 3 can not follow the rules with 0, 1, 3, 4, 6, 7, 8 or 9 at G3. G3 is 2 or 5.\nColumn G (sum 5) can not follow the rules with 0, 1, 2, 4, 5, 6, 7, 8 or 9 at G1. So G1 is 3.",
      set: [[6,4]] },
    // 11
    { hint: "Row 1 can not follow the rules with 0, 2, 3, 4, 5, 6, 7, 8 or 9 at A1. So A1 is 1.",
      set: [[0,2]] },
    // 12
    { hint: "Column A (sum 14) can not follow the rules with 0, 1, 2, 3, 4, 6, 7, 8 or 9 at A3. So A3 is 5.",
      set: [[20,6]] },
    // 13
    { hint: "Row 3 can not follow the rules with 0, 1, 3, 4, 5, 6, 7, 8 or 9 at G3. So G3 is 2.",
      set: [[26,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
