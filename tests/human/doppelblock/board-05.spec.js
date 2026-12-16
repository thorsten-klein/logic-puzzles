// Doppelblock, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('doppelblock', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiZG9wcGVsYmxvY2siLCJkIjp7Im4iOjcsImMiOiI2LDQsMTQsMTAsMTAsMTEsMSwwLDAsNywxNSwyLDUsNyJ9fQ',
  steps: [
    // 1
    { hint: "Row 4 (sum 15) can not follow the rules with 1, 2, 3, 4 or 5 at A4. So A4 is black.",
      set: [[21,6]] },
    // 2
    { hint: "Row 4 (sum 15) can not follow the rules with 1, 2, 3, 4 or 5 at G4. So G4 is black.",
      set: [[27,6]] },
    // 3
    { hint: "Row 3 (sum 7) can not follow the rules with 1, 2, 3, 4 or 5 at B3. So B3 is black.",
      set: [[15,6]] },
    // 4
    { hint: "Row 5 (sum 2) can not follow the rules with 1, 2, 3, 4 or 5 at D5. So D5 is black.",
      set: [[31,6]] },
    // 5
    { hint: "Column D (sum 10) can not follow the rules with 1, 2, 3, 4 or 5 at D1. So D1 is black.",
      set: [[3,6]] },
    // 6
    { hint: "Row 2 (sum 0) can not follow the rules with 1, 2, 3, 4 or 5 at F2. So F2 is black.",
      set: [[12,6]] },
    // 7
    { hint: "Row 3 (sum 7) can not follow the rules with 1, 2, 3, 4 or 5 at E3. So E3 is black.",
      set: [[18,6]] },
    // 8
    { hint: "Column E (sum 10) can not follow the rules with 1, 2, 3, 4 or 5 at E7. So E7 is black.",
      set: [[46,6]] },
    // 9
    { hint: "Row 1 (sum 0) can not follow the rules with 1 at C1. So C1 is black.",
      set: [[2,6]] },
    // 10
    { hint: "Column C (sum 14) can not follow the rules with 1, 2, 3, 4 or 5 at C6. So C6 is black.",
      set: [[37,6]] },
    // 11
    { hint: "Column C (sum 14) can not follow the rules with 2, 3, 4, 5 or black at C7. So C7 is 1.",
      set: [[44,1]] },
    // 12
    { hint: "Row 2 (sum 0) can not follow the rules with 2, 3, 4 or 5 at G2. So G2 is black.",
      set: [[13,6]] },
    // 13
    { hint: "Column G (sum 1) can not follow the rules with 2, 3, 4, 5 or black at G3. So G3 is 1.",
      set: [[20,1]] },
    // 14
    { hint: "Row 5 (sum 2) can not follow the rules with 1, 2, 3 or 5 at B5. So B5 is black.",
      set: [[29,6]] },
    // 15
    { hint: "Column B (sum 4) can not follow the rules with 1, 2, 3, 5 or black at B4. So B4 is 4.",
      set: [[22,4]] },
    // 16
    { hint: "Row 5 (sum 2) can not follow the rules with 3, 4 or 5 at C5. So C5 is 2.",
      set: [[30,2]] },
    // 17
    { hint: "Row 6 (sum 5) can not follow the rules with 1, 2, 3 or 5 at F6. So F6 is black.",
      set: [[40,6]] },
    // 18
    { hint: "Row 7 (sum 7) can not follow the rules with 1, 2, 3, 4 or 5 at A7. So A7 is black.",
      set: [[42,6]] },
    // 19
    { hint: "Row 7 (sum 7) can not follow the rules with 1, 3 or 5 at B7. So B7 is 2.",
      set: [[43,2]] },
    // 20
    { hint: "Row 7 (sum 7) can not follow the rules with 1, 2 or 3 at D7. So D7 is 4.",
      set: [[45,4]] },
    // 21
    { hint: "Column D (sum 10) can not follow the rules with 2, 3, 4, 5 or black at D6. So D6 is 1.",
      set: [[38,1]] },
    // 22
    { hint: "Row 4 (sum 15) can not follow the rules with 2, 3, 4 or 5 at E4. So E4 is 1.",
      set: [[25,1]] },
    // 23
    { hint: "Row 5 (sum 2) can not follow the rules with 2, 4 or 5 at A5. So A5 is 1.",
      set: [[28,1]] },
    // 24
    { hint: "Column A (sum 6) can not follow the rules with 1, 2, 3, 4 or black at A6. So A6 is 5.",
      set: [[35,5]] },
    // 25
    { hint: "Row 2 (sum 0) can not follow the rules with 3 or 5 at B2. So B2 is 1.",
      set: [[8,1]] },
    // 26
    { hint: "Row 1 (sum 0) can not follow the rules with 3 at F1. So F1 is 1.",
      set: [[5,1]] },
    // 27
    { hint: "Column F (sum 11) can not follow the rules with 1, 2, 4, 5 or black at F7. So F7 is 3.",
      set: [[47,3]] },
    // 28
    { hint: "Row 5 (sum 2) can not follow the rules with 2, 4 or 5 at G5. So G5 is 3.",
      set: [[34,3]] },
    // 29
    { hint: "Row 6 (sum 5) can not follow the rules with 5 at B6. So B6 is 3.",
      set: [[36,3]] },
    // 30
    { hint: "Column B (sum 4) can not follow the rules with 1, 2, 3, 4 or black at B1. So B1 is 5.",
      set: [[1,5]] },
    // 31
    { hint: "Row 6 (sum 5) can not follow the rules with 5 at E6. So E6 is 4.",
      set: [[39,4]] },
    // 32
    { hint: "Column E (sum 10) can not follow the rules with 1, 2, 3, 4 or black at E5. So E5 is 5.",
      set: [[32,5]] },
    // 33
    { hint: "Row 5 (sum 2) can not follow the rules with 2 or 5 at F5. So F5 is 4.",
      set: [[33,4]] },
    // 34
    { hint: "Row 3 (sum 7) can not follow the rules with 3 or 4 at A3. So A3 is 2.",
      set: [[14,2]] },
    // 35
    { hint: "Row 3 (sum 7) can not follow the rules with 3 or 5 at C3. So C3 is 4.",
      set: [[16,4]] },
    // 36
    { hint: "Row 2 (sum 0) can not follow the rules with 3 at A2. So A2 is 4.",
      set: [[7,4]] },
    // 37
    { hint: "Column A (sum 6) can not follow the rules with 1, 2, 4, 5 or black at A1. So A1 is 3.",
      set: [[0,3]] },
    // 38
    { hint: "Row 1 (sum 0) can not follow the rules with 3 at E1. So E1 is 2.",
      set: [[4,2]] },
    // 39
    { hint: "Column E (sum 10) can not follow the rules with 1, 2, 4, 5 or black at E2. So E2 is 3.",
      set: [[11,3]] },
    // 40
    { hint: "Row 1 (sum 0) can not follow the rules with 2 or 5 at G1. So G1 is 4.",
      set: [[6,4]] },
    // 41
    { hint: "Row 2 (sum 0) can not follow the rules with 3 at C2. So C2 is 5.",
      set: [[9,5]] },
    // 42
    { hint: "Column C (sum 14) can not follow the rules with 1, 2, 4, 5 or black at C4. So C4 is 3.",
      set: [[23,3]] },
    // 43
    { hint: "Row 2 (sum 0) can not follow the rules with 3 or 5 at D2. So D2 is 2.",
      set: [[10,2]] },
    // 44
    { hint: "Row 3 (sum 7) can not follow the rules with 5 at D3. So D3 is 3.",
      set: [[17,3]] },
    // 45
    { hint: "Column D (sum 10) can not follow the rules with 1, 2, 3, 4 or black at D4. So D4 is 5.",
      set: [[24,5]] },
    // 46
    { hint: "Row 3 (sum 7) can not follow the rules with 2 at F3. So F3 is 5.",
      set: [[19,5]] },
    // 47
    { hint: "Column F (sum 11) can not follow the rules with 1, 3, 4, 5 or black at F4. So F4 is 2.",
      set: [[26,2]] },
    // 48
    { hint: "Row 6 (sum 5) can not follow the rules with 5 at G6. So G6 is 2.",
      set: [[41,2]] },
    // 49
    { hint: "Column G (sum 1) can not follow the rules with 1, 2, 3, 4 or black at G7. So G7 is 5.",
      set: [[48,5]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
