// Calcudoku, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('calcudoku', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiY2FsY3Vkb2t1IiwiZCI6eyJuIjo1LCJjIjoiMGEwYTA5MDkwOTA1MDUwODAyMDIwMDBiMDMwMjA3MDQwMTAzMDYwNzBjMDEwMTA2MDciLCJvIjoiPTUsKjE1LCs4LCs2LD0zLC0yLC81LCs5LD01LCsxMCwvNCw9MSw9MiJ9fQ',
  steps: [
    // 1
    { hint: "Only 5 fits here. Look at its 5 cage: with the numbers its row and column already hold, no other number works.",
      set: [[7,5]] },
    // 2
    { hint: "Only 5 fits here. Look at its 5 cage: with the numbers its row and column already hold, no other number works.",
      set: [[10,5]] },
    // 3
    { hint: "Only 1 fits here. Look at its 1 cage: with the numbers its row and column already hold, no other number works.",
      set: [[11,1]] },
    // 4
    { hint: "Only 1 fits here. Look at its 4÷ cage: with the numbers its row and column already hold, no other number works.",
      set: [[0,1]] },
    // 5
    { hint: "Only 4 fits here. Look at its 4÷ cage: with the numbers its row and column already hold, no other number works.",
      set: [[1,4]] },
    // 6
    { hint: "Only 4 fits here. Look at its 2− cage: with the numbers its row and column already hold, no other number works.",
      set: [[5,4]] },
    // 7
    { hint: "Only 2 fits here. Look at its 2− cage: with the numbers its row and column already hold, no other number works.",
      set: [[6,2]] },
    // 8
    { hint: "Only 4 fits here. Look at its 8+ cage: with the numbers its row and column already hold, no other number works.",
      set: [[13,4]] },
    // 9
    { hint: "Only 2 fits here. Look at its 6+ cage: with the numbers its row and column already hold, no other number works.",
      set: [[12,2]] },
    // 10
    { hint: "Row 1 has 1, 4. Column C has 2, 5. Together that is 1, 2, 4, 5, so only 3 is left.",
      set: [[2,3]] },
    // 11
    { hint: "Row 3 has 1, 2, 4, 5. Column E has nothing yet. Together that is 1, 2, 4, 5, so only 3 is left.",
      set: [[14,3]] },
    // 12
    { hint: "Row 2 has 2, 4, 5. Column E has 3. Together that is 2, 3, 4, 5, so only 1 is left.",
      set: [[9,1]] },
    // 13
    { hint: "Row 2 has 1, 2, 4, 5. Column D has 4. Together that is 1, 2, 4, 5, so only 3 is left.",
      set: [[8,3]] },
    // 14
    { hint: "Only 3 fits here. Look at its 3 cage: with the numbers its row and column already hold, no other number works.",
      set: [[15,3]] },
    // 15
    { hint: "Row 4 has 3. Column B has 1, 2, 4. Together that is 1, 2, 3, 4, so only 5 is left.",
      set: [[16,5]] },
    // 16
    { hint: "Row 5 has nothing yet. Column A has 1, 3, 4, 5. Together that is 1, 3, 4, 5, so only 2 is left.",
      set: [[20,2]] },
    // 17
    { hint: "Row 5 has 2. Column B has 1, 2, 4, 5. Together that is 1, 2, 4, 5, so only 3 is left.",
      set: [[21,3]] },
    // 18
    { hint: "Only 4 fits here. Look at its 6+ cage: with the numbers its row and column already hold, no other number works.",
      set: [[17,4]] },
    // 19
    { hint: "Row 4 has 3, 4, 5. Column E has 1, 3. Together that is 1, 3, 4, 5, so only 2 is left.",
      set: [[19,2]] },
    // 20
    { hint: "Row 1 has 1, 3, 4. Column E has 1, 2, 3. Together that is 1, 2, 3, 4, so only 5 is left.",
      set: [[4,5]] },
    // 21
    { hint: "Row 1 has 1, 3, 4, 5. Column D has 3, 4. Together that is 1, 3, 4, 5, so only 2 is left.",
      set: [[3,2]] },
    // 22
    { hint: "Row 4 has 2, 3, 4, 5. Column D has 2, 3, 4. Together that is 2, 3, 4, 5, so only 1 is left.",
      set: [[18,1]] },
    // 23
    { hint: "Row 5 has 2, 3. Column C has 2, 3, 4, 5. Together that is 2, 3, 4, 5, so only 1 is left.",
      set: [[22,1]] },
    // 24
    { hint: "Row 5 has 1, 2, 3. Column D has 1, 2, 3, 4. Together that is 1, 2, 3, 4, so only 5 is left.",
      set: [[23,5]] },
    // 25
    { hint: "Row 5 has 1, 2, 3, 5. Column E has 1, 2, 3, 5. Together that is 1, 2, 3, 5, so only 4 is left.",
      set: [[24,4]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
