// Doppelblock, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('doppelblock', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZG9wcGVsYmxvY2siLCJkIjp7Im4iOjUsImMiOiIwLDQsNCwwLDYsMSwzLDQsMSw1In19',
  steps: [
    // 1
    { hint: "Column E (sum 6) can not follow the rules with 1, 2 or 3 at E1. So E1 is black.",
      set: [[4,4]] },
    // 2
    { hint: "Row 1 (sum 1) can not follow the rules with 1 or black at A1. A1 is 2 or 3.\nRow 1 (sum 1) can not follow the rules with 1 or black at B1. B1 is 2 or 3.\nRow 1 (sum 1) can not follow the rules with 1, 2 or 3 at C1. So C1 is black.",
      set: [[2,4]] },
    // 3
    { hint: "Row 1 (sum 1) can not follow the rules with 1 or black at A1. A1 is 2 or 3.\nRow 1 (sum 1) can not follow the rules with 1 or black at B1. B1 is 2 or 3.\nRow 1 (sum 1) can not follow the rules with 2, 3 or black at D1. So D1 is 1.",
      set: [[3,1]] },
    // 4
    { hint: "Column B (sum 4) can not follow the rules with 1 or 3 at B1. B1 is 2 or black.\nRow 1 (sum 1) can not follow the rules with 1, 2 or black at A1. So A1 is 3.",
      set: [[0,3]] },
    // 5
    { hint: "Row 1 (sum 1) can not follow the rules with 1, 3 or black at B1. So B1 is 2.",
      set: [[1,2]] },
    // 6
    { hint: "Column B (sum 4) can not follow the rules with 1, 2 or 3 at B2. So B2 is black.",
      set: [[6,4]] },
    // 7
    { hint: "Column A (sum 0) can not follow the rules with 3 at A2. A2 is 1, 2 or black.\nRow 2 (sum 3) can not follow the rules with black at A2. A2 is 1 or 2.\nRow 2 (sum 3) can not follow the rules with 1, 2 or black at C2. So C2 is 3.",
      set: [[7,3]] },
    // 8
    { hint: "Row 2 (sum 3) can not follow the rules with 3 or black at A2. A2 is 1 or 2.\nRow 2 (sum 3) can not follow the rules with 1, 2 or 3 at D2. So D2 is black.",
      set: [[8,4]] },
    // 9
    { hint: "Column C (sum 4) can not follow the rules with 2, 3 or black at C3. So C3 is 1.",
      set: [[12,1]] },
    // 10
    { hint: "Column D (sum 0) can not follow the rules with 1, 2 or 3 at D3. So D3 is black.",
      set: [[13,4]] },
    // 11
    { hint: "Row 3 (sum 4) can not follow the rules with 1, 2 or 3 at A3. So A3 is black.",
      set: [[10,4]] },
    // 12
    { hint: "Row 3 (sum 4) can not follow the rules with 1, 2 or black at B3. So B3 is 3.",
      set: [[11,3]] },
    // 13
    { hint: "Row 3 (sum 4) can not follow the rules with 1, 3 or black at E3. So E3 is 2.",
      set: [[14,2]] },
    // 14
    { hint: "Column B (sum 4) can not follow the rules with 2, 3 or black at B4. So B4 is 1.",
      set: [[16,1]] },
    // 15
    { hint: "Row 4 (sum 1) can not follow the rules with 1, 2 or 3 at A4. So A4 is black.",
      set: [[15,4]] },
    // 16
    { hint: "Column C (sum 4) can not follow the rules with 1, 2 or 3 at C4. So C4 is black.",
      set: [[17,4]] },
    // 17
    { hint: "Column B (sum 4) can not follow the rules with 1, 2 or 3 at B5. So B5 is black.",
      set: [[21,4]] },
    // 18
    { hint: "Row 5 (sum 5) can not follow the rules with 2, 3 or black at A5. So A5 is 1.",
      set: [[20,1]] },
    // 19
    { hint: "Column A (sum 0) can not follow the rules with 1, 3 or black at A2. So A2 is 2.",
      set: [[5,2]] },
    // 20
    { hint: "Row 2 (sum 3) can not follow the rules with 2, 3 or black at E2. So E2 is 1.",
      set: [[9,1]] },
    // 21
    { hint: "Column E (sum 6) can not follow the rules with 1, 2 or black at E4. So E4 is 3.",
      set: [[19,3]] },
    // 22
    { hint: "Row 4 (sum 1) can not follow the rules with 1, 3 or black at D4. So D4 is 2.",
      set: [[18,2]] },
    // 23
    { hint: "Column C (sum 4) can not follow the rules with 1, 3 or black at C5. So C5 is 2.",
      set: [[22,2]] },
    // 24
    { hint: "Column D (sum 0) can not follow the rules with 1, 2 or black at D5. So D5 is 3.",
      set: [[23,3]] },
    // 25
    { hint: "Column E (sum 6) can not follow the rules with 1, 2 or 3 at E5. So E5 is black.",
      set: [[24,4]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
