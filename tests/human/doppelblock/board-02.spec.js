// Doppelblock, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('doppelblock', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZG9wcGVsYmxvY2siLCJkIjp7Im4iOjYsImMiOiIwLDIsMTAsMiw3LDMsNCw4LDUsNiwwLDAiLCJwcmVzZXQiOiIwMDAwMDAwMDAwNTIwMDAwMDA0MDAwMDAwMDA1NTAwNTUwMDAifX0',
  steps: [
    // 1
    { hint: "Column C (sum 10) can not follow the rules with 1, 2, 3 or 4 at C1. So C1 is black.",
      set: [[2,5]] },
    // 2
    { hint: "Row 2 (sum 8) can not follow the rules with 1, 2, 3 or 4 at A2. So A2 is black.",
      set: [[6,5]] },
    // 3
    { hint: "Column D (sum 2) can not follow the rules with 2 or black at D1. D1 is 1, 3 or 4.\nColumn D (sum 2) can not follow the rules with 2 or black at D2. D2 is 1, 3 or 4.\nColumn D (sum 2) can not follow the rules with 1, 2, 3 or 4 at D3. So D3 is black.",
      set: [[15,5]] },
    // 4
    { hint: "Row 3 (sum 5) can not follow the rules with 1, 2, 3 or 4 at A3. So A3 is black.",
      set: [[12,5]] },
    // 5
    { hint: "Column A (sum 0) can not follow the rules with 4 or black at A1. A1 is 1, 2 or 3.\nColumn E (sum 7) can not follow the rules with 3, 4 or black at E1. E1 is 1 or 2.\nRow 1 (sum 4) can not follow the rules with 1 or 3 at A1. So A1 is 2.",
      set: [[0,2]] },
    // 6
    { hint: "Column E (sum 7) can not follow the rules with 3, 4 or black at E1. E1 is 1 or 2.\nRow 1 (sum 4) can not follow the rules with 1, 2, 3 or black at B1. So B1 is 4.",
      set: [[1,4]] },
    // 7
    { hint: "Row 1 (sum 4) can not follow the rules with 2, 4 or black at D1. D1 is 1 or 3.\nRow 1 (sum 4) can not follow the rules with 2, 4 or black at E1. E1 is 1 or 3.\nRow 1 (sum 4) can not follow the rules with 1, 2, 3 or 4 at F1. So F1 is black.",
      set: [[5,5]] },
    // 8
    { hint: "Column F (sum 3) can not follow the rules with 2, 3, 4 or black at F3. So F3 is 1.",
      set: [[17,1]] },
    // 9
    { hint: "Row 3 (sum 5) can not follow the rules with 1, 4 or black at B3. B3 is 2 or 3.\nRow 3 (sum 5) can not follow the rules with 1, 4 or black at C3. C3 is 2 or 3.\nRow 3 (sum 5) can not follow the rules with 1, 2, 3 or black at E3. So E3 is 4.",
      set: [[16,4]] },
    // 10
    { hint: "Column B (sum 2) can not follow the rules with 2, 4 or black at B2. B2 is 1 or 3.\nColumn B (sum 2) can not follow the rules with 2, 4 or black at B3. B3 is 1 or 3.\nColumn B (sum 2) can not follow the rules with 1, 2, 3 or 4 at B4. So B4 is black.",
      set: [[19,5]] },
    // 11
    { hint: "Column D (sum 2) can not follow the rules with 2 or black at D1. D1 is 1, 3 or 4.\nColumn D (sum 2) can not follow the rules with 2 or black at D2. D2 is 1, 3 or 4.\nColumn D (sum 2) can not follow the rules with 1, 3, 4 or black at D4. So D4 is 2.",
      set: [[21,2]] },
    // 12
    { hint: "Column E (sum 7) can not follow the rules with 3, 4 or black at E1. E1 is 1 or 2.\nColumn E (sum 7) can not follow the rules with 1, 2, 4 or black at E4. So E4 is 3.",
      set: [[22,3]] },
    // 13
    { hint: "Row 4 (sum 6) can not follow the rules with 2, 3, 4 or black at C4. So C4 is 1.",
      set: [[20,1]] },
    // 14
    { hint: "Column F (sum 3) can not follow the rules with 1, 2, 3 or 4 at F4. So F4 is black.",
      set: [[23,5]] },
    // 15
    { hint: "Column B (sum 2) can not follow the rules with 2, 4 or black at B2. B2 is 1 or 3.\nColumn B (sum 2) can not follow the rules with 2, 4 or black at B3. B3 is 1 or 3.\nColumn B (sum 2) can not follow the rules with 1, 3, 4 or black at B5. So B5 is 2.",
      set: [[25,2]] },
    // 16
    { hint: "Column E (sum 7) can not follow the rules with 3, 4 or black at E1. E1 is 1 or 2.\nRow 1 (sum 4) can not follow the rules with 1, 2, 4 or black at D1. So D1 is 3.",
      set: [[3,3]] },
    // 17
    { hint: "Row 1 (sum 4) can not follow the rules with 2, 3, 4 or black at E1. So E1 is 1.",
      set: [[4,1]] },
    // 18
    { hint: "Column E (sum 7) can not follow the rules with 1, 3, 4 or black at E6. So E6 is 2.",
      set: [[34,2]] },
    // 19
    { hint: "Column B (sum 2) can not follow the rules with 2, 4 or black at B2. B2 is 1 or 3.\nColumn B (sum 2) can not follow the rules with 2, 4 or black at B3. B3 is 1 or 3.\nRow 3 (sum 5) can not follow the rules with 1 at B3. So B3 is 3.",
      set: [[13,3]] },
    // 20
    { hint: "Column B (sum 2) can not follow the rules with 2, 3, 4 or black at B2. So B2 is 1.",
      set: [[7,1]] },
    // 21
    { hint: "Row 3 (sum 5) can not follow the rules with 1, 3, 4 or black at C3. So C3 is 2.",
      set: [[14,2]] },
    // 22
    { hint: "Column D (sum 2) can not follow the rules with 2, 3 or black at D2. D2 is 1 or 4.\nRow 2 (sum 8) can not follow the rules with 1, 2, 4 or black at C2. So C2 is 3.",
      set: [[8,3]] },
    // 23
    { hint: "Row 2 (sum 8) can not follow the rules with 1, 2, 3 or black at D2. So D2 is 4.",
      set: [[9,4]] },
    // 24
    { hint: "Column C (sum 10) can not follow the rules with 1, 2, 3 or black at C5. So C5 is 4.",
      set: [[26,4]] },
    // 25
    { hint: "Column D (sum 2) can not follow the rules with 2, 3, 4 or black at D6. So D6 is 1.",
      set: [[33,1]] },
    // 26
    { hint: "Column F (sum 3) can not follow the rules with 1, 2 or black at F5. F5 is 3 or 4.\nRow 5 (sum 0) can not follow the rules with 2, 3, 4 or black at A5. So A5 is 1.",
      set: [[24,1]] },
    // 27
    { hint: "Row 5 (sum 0) can not follow the rules with 1, 2, 4 or black at F5. So F5 is 3.",
      set: [[29,3]] },
    // 28
    { hint: "Column A (sum 0) can not follow the rules with 1, 2, 4 or black at A6. So A6 is 3.",
      set: [[30,3]] },
    // 29
    { hint: "Column F (sum 3) can not follow the rules with 1, 2, 3 or black at F6. So F6 is 4.",
      set: [[35,4]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
