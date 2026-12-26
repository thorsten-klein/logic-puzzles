// Shimaguni, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('shimaguni', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic2hpbWFndW5pIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMDQwNDA0MDQwNDAxMDEwMTA0MDQwMzAxMDAwMjAyMDMwMzAwMDIwMjAzMDMwMDAwMDAiLCJuIjoiMiw0LDAsMywzIn19',
  steps: [
    // 1
    { hint: "This room needs 4 shaded cells.",
      set: [[5,1],[6,1],[7,1],[11,1]] },
    // 2
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[0,2]] },
    // 3
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[1,2]] },
    // 4
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[2,2]] },
    // 5
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[10,2]] },
    // 6
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[12,2]] },
    // 7
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[8,2]] },
    // 8
    { hint: "This room needs 3 shaded cells.",
      set: [[3,1],[4,1],[9,1]] },
    // 9
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[14,2]] },
    // 10
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[16,2]] },
    // 11
    { hint: "This room needs 3 shaded cells.",
      set: [[15,1],[20,1],[21,1]] },
    // 12
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[22,2]] },
    // 13
    { hint: "No block that still fits this room covers this cell.",
      set: [[17,2]] },
    // 14
    { hint: "This room needs 2 shaded cells.",
      set: [[23,1],[24,1]] },
    // 15
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[18,2]] },
    // 16
    { hint: "Shaded cells in different rooms never share a side.",
      set: [[19,2]] },
    // 17
    { hint: "Every room has at least one shaded cell.",
      set: [[13,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
