// Kapama, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kapama', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoia2FwYW1hIiwiZCI6eyJuIjo2LCJsIjoiMDAwMDAwMDIwMDAwMDAwMDAwMDIwMDAwMDAwMDIwMDAwMDAwIiwiZiI6IjAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMCIsInIiOiIxLDAsMywzLDMsNCIsImMiOiIzLDIsMywzLDEsMiJ9fQ',
  steps: [
    // 1
    { hint: "Row 2 can not follow the rules with black at A2. So A2 is white.",
      set: [[6,2]] },
    // 2
    { hint: "Row 2 can not follow the rules with black at C2. So C2 is white.",
      set: [[8,2]] },
    // 3
    { hint: "Row 2 can not follow the rules with black at D2. So D2 is white.",
      set: [[9,2]] },
    // 4
    { hint: "Row 2 can not follow the rules with black at E2. So E2 is white.",
      set: [[10,2]] },
    // 5
    { hint: "Row 2 can not follow the rules with black at F2. So F2 is white.",
      set: [[11,2]] },
    // 6
    { hint: "The twins at the line in B2 can not follow the rules with black at B1. So B1 is white.",
      set: [[1,2]] },
    // 7
    { hint: "The twins at the line in B2 can not follow the rules with white at C1. So C1 is black.",
      set: [[2,1]] },
    // 8
    { hint: "Row 1 can not follow the rules with black at A1. So A1 is white.",
      set: [[0,2]] },
    // 9
    { hint: "Row 1 can not follow the rules with black at D1. So D1 is white.",
      set: [[3,2]] },
    // 10
    { hint: "Row 1 can not follow the rules with black at E1. So E1 is white.",
      set: [[4,2]] },
    // 11
    { hint: "Row 1 can not follow the rules with black at F1. So F1 is white.",
      set: [[5,2]] },
    // 12
    { hint: "The twins at the line in B2 can not follow the rules with white at A3. So A3 is black.",
      set: [[12,1]] },
    // 13
    { hint: "The twins at the line in B2 can not follow the rules with black at B3. So B3 is white.",
      set: [[13,2]] },
    // 14
    { hint: "Column B can not follow the rules with white at B5. So B5 is black.",
      set: [[25,1]] },
    // 15
    { hint: "Column B can not follow the rules with white at B6. So B6 is black.",
      set: [[31,1]] },
    // 16
    { hint: "The twins at the line in B2 can not follow the rules with black at A4. So A4 is white.",
      set: [[18,2]] },
    // 17
    { hint: "Column A can not follow the rules with white at A5. So A5 is black.",
      set: [[24,1]] },
    // 18
    { hint: "Column A can not follow the rules with white at A6. So A6 is black.",
      set: [[30,1]] },
    // 19
    { hint: "The twins at the line in B4 can not follow the rules with white at C3. So C3 is black.",
      set: [[14,1]] },
    // 20
    { hint: "The twins at the line in B4 can not follow the rules with white at D3. So D3 is black.",
      set: [[15,1]] },
    // 21
    { hint: "Row 3 can not follow the rules with black at E3. So E3 is white.",
      set: [[16,2]] },
    // 22
    { hint: "Row 3 can not follow the rules with black at F3. So F3 is white.",
      set: [[17,2]] },
    // 23
    { hint: "The twins at the line in B4 can not follow the rules with white at C4. So C4 is black.",
      set: [[20,1]] },
    // 24
    { hint: "Column C can not follow the rules with black at C5. So C5 is white.",
      set: [[26,2]] },
    // 25
    { hint: "Column C can not follow the rules with black at C6. So C6 is white.",
      set: [[32,2]] },
    // 26
    { hint: "The twins at the line in B4 can not follow the rules with white at D4. So D4 is black.",
      set: [[21,1]] },
    // 27
    { hint: "The twins at the line in B4 can not follow the rules with black at E4. So E4 is white.",
      set: [[22,2]] },
    // 28
    { hint: "Row 4 can not follow the rules with white at F4. So F4 is black.",
      set: [[23,1]] },
    // 29
    { hint: "Column E can not follow the rules with white at E6. So E6 is black.",
      set: [[34,1]] },
    // 30
    { hint: "The twins at the line in B4 can not follow the rules with black at D5. So D5 is white.",
      set: [[27,2]] },
    // 31
    { hint: "Column D can not follow the rules with white at D6. So D6 is black.",
      set: [[33,1]] },
    // 32
    { hint: "Row 5 can not follow the rules with white at F5. So F5 is black.",
      set: [[29,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
