// Doppelblock, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('doppelblock', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZG9wcGVsYmxvY2siLCJkIjp7Im4iOjYsImMiOiIyLC0xLDUsMiwzLDQsNCwyLDIsMCwzLC0xIn19',
  steps: [
    // 1
    { hint: "Row 5 (sum 3) can not follow the rules with 1, 2, 3 or 4 at C5. So C5 is black.",
      set: [[26,5]] },
    // 2
    { hint: "Column C (sum 5) can not follow the rules with 1, 2, 3 or 4 at C2. So C2 is black.",
      set: [[8,5]] },
    // 3
    { hint: "Row 3 (sum 2) can not follow the rules with 1, 2, 3 or 4 at D3. So D3 is black.",
      set: [[15,5]] },
    // 4
    { hint: "Column A (sum 2) can not follow the rules with 1, 2, 3 or 4 at A4. So A4 is black.",
      set: [[18,5]] },
    // 5
    { hint: "Row 4 (sum 0) can not follow the rules with 1, 2, 3 or 4 at B4. So B4 is black.",
      set: [[19,5]] },
    // 6
    { hint: "Column A (sum 2) can not follow the rules with 1, 3 or 4 at A5. So A5 is 2.",
      set: [[24,2]] },
    // 7
    { hint: "Column A (sum 2) can not follow the rules with 1, 2, 3 or 4 at A6. So A6 is black.",
      set: [[30,5]] },
    // 8
    { hint: "Row 2 (sum 2) can not follow the rules with 1, 3 or 4 at D2. So D2 is 2.",
      set: [[9,2]] },
    // 9
    { hint: "Column D (sum 2) can not follow the rules with 1, 2, 3 or 4 at D1. So D1 is black.",
      set: [[3,5]] },
    // 10
    { hint: "Row 2 (sum 2) can not follow the rules with 1, 2, 3 or 4 at E2. So E2 is black.",
      set: [[10,5]] },
    // 11
    { hint: "Row 5 (sum 3) can not follow the rules with 1 or 4 at D5. So D5 is 3.",
      set: [[27,3]] },
    // 12
    { hint: "Row 5 (sum 3) can not follow the rules with 1, 2 or 4 at E5. So E5 is black.",
      set: [[28,5]] },
    // 13
    { hint: "Column F (sum 4) can not follow the rules with 1 or 3 at F2. So F2 is 4.",
      set: [[11,4]] },
    // 14
    { hint: "Column F (sum 4) can not follow the rules with 1, 2, 3 or 4 at F3. So F3 is black.",
      set: [[17,5]] },
    // 15
    { hint: "Row 3 (sum 2) can not follow the rules with 1 at E3. So E3 is 2.",
      set: [[16,2]] },
    // 16
    { hint: "Column E (sum 3) can not follow the rules with 2, 3, 4 or black at E4. So E4 is 1.",
      set: [[22,1]] },
    // 17
    { hint: "Row 4 (sum 0) can not follow the rules with 1 at D4. So D4 is 4.",
      set: [[21,4]] },
    // 18
    { hint: "Column D (sum 2) can not follow the rules with 2, 3, 4 or black at D6. So D6 is 1.",
      set: [[33,1]] },
    // 19
    { hint: "Row 5 (sum 3) can not follow the rules with 1, 2, 3 or black at B5. So B5 is 4.",
      set: [[25,4]] },
    // 20
    { hint: "Row 5 (sum 3) can not follow the rules with 2 or 3 at F5. So F5 is 1.",
      set: [[29,1]] },
    // 21
    { hint: "Column A (sum 2) can not follow the rules with 1 or 3 at A3. So A3 is 4.",
      set: [[12,4]] },
    // 22
    { hint: "Column C (sum 5) can not follow the rules with 2, 3 or 4 at C1. So C1 is 1.",
      set: [[2,1]] },
    // 23
    { hint: "Column C (sum 5) can not follow the rules with 1, 2, 3 or black at C6. So C6 is 4.",
      set: [[32,4]] },
    // 24
    { hint: "Row 1 (sum 4) can not follow the rules with 1 at A1. So A1 is 3.",
      set: [[0,3]] },
    // 25
    { hint: "Column A (sum 2) can not follow the rules with 2, 3, 4 or black at A2. So A2 is 1.",
      set: [[6,1]] },
    // 26
    { hint: "Row 1 (sum 4) can not follow the rules with 1, 3 or black at B1. So B1 is 2.",
      set: [[1,2]] },
    // 27
    { hint: "Row 1 (sum 4) can not follow the rules with 3 at E1. So E1 is 4.",
      set: [[4,4]] },
    // 28
    { hint: "Column E (sum 3) can not follow the rules with 1, 2, 4 or black at E6. So E6 is 3.",
      set: [[34,3]] },
    // 29
    { hint: "Row 1 (sum 4) can not follow the rules with 2 at F1. So F1 is black.",
      set: [[5,5]] },
    // 30
    { hint: "Row 2 (sum 2) can not follow the rules with 1 or black at B2. So B2 is 3.",
      set: [[7,3]] },
    // 31
    { hint: "Row 3 (sum 2) can not follow the rules with black at B3. So B3 is 1.",
      set: [[13,1]] },
    // 32
    { hint: "Column B can not follow the rules with 1, 2, 3 or 4 at B6. So B6 is black.",
      set: [[31,5]] },
    // 33
    { hint: "Row 3 (sum 2) can not follow the rules with 2 at C3. So C3 is 3.",
      set: [[14,3]] },
    // 34
    { hint: "Column C (sum 5) can not follow the rules with 1, 3, 4 or black at C4. So C4 is 2.",
      set: [[20,2]] },
    // 35
    { hint: "Row 4 (sum 0) can not follow the rules with 2 at F4. So F4 is 3.",
      set: [[23,3]] },
    // 36
    { hint: "Column F (sum 4) can not follow the rules with 1, 3, 4 or black at F6. So F6 is 2.",
      set: [[35,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
