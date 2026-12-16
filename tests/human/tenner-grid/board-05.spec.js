// Tenner Grid, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tenner-grid', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoidGVubmVyLWdyaWQiLCJkIjp7InIiOjYsInMiOiIyNywzMiwxMSwyNSwyOCwzOSwyOCwxNywzMywzMCIsImciOiIxNS45Li4yLi40LjgzLi45Li4uMTQ2MjAuLjU4Li4uLi4uNTk0LjIxLi4uLjgzLi4uOTkuLjYuLi4uLjgifX0',
  steps: [
    // 1
    { hint: "Column C (sum 11) can not follow the rules with 3, 6, 7 or 8 at C1. So C1 is 0.",
      set: [[2,1]] },
    // 2
    { hint: "Column J (sum 30) can not follow the rules with 1, 3 or 9 at J3. So J3 is 7.",
      set: [[29,8]] },
    // 3
    { hint: "Column F (sum 39) can not follow the rules with 3, 6 or 7 at F1. So F1 is 8.",
      set: [[5,9]] },
    // 4
    { hint: "Column F (sum 39) can not follow the rules with 1 or 9 at F3. So F3 is 3.",
      set: [[25,4]] },
    // 5
    { hint: "Column F (sum 39) can not follow the rules with 0, 1, 2, 3, 4 or 5 at F6. So F6 is 7.",
      set: [[55,8]] },
    // 6
    { hint: "Column I (sum 33) can not follow the rules with 1 at I3. So I3 is 9.",
      set: [[28,10]] },
    // 7
    { hint: "Row 3 can not follow the rules with 0, 2, 3, 4, 5, 6, 7, 8 or 9 at E3. So E3 is 1.",
      set: [[24,2]] },
    // 8
    { hint: "The touching cells D3 and C4 can not follow the rules with 0 at C4. So C4 is 3.",
      set: [[32,4]] },
    // 9
    { hint: "Column H (sum 17) can not follow the rules with 6, 7 or 8 at H4. So H4 is 0.",
      set: [[37,1]] },
    // 10
    { hint: "The touching cells D2 and C3 can not follow the rules with 2 at D2. So D2 is 4.",
      set: [[13,5]] },
    // 11
    { hint: "Column D (sum 25) can not follow the rules with 7 or 8 at D4. So D4 is 6.",
      set: [[33,7]] },
    // 12
    { hint: "Column D (sum 25) can not follow the rules with 1, 2, 4, 5, 6 or 7 at D5. So D5 is 0.",
      set: [[43,1]] },
    // 13
    { hint: "The touching cells H2 and G3 can not follow the rules with 5 at H2. So H2 is 0.",
      set: [[17,1]] },
    // 14
    { hint: "Column A (sum 27) can not follow the rules with 8 at A4. So A4 is 7.",
      set: [[30,8]] },
    // 15
    { hint: "Row 4 can not follow the rules with 0, 1, 2, 3, 4, 5, 6, 7 or 9 at B4. So B4 is 8.",
      set: [[31,9]] },
    // 16
    { hint: "The touching cells B1 and A2 can not follow the rules with 5 at A2. So A2 is 2.",
      set: [[10,3]] },
    // 17
    { hint: "Column A (sum 27) can not follow the rules with 1, 2, 5, 6 or 7 at A5. So A5 is 4.",
      set: [[40,5]] },
    // 18
    { hint: "The touching cells G5 and F6 can not follow the rules with 7 at G5. So G5 is 6.",
      set: [[46,7]] },
    // 19
    { hint: "Row 5 can not follow the rules with 5 at I5. So I5 is 7.",
      set: [[48,8]] },
    // 20
    { hint: "Row 6 can not follow the rules with 3 at B6. So B6 is 0.",
      set: [[51,1]] },
    // 21
    { hint: "Column B (sum 32) can not follow the rules with 1 or 2 at B5. So B5 is 5.",
      set: [[41,6]] },
    // 22
    { hint: "The touching cells I4 and H5 can not follow the rules with 2 at H5. So H5 is 1.",
      set: [[47,2]] },
    // 23
    { hint: "Row 5 can not follow the rules with 0, 1, 3, 4, 5, 6, 7, 8 or 9 at C5. So C5 is 2.",
      set: [[42,3]] },
    // 24
    { hint: "Column C (sum 11) can not follow the rules with 2, 3, 4 or 5 at C6. So C6 is 1.",
      set: [[52,2]] },
    // 25
    { hint: "Row 6 can not follow the rules with 2, 4 or 5 at I6. So I6 is 3.",
      set: [[58,4]] },
    // 26
    { hint: "Column I (sum 33) can not follow the rules with 3 or 6 at I1. So I1 is 7.",
      set: [[8,8]] },
    // 27
    { hint: "Column E (sum 28) can not follow the rules with 6 at E1. So E1 is 3.",
      set: [[4,4]] },
    // 28
    { hint: "Row 1 can not follow the rules with 0, 1, 2, 3, 4, 5, 7, 8 or 9 at H1. So H1 is 6.",
      set: [[7,7]] },
    // 29
    { hint: "Column H (sum 17) can not follow the rules with 4 or 5 at H6. So H6 is 2.",
      set: [[57,3]] },
    // 30
    { hint: "Column I (sum 33) can not follow the rules with 6 or 7 at I2. So I2 is 5.",
      set: [[18,6]] },
    // 31
    { hint: "The touching cells H1 and G2 can not follow the rules with 6 at G2. So G2 is 7.",
      set: [[16,8]] },
    // 32
    { hint: "Row 2 can not follow the rules with 0, 1, 2, 3, 4, 5, 7, 8 or 9 at E2. So E2 is 6.",
      set: [[14,7]] },
    // 33
    { hint: "Column E (sum 28) can not follow the rules with 4 at E6. So E6 is 5.",
      set: [[54,6]] },
    // 34
    { hint: "Row 6 can not follow the rules with 0, 1, 2, 3, 5, 6, 7, 8 or 9 at G6. So G6 is 4.",
      set: [[56,5]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
