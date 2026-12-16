// Doppelblock, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('doppelblock', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiZG9wcGVsYmxvY2siLCJkIjp7Im4iOjcsImMiOiIzLC0xLDYsNSwtMSw3LC0xLDIsLTEsMTEsLTEsMTUsMTMsMTAifX0',
  steps: [
    // 1
    { hint: "Row 5 (sum 15) can not follow the rules with 1, 2, 3, 4 or 5 at A5. So A5 is black.",
      set: [[28,6]] },
    // 2
    { hint: "Row 5 (sum 15) can not follow the rules with 1, 2, 3, 4 or 5 at G5. So G5 is black.",
      set: [[34,6]] },
    // 3
    { hint: "Row 6 (sum 13) can not follow the rules with 1, 3, 4 or 5 at A6. So A6 is 2.",
      set: [[35,2]] },
    // 4
    { hint: "Column A (sum 3) can not follow the rules with 1, 2, 3, 4 or 5 at A3. So A3 is black.",
      set: [[14,6]] },
    // 5
    { hint: "Column A (sum 3) can not follow the rules with 1, 2, 4, 5 or black at A4. So A4 is 3.",
      set: [[21,3]] },
    // 6
    { hint: "Row 6 (sum 13) can not follow the rules with 1, 2, 3, 4 or 5 at B6. So B6 is black.",
      set: [[36,6]] },
    // 7
    { hint: "Row 6 (sum 13) can not follow the rules with 1, 2, 3, 4 or 5 at G6. So G6 is black.",
      set: [[41,6]] },
    // 8
    { hint: "Row 7 (sum 10) can not follow the rules with 1, 2, 3, 4 or 5 at B7. So B7 is black.",
      set: [[43,6]] },
    // 9
    { hint: "Row 7 (sum 10) can not follow the rules with 1, 2, 3, 4 or 5 at F7. So F7 is black.",
      set: [[47,6]] },
    // 10
    { hint: "Row 1 (sum 2) can not follow the rules with 1, 2, 3, 4 or 5 at C1. So C1 is black.",
      set: [[2,6]] },
    // 11
    { hint: "Row 1 (sum 2) can not follow the rules with 1, 3, 4, 5 or black at D1. So D1 is 2.",
      set: [[3,2]] },
    // 12
    { hint: "Row 1 (sum 2) can not follow the rules with 1, 2, 3, 4 or 5 at E1. So E1 is black.",
      set: [[4,6]] },
    // 13
    { hint: "Row 2 can not follow the rules with 1, 3, 4 or 5 at D2. So D2 is black.",
      set: [[10,6]] },
    // 14
    { hint: "Row 2 can not follow the rules with 1, 2, 3, 4 or 5 at E2. So E2 is black.",
      set: [[11,6]] },
    // 15
    { hint: "Row 3 (sum 11) can not follow the rules with 1, 2, 3, 4 or 5 at F3. So F3 is black.",
      set: [[19,6]] },
    // 16
    { hint: "Row 3 (sum 11) can not follow the rules with 1, 2, 3 or 5 at G3. So G3 is 4.",
      set: [[20,4]] },
    // 17
    { hint: "Row 4 can not follow the rules with 1, 2 or 3 at C4. So C4 is black.",
      set: [[23,6]] },
    // 18
    { hint: "Row 4 can not follow the rules with 1 or 4 at D4. So D4 is black.",
      set: [[24,6]] },
    // 19
    { hint: "Column D (sum 5) can not follow the rules with 1, 2, 3, 4 or black at D3. So D3 is 5.",
      set: [[17,5]] },
    // 20
    { hint: "Row 7 (sum 10) can not follow the rules with 1 or 5 at A7. So A7 is 4.",
      set: [[42,4]] },
    // 21
    { hint: "Row 1 (sum 2) can not follow the rules with 1, 2, 3 or 5 at B1. So B1 is 4.",
      set: [[1,4]] },
    // 22
    { hint: "Row 2 can not follow the rules with 1, 2 or 5 at C2. So C2 is 4.",
      set: [[9,4]] },
    // 23
    { hint: "Column C (sum 6) can not follow the rules with 1, 3, 4, 5 or black at C3. So C3 is 2.",
      set: [[16,2]] },
    // 24
    { hint: "Row 7 (sum 10) can not follow the rules with 1 or 3 at C7. So C7 is 5.",
      set: [[44,5]] },
    // 25
    { hint: "Row 6 (sum 13) can not follow the rules with 1, 2, 3 or 4 at E6. So E6 is 5.",
      set: [[39,5]] },
    // 26
    { hint: "Row 5 (sum 15) can not follow the rules with 1, 2 or 3 at B5. So B5 is 5.",
      set: [[29,5]] },
    // 27
    { hint: "Row 4 can not follow the rules with 1, 2 or 3 at G4. So G4 is 5.",
      set: [[27,5]] },
    // 28
    { hint: "Row 7 (sum 10) can not follow the rules with 1 or 4 at D7. So D7 is 3.",
      set: [[45,3]] },
    // 29
    { hint: "Row 6 (sum 13) can not follow the rules with 1 at C6. So C6 is 3.",
      set: [[37,3]] },
    // 30
    { hint: "Column C (sum 6) can not follow the rules with 2, 3, 4, 5 or black at C5. So C5 is 1.",
      set: [[30,1]] },
    // 31
    { hint: "Row 5 (sum 15) can not follow the rules with 1 at D5. So D5 is 4.",
      set: [[31,4]] },
    // 32
    { hint: "Column D (sum 5) can not follow the rules with 2, 3, 4, 5 or black at D6. So D6 is 1.",
      set: [[38,1]] },
    // 33
    { hint: "Row 5 (sum 15) can not follow the rules with 1, 2 or 4 at E5. So E5 is 3.",
      set: [[32,3]] },
    // 34
    { hint: "Row 3 (sum 11) can not follow the rules with 1 or 2 at B3. So B3 is 3.",
      set: [[15,3]] },
    // 35
    { hint: "Row 3 (sum 11) can not follow the rules with 2 or 4 at E3. So E3 is 1.",
      set: [[18,1]] },
    // 36
    { hint: "Row 5 (sum 15) can not follow the rules with 1 or 4 at F5. So F5 is 2.",
      set: [[33,2]] },
    // 37
    { hint: "Row 6 (sum 13) can not follow the rules with 1 at F6. So F6 is 4.",
      set: [[40,4]] },
    // 38
    { hint: "Column F (sum 7) can not follow the rules with 2, 3, 4, 5 or black at F4. So F4 is 1.",
      set: [[26,1]] },
    // 39
    { hint: "Row 4 can not follow the rules with 1 at B4. So B4 is 2.",
      set: [[22,2]] },
    // 40
    { hint: "Column B can not follow the rules with 2, 3, 4, 5 or black at B2. So B2 is 1.",
      set: [[8,1]] },
    // 41
    { hint: "Row 2 can not follow the rules with 1 at A2. So A2 is 5.",
      set: [[7,5]] },
    // 42
    { hint: "Column A (sum 3) can not follow the rules with 2, 3, 4, 5 or black at A1. So A1 is 1.",
      set: [[0,1]] },
    // 43
    { hint: "Row 1 (sum 2) can not follow the rules with 3 at F1. So F1 is 5.",
      set: [[5,5]] },
    // 44
    { hint: "Column F (sum 7) can not follow the rules with 1, 2, 4, 5 or black at F2. So F2 is 3.",
      set: [[12,3]] },
    // 45
    { hint: "Row 1 (sum 2) can not follow the rules with 1 or 2 at G1. So G1 is 3.",
      set: [[6,3]] },
    // 46
    { hint: "Row 2 can not follow the rules with 1 at G2. So G2 is 2.",
      set: [[13,2]] },
    // 47
    { hint: "Column G can not follow the rules with 2, 3, 4, 5 or black at G7. So G7 is 1.",
      set: [[48,1]] },
    // 48
    { hint: "Row 4 can not follow the rules with 2 at E4. So E4 is 4.",
      set: [[25,4]] },
    // 49
    { hint: "Column E can not follow the rules with 1, 3, 4, 5 or black at E7. So E7 is 2.",
      set: [[46,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
