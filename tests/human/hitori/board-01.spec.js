// Hitori, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hitori', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiaGl0b3JpIiwiZCI6eyJuIjo1LCJnIjoiNTQyMTE0MTQyNDI0NDUxMTUzNDU0NTEzNSIsImIiOiIwMDAwMTEwMTAwMDEwMDAwMDAwMTAxMDAwIn19',
  steps: [
    // 1
    { hint: "This cell sits between two 4s. One of them is shaded, so this cell can not be shaded too.",
      set: [[6,2]] },
    // 2
    { hint: "This cell sits between two 1s. One of them is shaded, so this cell can not be shaded too.",
      set: [[9,2]] },
    // 3
    { hint: "A white 4 is already in this line. This 4 must be shaded.",
      set: [[5,1]] },
    // 4
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[0,2]] },
    // 5
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[10,2]] },
    // 6
    { hint: "A white 4 is already in this line. This 4 must be shaded.",
      set: [[7,1]] },
    // 7
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[2,2]] },
    // 8
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[12,2]] },
    // 9
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[8,2]] },
    // 10
    { hint: "A white 4 is already in this line. This 4 must be shaded.",
      set: [[11,1]] },
    // 11
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[16,2]] },
    // 12
    { hint: "A white 5 is already in this line. This 5 must be shaded.",
      set: [[19,1]] },
    // 13
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[14,2]] },
    // 14
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[24,2]] },
    // 15
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[18,2]] },
    // 16
    { hint: "A white 1 is already in this line. This 1 must be shaded.",
      set: [[4,1]] },
    // 17
    { hint: "Shaded cells may not touch. This cell is next to a shaded cell, so it is white.",
      set: [[3,2]] },
    // 18
    { hint: "A white 5 is already in this line. This 5 must be shaded.",
      set: [[21,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
