// Kapama, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kapama', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoia2FwYW1hIiwiZCI6eyJuIjo4LCJsIjoiMDAwMDAwMDAwMDAwMTAxMDAwMDAwMDAwMDAwMDEwMDAwMDAwMDAwMDAwMjAwMDAwMDAwMDAwMDAwMDAwMDAwMCIsImYiOiIwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwIiwiciI6IjIsMSw2LDAsMyw0LDMsMSIsImMiOiIxLDMsNCw0LDAsNiwxLDEifX0',
  steps: [
    // 1
    { hint: "The twins at the line in E2 can not follow the rules with white at D1. So D1 is black.",
      set: [[3,1]] },
    // 2
    { hint: "Column E can not follow the rules with black at E1. So E1 is white.",
      set: [[4,2]] },
    // 3
    { hint: "The twins at the line in G2 can not follow the rules with white at F1. So F1 is black.",
      set: [[5,1]] },
    // 4
    { hint: "Row 1 can not follow the rules with black at A1. So A1 is white.",
      set: [[0,2]] },
    // 5
    { hint: "Row 1 can not follow the rules with black at B1. So B1 is white.",
      set: [[1,2]] },
    // 6
    { hint: "Row 1 can not follow the rules with black at C1. So C1 is white.",
      set: [[2,2]] },
    // 7
    { hint: "Row 1 can not follow the rules with black at G1. So G1 is white.",
      set: [[6,2]] },
    // 8
    { hint: "Row 1 can not follow the rules with black at H1. So H1 is white.",
      set: [[7,2]] },
    // 9
    { hint: "The twins at the line in E2 can not follow the rules with white at F3. So F3 is black.\nThe twins at the line in E2 can not follow the rules with black at F2. So F2 is white.",
      set: [[13,2]] },
    // 10
    { hint: "The twins at the line in G2 can not follow the rules with white at H3. So H3 is black.\nThe twins at the line in G2 can not follow the rules with black at H2. So H2 is white.",
      set: [[15,2]] },
    // 11
    { hint: "The twins at the line in E4 can not follow the rules with white at D3. So D3 is black.",
      set: [[19,1]] },
    // 12
    { hint: "The twins at the line in E2 can not follow the rules with white at F3. So F3 is black.\nThe twins at the line in E2 can not follow the rules with black at D2. So D2 is white.",
      set: [[11,2]] },
    // 13
    { hint: "Column E can not follow the rules with black at E3. So E3 is white.",
      set: [[20,2]] },
    // 14
    { hint: "The twins at the line in E2 can not follow the rules with white at F3. So F3 is black.\nThe twins at the line in E2 can not follow the rules with black at F4. So F4 is white.\nThe twins at the line in E2 can not follow the rules with black at G3. So G3 is white.",
      set: [[22,2]] },
    // 15
    { hint: "Row 3 can not follow the rules with white at A3. So A3 is black.",
      set: [[16,1]] },
    // 16
    { hint: "Column A can not follow the rules with black at A2. So A2 is white.",
      set: [[8,2]] },
    // 17
    { hint: "Row 3 can not follow the rules with white at B3. So B3 is black.",
      set: [[17,1]] },
    // 18
    { hint: "Row 3 can not follow the rules with white at C3. So C3 is black.",
      set: [[18,1]] },
    // 19
    { hint: "Row 3 can not follow the rules with white at F3. So F3 is black.",
      set: [[21,1]] },
    // 20
    { hint: "Row 3 can not follow the rules with white at H3. So H3 is black.",
      set: [[23,1]] },
    // 21
    { hint: "Column A can not follow the rules with black at A4. So A4 is white.",
      set: [[24,2]] },
    // 22
    { hint: "Row 4 can not follow the rules with black at B4. So B4 is white.",
      set: [[25,2]] },
    // 23
    { hint: "Row 4 can not follow the rules with black at C4. So C4 is white.",
      set: [[26,2]] },
    // 24
    { hint: "Row 4 can not follow the rules with black at D4. So D4 is white.",
      set: [[27,2]] },
    // 25
    { hint: "Row 4 can not follow the rules with black at F4. So F4 is white.",
      set: [[29,2]] },
    // 26
    { hint: "Row 4 can not follow the rules with black at G4. So G4 is white.",
      set: [[30,2]] },
    // 27
    { hint: "Row 4 can not follow the rules with black at H4. So H4 is white.",
      set: [[31,2]] },
    // 28
    { hint: "Column A can not follow the rules with black at A5. So A5 is white.",
      set: [[32,2]] },
    // 29
    { hint: "The twins that could reach B5 can not follow the rules with black at B5. So B5 is white.",
      set: [[33,2]] },
    // 30
    { hint: "The twins at the line in C6 can not follow the rules with white at D5. So D5 is black.",
      set: [[35,1]] },
    // 31
    { hint: "Column E can not follow the rules with black at E5. So E5 is white.",
      set: [[36,2]] },
    // 32
    { hint: "Column F can not follow the rules with white at F5. So F5 is black.",
      set: [[37,1]] },
    // 33
    { hint: "The twins at the line in E4 can not follow the rules with white at F6. So F6 is black.\nThe twins at the line in E4 can not follow the rules with black at G5. So G5 is white.",
      set: [[38,2]] },
    // 34
    { hint: "Column H can not follow the rules with black at H5. So H5 is white.",
      set: [[39,2]] },
    // 35
    { hint: "Row 5 can not follow the rules with white at C5. So C5 is black.",
      set: [[34,1]] },
    // 36
    { hint: "Column A can not follow the rules with black at A6. So A6 is white.",
      set: [[40,2]] },
    // 37
    { hint: "The twins at the line in C6 can not follow the rules with white at B7. So B7 is black.\nThe twins at the line in C6 can not follow the rules with white at B6. So B6 is black.",
      set: [[41,1]] },
    // 38
    { hint: "Column E can not follow the rules with black at E6. So E6 is white.",
      set: [[44,2]] },
    // 39
    { hint: "Column F can not follow the rules with white at F6. So F6 is black.",
      set: [[45,1]] },
    // 40
    { hint: "Column H can not follow the rules with black at H6. So H6 is white.",
      set: [[47,2]] },
    // 41
    { hint: "Row 6 can not follow the rules with white at D6. So D6 is black.",
      set: [[43,1]] },
    // 42
    { hint: "Row 6 can not follow the rules with white at G6. So G6 is black.",
      set: [[46,1]] },
    // 43
    { hint: "The twins at the line in E4 can not follow the rules with white at C2. So C2 is black.\nThe twins at the line in E4 can not follow the rules with white at F7. So F7 is black.\nThe twins at the line in E4 can not follow the rules with black at B2. So B2 is white.",
      set: [[9,2]] },
    // 44
    { hint: "Row 2 can not follow the rules with white at C2. So C2 is black.",
      set: [[10,1]] },
    // 45
    { hint: "Column A can not follow the rules with black at A7. So A7 is white.",
      set: [[48,2]] },
    // 46
    { hint: "The twins at the line in C6 can not follow the rules with white at B7. So B7 is black.",
      set: [[49,1]] },
    // 47
    { hint: "The twins at the line in C6 can not follow the rules with black at B8. So B8 is white.\nThe twins at the line in C6 can not follow the rules with white at C7. So C7 is black.",
      set: [[50,1]] },
    // 48
    { hint: "Column D can not follow the rules with black at D7. So D7 is white.",
      set: [[51,2]] },
    // 49
    { hint: "Column E can not follow the rules with black at E7. So E7 is white.",
      set: [[52,2]] },
    // 50
    { hint: "Column F can not follow the rules with white at F7. So F7 is black.",
      set: [[53,1]] },
    // 51
    { hint: "Row 7 can not follow the rules with black at G7. So G7 is white.",
      set: [[54,2]] },
    // 52
    { hint: "Row 7 can not follow the rules with black at H7. So H7 is white.",
      set: [[55,2]] },
    // 53
    { hint: "Column A can not follow the rules with black at A8. So A8 is white.",
      set: [[56,2]] },
    // 54
    { hint: "Column B can not follow the rules with black at B8. So B8 is white.",
      set: [[57,2]] },
    // 55
    { hint: "Column C can not follow the rules with black at C8. So C8 is white.",
      set: [[58,2]] },
    // 56
    { hint: "Column D can not follow the rules with black at D8. So D8 is white.",
      set: [[59,2]] },
    // 57
    { hint: "Column E can not follow the rules with black at E8. So E8 is white.",
      set: [[60,2]] },
    // 58
    { hint: "Column F can not follow the rules with white at F8. So F8 is black.",
      set: [[61,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
