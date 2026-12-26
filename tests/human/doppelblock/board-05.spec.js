// Doppelblock, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('doppelblock', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiZG9wcGVsYmxvY2siLCJkIjp7Im4iOjcsImMiOiIxMiw1LDUsMCw1LDExLDEsMCwwLDIsNCw5LDUsMTUiLCJwcmVzZXQiOiIwMDAwNjAwMDAwMDAwMDAwNjAwMTAwNjQwMDAwMjAwNjQwNjAwNjMwNjEwMDAwMDA2In19',
  steps: [
    // 1
    { hint: "Column F (sum 11) can not follow the rules with 1, 2, 3, 4 or 5 at F1. So F1 is black.",
      set: [[5,6]] },
    // 2
    { hint: "Column A (sum 12) can not follow the rules with 1, 2, 4 or 5 at A1. A1 is 3 or black.\nRow 1 (sum 0) can not follow the rules with black at A1. So A1 is 3.",
      set: [[0,3]] },
    // 3
    { hint: "Column A (sum 12) can not follow the rules with 1, 2, 3, 4 or 5 at A2. So A2 is black.",
      set: [[7,6]] },
    // 4
    { hint: "Row 2 (sum 0) can not follow the rules with 1, 2, 3, 4 or 5 at B2. So B2 is black.",
      set: [[8,6]] },
    // 5
    { hint: "Column B (sum 5) can not follow the rules with 5 or black at B1. B1 is 1, 2, 3 or 4.\nColumn B (sum 5) can not follow the rules with 1, 2, 3, 4 or black at B3. So B3 is 5.",
      set: [[15,5]] },
    // 6
    { hint: "Row 3 (sum 2) can not follow the rules with 1, 2, 5 or black at A3. A3 is 3 or 4.\nRow 3 (sum 2) can not follow the rules with 1, 3, 4, 5 or black at D3. So D3 is 2.",
      set: [[17,2]] },
    // 7
    { hint: "Row 3 (sum 2) can not follow the rules with 1, 2, 5 or black at A3. A3 is 3 or 4.\nRow 3 (sum 2) can not follow the rules with 1, 2, 3, 4 or 5 at E3. So E3 is black.",
      set: [[18,6]] },
    // 8
    { hint: "Column E (sum 5) can not follow the rules with 1, 2, 3, 4 or black at E2. So E2 is 5.",
      set: [[11,5]] },
    // 9
    { hint: "Column D (sum 0) can not follow the rules with 2, 3 or black at D1. D1 is 1, 4 or 5.\nColumn D (sum 0) can not follow the rules with 2, 3 or black at D2. D2 is 1, 4 or 5.\nColumn D (sum 0) can not follow the rules with 1, 2, 3, 4 or 5 at D4. So D4 is black.",
      set: [[24,6]] },
    // 10
    { hint: "Column C (sum 5) can not follow the rules with 1, 4 or black at C1. C1 is 2, 3 or 5.\nColumn C (sum 5) can not follow the rules with 1, 4 or black at C2. C2 is 2, 3 or 5.\nColumn C (sum 5) can not follow the rules with 2, 3, 4, 5 or black at C5. So C5 is 1.",
      set: [[30,1]] },
    // 11
    { hint: "Row 5 (sum 9) can not follow the rules with 1, 2, 4, 5 or black at B5. So B5 is 3.",
      set: [[29,3]] },
    // 12
    { hint: "Row 5 (sum 9) can not follow the rules with 1, 2, 3, 4 or black at F5. So F5 is 5.",
      set: [[33,5]] },
    // 13
    { hint: "Column A (sum 12) can not follow the rules with 2, 3 or black at A3. A3 is 1, 4 or 5.\nRow 3 (sum 2) can not follow the rules with 1 or 5 at A3. So A3 is 4.",
      set: [[14,4]] },
    // 14
    { hint: "Row 3 (sum 2) can not follow the rules with 1, 2, 4, 5 or black at G3. So G3 is 3.",
      set: [[20,3]] },
    // 15
    { hint: "Row 6 (sum 5) can not follow the rules with 1, 2, 3 or black at A6. A6 is 4 or 5.\nRow 6 (sum 5) can not follow the rules with 1, 2, 3 or black at B6. B6 is 4 or 5.\nRow 6 (sum 5) can not follow the rules with 1, 3, 4, 5 or black at E6. So E6 is 2.",
      set: [[39,2]] },
    // 16
    { hint: "Column A (sum 12) can not follow the rules with 2, 3, 4 or black at A4. A4 is 1 or 5.\nColumn A (sum 12) can not follow the rules with 2, 3, 4 or black at A6. A6 is 1 or 5.\nColumn A (sum 12) can not follow the rules with 1, 2, 3, 4 or 5 at A7. So A7 is black.",
      set: [[42,6]] },
    // 17
    { hint: "Column F (sum 11) can not follow the rules with 1, 4, 5 or black at F2. F2 is 2 or 3.\nColumn F (sum 11) can not follow the rules with 1, 4, 5 or black at F4. F4 is 2 or 3.\nColumn F (sum 11) can not follow the rules with 1, 2, 3, 5 or black at F7. So F7 is 4.",
      set: [[47,4]] },
    // 18
    { hint: "Column A (sum 12) can not follow the rules with 2, 3, 4 or black at A4. A4 is 1 or 5.\nColumn A (sum 12) can not follow the rules with 2, 3, 4 or black at A6. A6 is 1 or 5.\nRow 6 (sum 5) can not follow the rules with 1 at A6. So A6 is 5.",
      set: [[35,5]] },
    // 19
    { hint: "Column A (sum 12) can not follow the rules with 2, 3, 4, 5 or black at A4. So A4 is 1.",
      set: [[21,1]] },
    // 20
    { hint: "Row 6 (sum 5) can not follow the rules with 1, 2, 3, 5 or black at B6. So B6 is 4.",
      set: [[36,4]] },
    // 21
    { hint: "Column E (sum 5) can not follow the rules with 2, 4, 5 or black at E4. E4 is 1 or 3.\nRow 4 (sum 4) can not follow the rules with 1 at E4. So E4 is 3.",
      set: [[25,3]] },
    // 22
    { hint: "Column F (sum 11) can not follow the rules with 1, 4, 5 or black at F2. F2 is 2 or 3.\nColumn F (sum 11) can not follow the rules with 1, 4, 5 or black at F4. F4 is 2 or 3.\nRow 4 (sum 4) can not follow the rules with 3 at F4. So F4 is 2.",
      set: [[26,2]] },
    // 23
    { hint: "Column F (sum 11) can not follow the rules with 1, 2, 4, 5 or black at F2. So F2 is 3.",
      set: [[12,3]] },
    // 24
    { hint: "Row 4 (sum 4) can not follow the rules with 1, 2, 3, 4 or black at G4. So G4 is 5.",
      set: [[27,5]] },
    // 25
    { hint: "Column C (sum 5) can not follow the rules with 1, 4 or black at C1. C1 is 2, 3 or 5.\nColumn C (sum 5) can not follow the rules with 1, 4 or black at C2. C2 is 2, 3 or 5.\nRow 2 (sum 0) can not follow the rules with 3 or 5 at C2. So C2 is 2.",
      set: [[9,2]] },
    // 26
    { hint: "Column C (sum 5) can not follow the rules with 1, 2, 4 or black at C1. C1 is 3 or 5.\nRow 1 (sum 0) can not follow the rules with 3, 5 or black at B1. B1 is 1, 2 or 4.\nRow 1 (sum 0) can not follow the rules with 3 at C1. So C1 is 5.",
      set: [[2,5]] },
    // 27
    { hint: "Column C (sum 5) can not follow the rules with 1, 2, 4, 5 or black at C7. So C7 is 3.",
      set: [[44,3]] },
    // 28
    { hint: "Column E (sum 5) can not follow the rules with 2, 3, 4, 5 or black at E7. So E7 is 1.",
      set: [[46,1]] },
    // 29
    { hint: "Column G (sum 1) can not follow the rules with 1, 3, 5 or black at G1. G1 is 2 or 4.\nColumn G (sum 1) can not follow the rules with 1, 3, 5 or black at G2. G2 is 2 or 4.\nRow 2 (sum 0) can not follow the rules with 2, 3, 4, 5 or black at D2. So D2 is 1.",
      set: [[10,1]] },
    // 30
    { hint: "Row 2 (sum 0) can not follow the rules with 1, 2, 3, 5 or black at G2. So G2 is 4.",
      set: [[13,4]] },
    // 31
    { hint: "Column G (sum 1) can not follow the rules with 1, 3, 4, 5 or black at G1. So G1 is 2.",
      set: [[6,2]] },
    // 32
    { hint: "Column B (sum 5) can not follow the rules with 3, 4, 5 or black at B1. B1 is 1 or 2.\nRow 1 (sum 0) can not follow the rules with 2 at B1. So B1 is 1.",
      set: [[1,1]] },
    // 33
    { hint: "Row 1 (sum 0) can not follow the rules with 1, 2, 3, 5 or black at D1. So D1 is 4.",
      set: [[3,4]] },
    // 34
    { hint: "Column B (sum 5) can not follow the rules with 1, 3, 4, 5 or black at B7. So B7 is 2.",
      set: [[43,2]] },
    // 35
    { hint: "Column D (sum 0) can not follow the rules with 1, 2, 3, 4 or black at D7. So D7 is 5.",
      set: [[45,5]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
