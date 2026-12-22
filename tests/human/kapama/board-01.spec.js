// Kapama, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kapama', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoia2FwYW1hIiwiZCI6eyJuIjo1LCJsIjoiMDAwMDAwMDEwMDAwMDAwMDAxMDAwMDAwMCIsImYiOiIwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwIiwiciI6IjEsMCwyLDAsMSIsImMiOiIwLDIsMCwyLDAifX0',
  steps: [
    // 1
    { hint: "Column A can not follow the rules with black at A1. So A1 is white.",
      set: [[0,2]] },
    // 2
    { hint: "Column A can not follow the rules with black at A2. So A2 is white.",
      set: [[5,2]] },
    // 3
    { hint: "Column A can not follow the rules with black at A3. So A3 is white.",
      set: [[10,2]] },
    // 4
    { hint: "Column A can not follow the rules with black at A4. So A4 is white.",
      set: [[15,2]] },
    // 5
    { hint: "Column A can not follow the rules with black at A5. So A5 is white.",
      set: [[20,2]] },
    // 6
    { hint: "Row 2 can not follow the rules with black at B2. So B2 is white.",
      set: [[6,2]] },
    // 7
    { hint: "Row 2 can not follow the rules with black at D2. So D2 is white.",
      set: [[8,2]] },
    // 8
    { hint: "Row 2 can not follow the rules with black at E2. So E2 is white.",
      set: [[9,2]] },
    // 9
    { hint: "Column C can not follow the rules with black at C1. So C1 is white.",
      set: [[2,2]] },
    // 10
    { hint: "Column C can not follow the rules with black at C3. So C3 is white.",
      set: [[12,2]] },
    // 11
    { hint: "Column C can not follow the rules with black at C5. So C5 is white.",
      set: [[22,2]] },
    // 12
    { hint: "Row 4 can not follow the rules with black at B4. So B4 is white.",
      set: [[16,2]] },
    // 13
    { hint: "Row 4 can not follow the rules with black at D4. So D4 is white.",
      set: [[18,2]] },
    // 14
    { hint: "Row 4 can not follow the rules with black at E4. So E4 is white.",
      set: [[19,2]] },
    // 15
    { hint: "Column E can not follow the rules with black at E1. So E1 is white.",
      set: [[4,2]] },
    // 16
    { hint: "Column E can not follow the rules with black at E3. So E3 is white.",
      set: [[14,2]] },
    // 17
    { hint: "Row 3 can not follow the rules with white at B3. So B3 is black.",
      set: [[11,1]] },
    // 18
    { hint: "Row 3 can not follow the rules with white at D3. So D3 is black.",
      set: [[13,1]] },
    // 19
    { hint: "Column E can not follow the rules with black at E5. So E5 is white.",
      set: [[24,2]] },
    // 20
    { hint: "The twins at the line in C2 can not follow the rules with white at B1. So B1 is black.",
      set: [[1,1]] },
    // 21
    { hint: "Row 1 can not follow the rules with black at D1. So D1 is white.",
      set: [[3,2]] },
    // 22
    { hint: "Column B can not follow the rules with black at B5. So B5 is white.",
      set: [[21,2]] },
    // 23
    { hint: "Column D can not follow the rules with white at D5. So D5 is black.",
      set: [[23,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
