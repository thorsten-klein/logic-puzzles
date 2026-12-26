// Doppelblock, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('doppelblock', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZG9wcGVsYmxvY2siLCJkIjp7Im4iOjYsImMiOiIwLDIsMCw0LDAsNyw0LDAsNSw0LDQsNiIsInByZXNldCI6IjAwNDAwMDAwMDAwMDAwMjAwMDAwMTAwMDAwMDAwMDAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "Row 1 (sum 4) can not follow the rules with 4 or black at A1. A1 is 1, 2 or 3.\nRow 1 (sum 4) can not follow the rules with 1, 2, 3 or 4 at B1. So B1 is black.",
      set: [[1,5]] },
    // 2
    { hint: "Row 1 (sum 4) can not follow the rules with 4 or black at A1. A1 is 1, 2 or 3.\nRow 1 (sum 4) can not follow the rules with 1, 2, 3 or 4 at D1. So D1 is black.",
      set: [[3,5]] },
    // 3
    { hint: "Column B (sum 2) can not follow the rules with 1, 3, 4 or black at B2. So B2 is 2.",
      set: [[7,2]] },
    // 4
    { hint: "Column C (sum 0) can not follow the rules with 1, 2, 4 or black at C2. So C2 is 3.",
      set: [[8,3]] },
    // 5
    { hint: "Row 2 (sum 0) can not follow the rules with 2, 3 or black at A2. A2 is 1 or 4.\nRow 2 (sum 0) can not follow the rules with 2 or 3 at D2. D2 is 1, 4 or black.\nRow 2 (sum 0) can not follow the rules with 1, 2, 3 or 4 at E2. So E2 is black.",
      set: [[10,5]] },
    // 6
    { hint: "Column B (sum 2) can not follow the rules with 1, 2, 3 or 4 at B3. So B3 is black.",
      set: [[13,5]] },
    // 7
    { hint: "Row 3 (sum 5) can not follow the rules with 2, 3 or black at A3. A3 is 1 or 4.\nRow 3 (sum 5) can not follow the rules with 1, 2, 4 or black at D3. So D3 is 3.",
      set: [[15,3]] },
    // 8
    { hint: "Column D (sum 4) can not follow the rules with 2, 3, 4 or black at D2. So D2 is 1.",
      set: [[9,1]] },
    // 9
    { hint: "Row 2 (sum 0) can not follow the rules with 1, 2, 3 or black at A2. So A2 is 4.",
      set: [[6,4]] },
    // 10
    { hint: "Row 2 (sum 0) can not follow the rules with 1, 2, 3 or 4 at F2. So F2 is black.",
      set: [[11,5]] },
    // 11
    { hint: "Row 3 (sum 5) can not follow the rules with 2, 3 or black at A3. A3 is 1 or 4.\nRow 3 (sum 5) can not follow the rules with 1, 2, 3 or 4 at E3. So E3 is black.",
      set: [[16,5]] },
    // 12
    { hint: "Column D (sum 4) can not follow the rules with 1, 2, 3 or 4 at D4. So D4 is black.",
      set: [[21,5]] },
    // 13
    { hint: "Column A (sum 0) can not follow the rules with 4 or black at A1. A1 is 1, 2 or 3.\nColumn A (sum 0) can not follow the rules with 4 at A3. A3 is 1, 2, 3 or black.\nRow 3 (sum 5) can not follow the rules with 2, 3 or black at A3. So A3 is 1.",
      set: [[12,1]] },
    // 14
    { hint: "Row 3 (sum 5) can not follow the rules with 1, 2, 3 or black at F3. So F3 is 4.",
      set: [[17,4]] },
    // 15
    { hint: "Column A (sum 0) can not follow the rules with 1, 4 or black at A1. A1 is 2 or 3.\nColumn A (sum 0) can not follow the rules with 1 or 4 at A4. A4 is 2, 3 or black.\nColumn A (sum 0) can not follow the rules with 1, 2, 3 or 4 at A5. So A5 is black.",
      set: [[24,5]] },
    // 16
    { hint: "Column C (sum 0) can not follow the rules with 1, 2, 3 or 4 at C5. So C5 is black.",
      set: [[26,5]] },
    // 17
    { hint: "Row 5 (sum 4) can not follow the rules with 1, 2, 3 or black at B5. So B5 is 4.",
      set: [[25,4]] },
    // 18
    { hint: "Column F (sum 7) can not follow the rules with 4 or black at F1. F1 is 1, 2 or 3.\nColumn F (sum 7) can not follow the rules with 4 or black at F4. F4 is 1, 2 or 3.\nRow 4 (sum 4) can not follow the rules with 1, 2, 3 or 4 at A4. So A4 is black.",
      set: [[18,5]] },
    // 19
    { hint: "Row 4 (sum 4) can not follow the rules with 1, 2, 4 or black at B4. So B4 is 3.",
      set: [[19,3]] },
    // 20
    { hint: "Column F (sum 7) can not follow the rules with 4 or black at F1. F1 is 1, 2 or 3.\nColumn F (sum 7) can not follow the rules with 4 or black at F4. F4 is 1, 2 or 3.\nRow 4 (sum 4) can not follow the rules with 1, 2, 3 or black at E4. So E4 is 4.",
      set: [[22,4]] },
    // 21
    { hint: "Row 4 (sum 4) can not follow the rules with 1, 3, 4 or black at F4. So F4 is 2.",
      set: [[23,2]] },
    // 22
    { hint: "Column F (sum 7) can not follow the rules with 1, 2, 4 or black at F1. So F1 is 3.",
      set: [[5,3]] },
    // 23
    { hint: "Column F (sum 7) can not follow the rules with 2, 3, 4 or black at F5. So F5 is 1.",
      set: [[29,1]] },
    // 24
    { hint: "Column B (sum 2) can not follow the rules with 2, 3, 4 or black at B6. So B6 is 1.",
      set: [[31,1]] },
    // 25
    { hint: "Column C (sum 0) can not follow the rules with 1, 2, 3 or 4 at C6. So C6 is black.",
      set: [[32,5]] },
    // 26
    { hint: "Row 6 (sum 6) can not follow the rules with 1, 2, 4 or black at A6. So A6 is 3.",
      set: [[30,3]] },
    // 27
    { hint: "Column A (sum 0) can not follow the rules with 1, 3, 4 or black at A1. So A1 is 2.",
      set: [[0,2]] },
    // 28
    { hint: "Row 1 (sum 4) can not follow the rules with 2, 3, 4 or black at E1. So E1 is 1.",
      set: [[4,1]] },
    // 29
    { hint: "Column F (sum 7) can not follow the rules with 1, 2, 3 or 4 at F6. So F6 is black.",
      set: [[35,5]] },
    // 30
    { hint: "Column D (sum 4) can not follow the rules with 1, 3 or black at D5. D5 is 2 or 4.\nRow 5 (sum 4) can not follow the rules with 4 at D5. So D5 is 2.",
      set: [[27,2]] },
    // 31
    { hint: "Row 5 (sum 4) can not follow the rules with 1, 2, 4 or black at E5. So E5 is 3.",
      set: [[28,3]] },
    // 32
    { hint: "Column D (sum 4) can not follow the rules with 1, 2, 3 or black at D6. So D6 is 4.",
      set: [[33,4]] },
    // 33
    { hint: "Column E (sum 0) can not follow the rules with 1, 3, 4 or black at E6. So E6 is 2.",
      set: [[34,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
