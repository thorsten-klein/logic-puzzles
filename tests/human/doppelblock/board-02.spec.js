// Doppelblock, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('doppelblock', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZG9wcGVsYmxvY2siLCJkIjp7Im4iOjYsImMiOiI4LDAsLTEsMywyLDUsOSwtMSwtMSwxLC0xLDQifX0',
  steps: [
    // 1
    { hint: "Row 1 (sum 9) can not follow the rules with 2 at A1. So A1 is black.",
      set: [[0,5]] },
    // 2
    { hint: "Column A (sum 8) can not follow the rules with 1, 2, 3 or 4 at A5. So A5 is black.",
      set: [[24,5]] },
    // 3
    { hint: "Column A (sum 8) can not follow the rules with 1, 3, 4 or black at A6. So A6 is 2.",
      set: [[30,2]] },
    // 4
    { hint: "Row 1 (sum 9) can not follow the rules with 1, 3 or 4 at E1. So E1 is black.",
      set: [[4,5]] },
    // 5
    { hint: "Column E (sum 2) can not follow the rules with 1, 3, 4 or black at E2. So E2 is 2.",
      set: [[10,2]] },
    // 6
    { hint: "Column E (sum 2) can not follow the rules with 1, 2, 3 or 4 at E3. So E3 is black.",
      set: [[16,5]] },
    // 7
    { hint: "Row 1 (sum 9) can not follow the rules with 2, 3, 4 or black at F1. So F1 is 1.",
      set: [[5,1]] },
    // 8
    { hint: "Row 4 (sum 1) can not follow the rules with 1, 2, 3 or 4 at B4. So B4 is black.",
      set: [[19,5]] },
    // 9
    { hint: "Row 4 (sum 1) can not follow the rules with 2, 3, 4 or black at C4. So C4 is 1.",
      set: [[20,1]] },
    // 10
    { hint: "Row 4 (sum 1) can not follow the rules with 1, 2, 3 or 4 at D4. So D4 is black.",
      set: [[21,5]] },
    // 11
    { hint: "Row 4 (sum 1) can not follow the rules with 3 at F4. So F4 is 2.",
      set: [[23,2]] },
    // 12
    { hint: "Row 6 (sum 4) can not follow the rules with 4 at F6. So F6 is black.",
      set: [[35,5]] },
    // 13
    { hint: "Column F (sum 5) can not follow the rules with 1, 2, 3 or black at F2. So F2 is 4.",
      set: [[11,4]] },
    // 14
    { hint: "Column F (sum 5) can not follow the rules with 1, 2, 3 or 4 at F3. So F3 is black.",
      set: [[17,5]] },
    // 15
    { hint: "Column F (sum 5) can not follow the rules with 1, 2, 4 or black at F5. So F5 is 3.",
      set: [[29,3]] },
    // 16
    { hint: "Row 2 can not follow the rules with 2, 3 or 4 at C2. So C2 is black.",
      set: [[8,5]] },
    // 17
    { hint: "Row 2 can not follow the rules with 1, 2 or 4 at D2. So D2 is black.",
      set: [[9,5]] },
    // 18
    { hint: "Column D (sum 3) can not follow the rules with 1, 2, 4 or black at D3. So D3 is 3.",
      set: [[15,3]] },
    // 19
    { hint: "Row 6 (sum 4) can not follow the rules with 1, 2 or 3 at B6. So B6 is 4.",
      set: [[31,4]] },
    // 20
    { hint: "Row 6 (sum 4) can not follow the rules with 2, 3 or 4 at C6. So C6 is black.",
      set: [[32,5]] },
    // 21
    { hint: "Row 5 can not follow the rules with 1, 2 or 3 at B5. So B5 is black.",
      set: [[25,5]] },
    // 22
    { hint: "Row 6 (sum 4) can not follow the rules with 2 or 4 at D6. So D6 is 1.",
      set: [[33,1]] },
    // 23
    { hint: "Row 5 can not follow the rules with 3 or 4 at E5. So E5 is 1.",
      set: [[28,1]] },
    // 24
    { hint: "Row 6 (sum 4) can not follow the rules with 4 at E6. So E6 is 3.",
      set: [[34,3]] },
    // 25
    { hint: "Column E (sum 2) can not follow the rules with 1, 2, 3 or black at E4. So E4 is 4.",
      set: [[22,4]] },
    // 26
    { hint: "Row 4 (sum 1) can not follow the rules with 1 or 4 at A4. So A4 is 3.",
      set: [[18,3]] },
    // 27
    { hint: "Row 2 can not follow the rules with 4 at A2. So A2 is 1.",
      set: [[6,1]] },
    // 28
    { hint: "Column A (sum 8) can not follow the rules with 1, 2, 3 or black at A3. So A3 is 4.",
      set: [[12,4]] },
    // 29
    { hint: "Row 2 can not follow the rules with 1 or 2 at B2. So B2 is 3.",
      set: [[7,3]] },
    // 30
    { hint: "Row 1 (sum 9) can not follow the rules with 1 at B1. So B1 is 2.",
      set: [[1,2]] },
    // 31
    { hint: "Column B (sum 0) can not follow the rules with 2, 3, 4 or black at B3. So B3 is 1.",
      set: [[13,1]] },
    // 32
    { hint: "Row 1 (sum 9) can not follow the rules with 2 or 4 at C1. So C1 is 3.",
      set: [[2,3]] },
    // 33
    { hint: "Row 1 (sum 9) can not follow the rules with 2 at D1. So D1 is 4.",
      set: [[3,4]] },
    // 34
    { hint: "Column D (sum 3) can not follow the rules with 1, 3, 4 or black at D5. So D5 is 2.",
      set: [[27,2]] },
    // 35
    { hint: "Row 3 can not follow the rules with 4 at C3. So C3 is 2.",
      set: [[14,2]] },
    // 36
    { hint: "Column C can not follow the rules with 1, 2, 3 or black at C5. So C5 is 4.",
      set: [[26,4]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
