// Doppelblock, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('doppelblock', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiZG9wcGVsYmxvY2siLCJkIjp7Im4iOjcsImMiOiI4LDEwLDEwLDEsNSw3LDEsMTMsMTAsNCwxNSw0LDQsMCIsInByZXNldCI6IjAwMDAwNjIwMDQwMDAwMDAwMDYyMDAwMDAwNDYxMjA2MDAwMDAwMTAwMDAwMDAwMDUifX0',
  steps: [
    // 1
    { hint: "Row 1 (sum 13) can not follow the rules with 1, 2, 3, 4 or 5 at A1. So A1 is black.",
      set: [[0,6]] },
    // 2
    { hint: "Column F (sum 7) can not follow the rules with 2, 3, 4, 5 or black at F2. So F2 is 1.",
      set: [[12,1]] },
    // 3
    { hint: "Row 2 (sum 10) can not follow the rules with 1, 2, 3, 4 or black at A2. So A2 is 5.",
      set: [[7,5]] },
    // 4
    { hint: "Row 2 (sum 10) can not follow the rules with 1, 2, 3, 4 or 5 at B2. So B2 is black.",
      set: [[8,6]] },
    // 5
    { hint: "Row 2 (sum 10) can not follow the rules with 1, 4, 5 or black at D2. D2 is 2 or 3.\nRow 2 (sum 10) can not follow the rules with 1, 4, 5 or black at E2. E2 is 2 or 3.\nRow 2 (sum 10) can not follow the rules with 1, 2, 3, 4 or 5 at G2. So G2 is black.",
      set: [[13,6]] },
    // 6
    { hint: "Column A (sum 8) can not follow the rules with 1, 2, 4, 5 or black at A3. So A3 is 3.",
      set: [[14,3]] },
    // 7
    { hint: "Row 3 (sum 4) can not follow the rules with 2, 3, 4 or black at B3. B3 is 1 or 5.\nRow 3 (sum 4) can not follow the rules with 1, 2, 3, 4 or 5 at C3. So C3 is black.",
      set: [[16,6]] },
    // 8
    { hint: "Column C (sum 10) can not follow the rules with 2, 3, 4, 5 or black at C1. So C1 is 1.",
      set: [[2,1]] },
    // 9
    { hint: "Row 3 (sum 4) can not follow the rules with 2, 3, 4 or black at B3. B3 is 1 or 5.\nRow 3 (sum 4) can not follow the rules with 1, 2, 3, 5 or black at D3. So D3 is 4.",
      set: [[17,4]] },
    // 10
    { hint: "Column G (sum 1) can not follow the rules with 2, 3, 4, 5 or black at G3. So G3 is 1.",
      set: [[20,1]] },
    // 11
    { hint: "Row 3 (sum 4) can not follow the rules with 1, 2, 3, 4 or black at B3. So B3 is 5.",
      set: [[15,5]] },
    // 12
    { hint: "Column A (sum 8) can not follow the rules with 1, 2, 3, 4 or 5 at A4. So A4 is black.",
      set: [[21,6]] },
    // 13
    { hint: "Column B (sum 10) can not follow the rules with 2, 3, 5 or black at B1. B1 is 1 or 4.\nColumn B (sum 10) can not follow the rules with 1, 2, 4, 5 or black at B4. So B4 is 3.",
      set: [[22,3]] },
    // 14
    { hint: "Row 5 (sum 4) can not follow the rules with 1, 2, 4 or black at C5. C5 is 3 or 5.\nRow 5 (sum 4) can not follow the rules with 1, 2, 3, 5 or black at E5. So E5 is 4.",
      set: [[32,4]] },
    // 15
    { hint: "Column F (sum 7) can not follow the rules with 1, 2, 3, 4 or 5 at F5. So F5 is black.",
      set: [[33,6]] },
    // 16
    { hint: "Column B (sum 10) can not follow the rules with 2, 3, 5 or black at B1. B1 is 1 or 4.\nColumn B (sum 10) can not follow the rules with 1, 2, 3, 4 or 5 at B6. So B6 is black.",
      set: [[36,6]] },
    // 17
    { hint: "Row 6 (sum 4) can not follow the rules with 1, 3 or black at A6. A6 is 2, 4 or 5.\nRow 6 (sum 4) can not follow the rules with 1, 2, 4, 5 or black at C6. So C6 is 3.",
      set: [[37,3]] },
    // 18
    { hint: "Row 6 (sum 4) can not follow the rules with 1, 3 or black at A6. A6 is 2, 4 or 5.\nRow 6 (sum 4) can not follow the rules with 1, 2, 3, 4 or 5 at E6. So E6 is black.",
      set: [[39,6]] },
    // 19
    { hint: "Column E (sum 5) can not follow the rules with 1, 4 or black at E1. E1 is 2, 3 or 5.\nColumn E (sum 5) can not follow the rules with 1, 4 or black at E2. E2 is 2, 3 or 5.\nColumn E (sum 5) can not follow the rules with 2, 3, 4, 5 or black at E4. So E4 is 1.",
      set: [[25,1]] },
    // 20
    { hint: "Column B (sum 10) can not follow the rules with 2, 3, 5 or black at B1. B1 is 1 or 4.\nRow 1 (sum 13) can not follow the rules with 1 at B1. So B1 is 4.",
      set: [[1,4]] },
    // 21
    { hint: "Column C (sum 10) can not follow the rules with 1, 3, 4 or black at C4. C4 is 2 or 5.\nColumn C (sum 10) can not follow the rules with 1, 3, 4 or black at C5. C5 is 2 or 5.\nRow 5 (sum 4) can not follow the rules with 2 at C5. So C5 is 5.",
      set: [[30,5]] },
    // 22
    { hint: "Column C (sum 10) can not follow the rules with 1, 3, 4, 5 or black at C4. So C4 is 2.",
      set: [[23,2]] },
    // 23
    { hint: "Row 4 (sum 15) can not follow the rules with 1, 2, 3, 4 or black at D4. So D4 is 5.",
      set: [[24,5]] },
    // 24
    { hint: "Row 5 (sum 4) can not follow the rules with 1, 2, 4, 5 or black at G5. So G5 is 3.",
      set: [[34,3]] },
    // 25
    { hint: "Column G (sum 1) can not follow the rules with 1, 2, 3, 5 or black at G6. So G6 is 4.",
      set: [[41,4]] },
    // 26
    { hint: "Column B (sum 10) can not follow the rules with 2, 3, 4, 5 or black at B7. So B7 is 1.",
      set: [[43,1]] },
    // 27
    { hint: "Column C (sum 10) can not follow the rules with 1, 2, 3, 4 or 5 at C7. So C7 is black.",
      set: [[44,6]] },
    // 28
    { hint: "Column D (sum 1) can not follow the rules with 1, 4, 5 or black at D1. D1 is 2 or 3.\nColumn D (sum 1) can not follow the rules with 1, 4, 5 or black at D2. D2 is 2 or 3.\nColumn D (sum 1) can not follow the rules with 1, 2, 3, 4 or 5 at D7. So D7 is black.",
      set: [[45,6]] },
    // 29
    { hint: "Column D (sum 1) can not follow the rules with 1, 4, 5 or black at D1. D1 is 2 or 3.\nRow 1 (sum 13) can not follow the rules with 2 at D1. So D1 is 3.",
      set: [[3,3]] },
    // 30
    { hint: "Row 1 (sum 13) can not follow the rules with 1, 2, 3, 4 or black at E1. So E1 is 5.",
      set: [[4,5]] },
    // 31
    { hint: "Column D (sum 1) can not follow the rules with 1, 3, 4, 5 or black at D2. So D2 is 2.",
      set: [[10,2]] },
    // 32
    { hint: "Row 2 (sum 10) can not follow the rules with 1, 2, 4, 5 or black at E2. So E2 is 3.",
      set: [[11,3]] },
    // 33
    { hint: "Column E (sum 5) can not follow the rules with 1, 3, 4, 5 or black at E7. So E7 is 2.",
      set: [[46,2]] },
    // 34
    { hint: "Column A (sum 8) can not follow the rules with 1, 3, 5 or black at A6. A6 is 2 or 4.\nRow 6 (sum 4) can not follow the rules with 4 at A6. So A6 is 2.",
      set: [[35,2]] },
    // 35
    { hint: "Row 6 (sum 4) can not follow the rules with 1, 2, 3, 4 or black at F6. So F6 is 5.",
      set: [[40,5]] },
    // 36
    { hint: "Column A (sum 8) can not follow the rules with 1, 2, 3, 5 or black at A7. So A7 is 4.",
      set: [[42,4]] },
    // 37
    { hint: "Column F (sum 7) can not follow the rules with 1, 2, 4, 5 or black at F7. So F7 is 3.",
      set: [[47,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
