// Kapama, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kapama', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoia2FwYW1hIiwiZCI6eyJuIjo3LCJsIjoiMDAwMDAwMDAwMTAwMTAwMDAwMDAwMDAwMDAwMDAwMDEwMTAwMDAwMDAwMDAwMDAwMCIsImYiOiIwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwIiwiciI6IjMsMSwyLDQsMiwzLDMiLCJjIjoiMCw0LDIsMiw0LDIsNCJ9fQ',
  steps: [
    // 1
    { hint: "Column A can not follow the rules with black at A1. So A1 is white.",
      set: [[0,2]] },
    // 2
    { hint: "Column A can not follow the rules with black at A2. So A2 is white.",
      set: [[7,2]] },
    // 3
    { hint: "Column A can not follow the rules with black at A3. So A3 is white.",
      set: [[14,2]] },
    // 4
    { hint: "Column A can not follow the rules with black at A4. So A4 is white.",
      set: [[21,2]] },
    // 5
    { hint: "Column A can not follow the rules with black at A5. So A5 is white.",
      set: [[28,2]] },
    // 6
    { hint: "Column A can not follow the rules with black at A6. So A6 is white.",
      set: [[35,2]] },
    // 7
    { hint: "Column A can not follow the rules with black at A7. So A7 is white.",
      set: [[42,2]] },
    // 8
    { hint: "The twins at the line in C2 can not follow the rules with white at B1. So B1 is black.",
      set: [[1,1]] },
    // 9
    { hint: "The twins at the line in C2 can not follow the rules with white at D3. So D3 is black.",
      set: [[17,1]] },
    // 10
    { hint: "The twins at the line in C2 can not follow the rules with black at E3. So E3 is white.",
      set: [[18,2]] },
    // 11
    { hint: "The twins at the line in C2 can not follow the rules with black at D4. So D4 is white.",
      set: [[24,2]] },
    // 12
    { hint: "The twins at the line in F2 can not follow the rules with white at E1. So E1 is black.",
      set: [[4,1]] },
    // 13
    { hint: "The twins at the line in F2 can not follow the rules with white at G3. So G3 is black.",
      set: [[20,1]] },
    // 14
    { hint: "Row 3 can not follow the rules with black at B3. So B3 is white.",
      set: [[15,2]] },
    // 15
    { hint: "Row 3 can not follow the rules with black at C3. So C3 is white.",
      set: [[16,2]] },
    // 16
    { hint: "Row 3 can not follow the rules with black at F3. So F3 is white.",
      set: [[19,2]] },
    // 17
    { hint: "The twins at the line in C2 can not follow the rules with black at B2. So B2 is white.",
      set: [[8,2]] },
    // 18
    { hint: "The twins at the line in F2 can not follow the rules with black at E2. So E2 is white.",
      set: [[11,2]] },
    // 19
    { hint: "The twins at the line in D5 can not follow the rules with white at C4. So C4 is black.",
      set: [[23,1]] },
    // 20
    { hint: "The twins at the line in D5 can not follow the rules with black at E5. So E5 is white.",
      set: [[32,2]] },
    // 21
    { hint: "Column E can not follow the rules with white at E4. So E4 is black.",
      set: [[25,1]] },
    // 22
    { hint: "Column E can not follow the rules with white at E6. So E6 is black.",
      set: [[39,1]] },
    // 23
    { hint: "Column E can not follow the rules with white at E7. So E7 is black.",
      set: [[46,1]] },
    // 24
    { hint: "The twins at the line in D5 can not follow the rules with white at B4. So B4 is black.",
      set: [[22,1]] },
    // 25
    { hint: "The twins at the line in D5 can not follow the rules with black at F6. So F6 is white.",
      set: [[40,2]] },
    // 26
    { hint: "The twins at the line in D5 can not follow the rules with black at F7. So F7 is white.",
      set: [[47,2]] },
    // 27
    { hint: "Column F can not follow the rules with white at F1. So F1 is black.",
      set: [[5,1]] },
    // 28
    { hint: "Row 1 can not follow the rules with black at C1. So C1 is white.",
      set: [[2,2]] },
    // 29
    { hint: "Row 1 can not follow the rules with black at D1. So D1 is white.",
      set: [[3,2]] },
    // 30
    { hint: "Row 1 can not follow the rules with black at G1. So G1 is white.",
      set: [[6,2]] },
    // 31
    { hint: "Column F can not follow the rules with white at F4. So F4 is black.",
      set: [[26,1]] },
    // 32
    { hint: "Row 4 can not follow the rules with black at G4. So G4 is white.",
      set: [[27,2]] },
    // 33
    { hint: "The twins at the line in C2 can not follow the rules with black at D2. So D2 is white.",
      set: [[10,2]] },
    // 34
    { hint: "Row 2 can not follow the rules with white at G2. So G2 is black.",
      set: [[13,1]] },
    // 35
    { hint: "The twins at the line in F5 can not follow the rules with white at G5. So G5 is black.",
      set: [[34,1]] },
    // 36
    { hint: "The twins at the line in F5 can not follow the rules with white at G6. So G6 is black.",
      set: [[41,1]] },
    // 37
    { hint: "Column G can not follow the rules with black at G7. So G7 is white.",
      set: [[48,2]] },
    // 38
    { hint: "The twins that could reach C6 can not follow the rules with black at C6. So C6 is white.",
      set: [[37,2]] },
    // 39
    { hint: "The twins that could reach B7 can not follow the rules with black at B7. So B7 is white.",
      set: [[43,2]] },
    // 40
    { hint: "Column B can not follow the rules with white at B5. So B5 is black.",
      set: [[29,1]] },
    // 41
    { hint: "Column B can not follow the rules with white at B6. So B6 is black.",
      set: [[36,1]] },
    // 42
    { hint: "Row 5 can not follow the rules with black at C5. So C5 is white.",
      set: [[30,2]] },
    // 43
    { hint: "Column C can not follow the rules with white at C7. So C7 is black.",
      set: [[44,1]] },
    // 44
    { hint: "Row 6 can not follow the rules with black at D6. So D6 is white.",
      set: [[38,2]] },
    // 45
    { hint: "Column D can not follow the rules with white at D7. So D7 is black.",
      set: [[45,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
