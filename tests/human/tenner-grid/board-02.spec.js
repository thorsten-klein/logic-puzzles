// Tenner Grid, board 02 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tenner-grid', 2, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoidGVubmVyLWdyaWQiLCJkIjp7InIiOjQsInMiOiIxNywxNSwyNSwyMCwyMCwxOSwxNCwyNCwxNyw5IiwiZyI6IjQuNy42MS4uMy4uMy45Li4uNjUyLi42Li4uLi40LjMuLi4uNy4uLjAifX0',
  steps: [
    // 1
    { hint: "Column F (sum 19) can not follow the rules with 0, 1, 4 or 7 at F2. So F2 is 8.",
      set: [[15,9]] },
    // 2
    { hint: "Column A (sum 17) can not follow the rules with 0, 4 or 7 at A2. So A2 is 1.",
      set: [[10,2]] },
    // 3
    { hint: "Column A (sum 17) can not follow the rules with 0, 1, 2, 3, 5, 7 or 8 at A3. So A3 is 9.",
      set: [[20,10]] },
    // 4
    { hint: "Column C (sum 25) can not follow the rules with 0 or 7 at C2. So C2 is 4.",
      set: [[12,5]] },
    // 5
    { hint: "Column C (sum 25) can not follow the rules with 1, 2, 4, 5, 6 or 9 at C4. So C4 is 8.",
      set: [[32,9]] },
    // 6
    { hint: "Column F (sum 19) can not follow the rules with 0, 1, 2, 5, 7 or 8 at F3. So F3 is 3.",
      set: [[25,4]] },
    // 7
    { hint: "Column I (sum 17) can not follow the rules with 1, 2, 4, 6 or 9 at I4. So I4 is 5.",
      set: [[38,6]] },
    // 8
    { hint: "Column J (sum 9) can not follow the rules with 2, 5, 8 or 9 at J1. So J1 is 0.",
      set: [[9,1]] },
    // 9
    { hint: "Column J (sum 9) can not follow the rules with 0, 1, 2, 5 or 8 at J3. So J3 is 7.",
      set: [[29,8]] },
    // 10
    { hint: "Row 3 can not follow the rules with 0 or 1 at H3. So H3 is 8.",
      set: [[27,9]] },
    // 11
    { hint: "Row 4 can not follow the rules with 1, 2 or 4 at D4. So D4 is 9.",
      set: [[33,10]] },
    // 12
    { hint: "Column D (sum 20) can not follow the rules with 5, 8 or 9 at D1. So D1 is 2.",
      set: [[3,3]] },
    // 13
    { hint: "Column D (sum 20) can not follow the rules with 1, 2 or 5 at D3. So D3 is 0.",
      set: [[23,1]] },
    // 14
    { hint: "Column E (sum 20) can not follow the rules with 0 at E2. So E2 is 7.",
      set: [[14,8]] },
    // 15
    { hint: "Row 2 can not follow the rules with 1, 2, 3, 4, 5, 6, 7, 8 or 9 at G2. So G2 is 0.",
      set: [[16,1]] },
    // 16
    { hint: "Row 1 can not follow the rules with 9 at H1. So H1 is 8.",
      set: [[7,9]] },
    // 17
    { hint: "Column G (sum 14) can not follow the rules with 1, 2 or 6 at G4. So G4 is 4.",
      set: [[36,5]] },
    // 18
    { hint: "Column H (sum 24) can not follow the rules with 1 or 6 at H4. So H4 is 2.",
      set: [[37,3]] },
    // 19
    { hint: "Column E (sum 20) can not follow the rules with 2 or 5 at E3. So E3 is 1.",
      set: [[24,2]] },
    // 20
    { hint: "Column B (sum 15) can not follow the rules with 5 at B1. So B1 is 9.",
      set: [[1,10]] },
    // 21
    { hint: "Row 1 can not follow the rules with 0, 1, 2, 3, 4, 6, 7, 8 or 9 at G1. So G1 is 5.",
      set: [[6,6]] },
    // 22
    { hint: "Column B (sum 15) can not follow the rules with 5 at B3. So B3 is 2.",
      set: [[21,3]] },
    // 23
    { hint: "Row 3 can not follow the rules with 0, 1, 2, 3, 4, 6, 7, 8 or 9 at G3. So G3 is 5.",
      set: [[26,6]] },
    // 24
    { hint: "Column B (sum 15) can not follow the rules with 6 at B4. So B4 is 1.",
      set: [[31,2]] },
    // 25
    { hint: "Row 4 can not follow the rules with 0, 1, 2, 3, 4, 5, 7, 8 or 9 at E4. So E4 is 6.",
      set: [[34,7]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
