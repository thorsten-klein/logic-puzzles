// Kapama, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kapama', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoia2FwYW1hIiwiZCI6eyJuIjo3LCJsIjoiMDAwMDAwMDAwMDAwMDAwMDAyMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDEwMDAwMDAwMCIsImYiOiIwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwIiwiciI6IjAsNCwxLDEsMiwyLDIiLCJjIjoiMCwwLDQsMSwzLDIsMiJ9fQ',
  steps: [
    // 1
    { hint: "Row 1 can not follow the rules with black at A1. So A1 is white.",
      set: [[0,2]] },
    // 2
    { hint: "Row 1 can not follow the rules with black at B1. So B1 is white.",
      set: [[1,2]] },
    // 3
    { hint: "Row 1 can not follow the rules with black at C1. So C1 is white.",
      set: [[2,2]] },
    // 4
    { hint: "Row 1 can not follow the rules with black at D1. So D1 is white.",
      set: [[3,2]] },
    // 5
    { hint: "Row 1 can not follow the rules with black at E1. So E1 is white.",
      set: [[4,2]] },
    // 6
    { hint: "Row 1 can not follow the rules with black at F1. So F1 is white.",
      set: [[5,2]] },
    // 7
    { hint: "Row 1 can not follow the rules with black at G1. So G1 is white.",
      set: [[6,2]] },
    // 8
    { hint: "Column A can not follow the rules with black at A2. So A2 is white.",
      set: [[7,2]] },
    // 9
    { hint: "Column A can not follow the rules with black at A3. So A3 is white.",
      set: [[14,2]] },
    // 10
    { hint: "Column A can not follow the rules with black at A4. So A4 is white.",
      set: [[21,2]] },
    // 11
    { hint: "Column A can not follow the rules with black at A5. So A5 is white.",
      set: [[28,2]] },
    // 12
    { hint: "Column A can not follow the rules with black at A6. So A6 is white.",
      set: [[35,2]] },
    // 13
    { hint: "Column A can not follow the rules with black at A7. So A7 is white.",
      set: [[42,2]] },
    // 14
    { hint: "Column B can not follow the rules with black at B2. So B2 is white.",
      set: [[8,2]] },
    // 15
    { hint: "Column B can not follow the rules with black at B3. So B3 is white.",
      set: [[15,2]] },
    // 16
    { hint: "Column B can not follow the rules with black at B4. So B4 is white.",
      set: [[22,2]] },
    // 17
    { hint: "Column B can not follow the rules with black at B5. So B5 is white.",
      set: [[29,2]] },
    // 18
    { hint: "Column B can not follow the rules with black at B6. So B6 is white.",
      set: [[36,2]] },
    // 19
    { hint: "Column B can not follow the rules with black at B7. So B7 is white.",
      set: [[43,2]] },
    // 20
    { hint: "The twins at the line in D3 can not follow the rules with white at E2. So E2 is black.",
      set: [[11,1]] },
    // 21
    { hint: "The twins at the line in D3 can not follow the rules with white at C4. So C4 is black.",
      set: [[23,1]] },
    // 22
    { hint: "Row 4 can not follow the rules with black at D4. So D4 is white.",
      set: [[24,2]] },
    // 23
    { hint: "Row 4 can not follow the rules with black at E4. So E4 is white.",
      set: [[25,2]] },
    // 24
    { hint: "Row 4 can not follow the rules with black at F4. So F4 is white.",
      set: [[26,2]] },
    // 25
    { hint: "Row 4 can not follow the rules with black at G4. So G4 is white.",
      set: [[27,2]] },
    // 26
    { hint: "The twins at the line in D3 can not follow the rules with black at E3. So E3 is white.",
      set: [[18,2]] },
    // 27
    { hint: "The twins at the line in F6 can not follow the rules with black at D5. So D5 is white.",
      set: [[31,2]] },
    // 28
    { hint: "The twins at the line in F6 can not follow the rules with white at E5. So E5 is black.",
      set: [[32,1]] },
    // 29
    { hint: "The twins at the line in F6 can not follow the rules with white at G7. So G7 is black.",
      set: [[48,1]] },
    // 30
    { hint: "The twins that could reach C2 can not follow the rules with black at C2. So C2 is white.",
      set: [[9,2]] },
    // 31
    { hint: "Row 2 can not follow the rules with white at D2. So D2 is black.",
      set: [[10,1]] },
    // 32
    { hint: "Row 2 can not follow the rules with white at F2. So F2 is black.",
      set: [[12,1]] },
    // 33
    { hint: "Row 2 can not follow the rules with white at G2. So G2 is black.",
      set: [[13,1]] },
    // 34
    { hint: "Column D can not follow the rules with black at D6. So D6 is white.",
      set: [[38,2]] },
    // 35
    { hint: "Column D can not follow the rules with black at D7. So D7 is white.",
      set: [[45,2]] },
    // 36
    { hint: "Column G can not follow the rules with black at G3. So G3 is white.",
      set: [[20,2]] },
    // 37
    { hint: "Column G can not follow the rules with black at G5. So G5 is white.",
      set: [[34,2]] },
    // 38
    { hint: "Column G can not follow the rules with black at G6. So G6 is white.",
      set: [[41,2]] },
    // 39
    { hint: "Row 6 can not follow the rules with white at C6. So C6 is black.",
      set: [[37,1]] },
    // 40
    { hint: "Row 6 can not follow the rules with white at E6. So E6 is black.",
      set: [[39,1]] },
    // 41
    { hint: "Column E can not follow the rules with black at E7. So E7 is white.",
      set: [[46,2]] },
    // 42
    { hint: "The twins at the line in D3 can not follow the rules with white at C3. So C3 is black.",
      set: [[16,1]] },
    // 43
    { hint: "Row 3 can not follow the rules with black at F3. So F3 is white.",
      set: [[19,2]] },
    // 44
    { hint: "The twins at the line in D3 can not follow the rules with white at C5. So C5 is black.",
      set: [[30,1]] },
    // 45
    { hint: "Column C can not follow the rules with black at C7. So C7 is white.",
      set: [[44,2]] },
    // 46
    { hint: "Row 5 can not follow the rules with black at F5. So F5 is white.",
      set: [[33,2]] },
    // 47
    { hint: "Column F can not follow the rules with white at F7. So F7 is black.",
      set: [[47,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
