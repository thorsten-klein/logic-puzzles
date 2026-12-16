// Doppelblock, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('doppelblock', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZG9wcGVsYmxvY2siLCJkIjp7Im4iOjUsImMiOiIxLC0xLDMsLTEsLTEsNCwtMSwwLC0xLDYifX0',
  steps: [
    // 1
    { hint: "Row 5 (sum 6) can not follow the rules with 2 or 3 at A5. So A5 is black.",
      set: [[20,4]] },
    // 2
    { hint: "Column A (sum 1) can not follow the rules with 1, 2 or 3 at A3. So A3 is black.",
      set: [[10,4]] },
    // 3
    { hint: "Column A (sum 1) can not follow the rules with 2, 3 or black at A4. So A4 is 1.",
      set: [[15,1]] },
    // 4
    { hint: "Row 1 (sum 4) can not follow the rules with 3 at A1. So A1 is 2.",
      set: [[0,2]] },
    // 5
    { hint: "Column A (sum 1) can not follow the rules with 1, 2 or black at A2. So A2 is 3.",
      set: [[5,3]] },
    // 6
    { hint: "Row 1 (sum 4) can not follow the rules with 1, 2 or 3 at B1. So B1 is black.",
      set: [[1,4]] },
    // 7
    { hint: "Row 1 (sum 4) can not follow the rules with 1, 2 or 3 at E1. So E1 is black.",
      set: [[4,4]] },
    // 8
    { hint: "Row 3 (sum 0) can not follow the rules with 1, 2 or 3 at B3. So B3 is black.",
      set: [[11,4]] },
    // 9
    { hint: "Row 5 (sum 6) can not follow the rules with 1, 2 or 3 at E5. So E5 is black.",
      set: [[24,4]] },
    // 10
    { hint: "Row 2 can not follow the rules with 1, 2 or 3 at C2. So C2 is black.",
      set: [[7,4]] },
    // 11
    { hint: "Row 2 can not follow the rules with 1, 2 or 3 at D2. So D2 is black.",
      set: [[8,4]] },
    // 12
    { hint: "Row 4 can not follow the rules with 1 or 2 at C4. So C4 is black.",
      set: [[17,4]] },
    // 13
    { hint: "Column C (sum 3) can not follow the rules with 1, 2 or black at C3. So C3 is 3.",
      set: [[12,3]] },
    // 14
    { hint: "Row 1 (sum 4) can not follow the rules with 2 at C1. So C1 is 1.",
      set: [[2,1]] },
    // 15
    { hint: "Column C (sum 3) can not follow the rules with 1, 3 or black at C5. So C5 is 2.",
      set: [[22,2]] },
    // 16
    { hint: "Row 1 (sum 4) can not follow the rules with 1, 2 or black at D1. So D1 is 3.",
      set: [[3,3]] },
    // 17
    { hint: "Row 4 can not follow the rules with 1 or 2 at D4. So D4 is black.",
      set: [[18,4]] },
    // 18
    { hint: "Row 5 (sum 6) can not follow the rules with 1 or 2 at B5. So B5 is 3.",
      set: [[21,3]] },
    // 19
    { hint: "Row 4 can not follow the rules with 1 at B4. So B4 is 2.",
      set: [[16,2]] },
    // 20
    { hint: "Column B can not follow the rules with 2, 3 or black at B2. So B2 is 1.",
      set: [[6,1]] },
    // 21
    { hint: "Row 2 can not follow the rules with 1 or 3 at E2. So E2 is 2.",
      set: [[9,2]] },
    // 22
    { hint: "Row 3 (sum 0) can not follow the rules with 1 at D3. So D3 is 2.",
      set: [[13,2]] },
    // 23
    { hint: "Column D can not follow the rules with 2, 3 or black at D5. So D5 is 1.",
      set: [[23,1]] },
    // 24
    { hint: "Row 3 (sum 0) can not follow the rules with 3 at E3. So E3 is 1.",
      set: [[14,1]] },
    // 25
    { hint: "Column E can not follow the rules with 1, 2 or black at E4. So E4 is 3.",
      set: [[19,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
