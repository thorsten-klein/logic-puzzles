// Shimaguni, board 04 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('shimaguni', 4, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic2hpbWFndW5pIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMDEwMTAxMDEwMTAwMDAwMDAxMDEwNDA0MDAwMTAxMDQwMzAzMDEwMjA0MDQwMzAxMDEiLCJuIjoiNCwzLDAsMCwwIiwicHJlc2V0IjoiMDAwMDAwMDAwMDAwMDAwMTAwMDAxMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "This room needs 4 shaded cells.",
      set: [[5,1],[6,1],[7,1],[12,1]] },
    // 2
    { hint: "Every room has at least one shaded cell.",
      set: [[19,1]] },
    // 3
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[0,2]] },
    // 4
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[1,2]] },
    // 5
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[2,2]] },
    // 6
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[10,2]] },
    // 7
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[11,2]] },
    // 8
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[8,2]] },
    // 9
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[17,2]] },
    // 10
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[13,2]] },
    // 11
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[14,2]] },
    // 12
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[16,2]] },
    // 13
    { hint: "Every room has at least one shaded cell.",
      set: [[22,1]] },
    // 14
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[18,2]] },
    // 15
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[24,2]] },
    // 16
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[21,2]] },
    // 17
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[23,2]] },
    // 18
    { hint: "This room needs 3 shaded cells.",
      set: [[3,1],[4,1],[9,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
