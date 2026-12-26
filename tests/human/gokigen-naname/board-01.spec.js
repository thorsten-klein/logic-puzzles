// Gokigen Naname, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('gokigen-naname', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiZ29raWdlbi1uYW5hbWUiLCJkIjp7InIiOjQsImMiOjQsImciOiIuLi4yLi4yMTIuMDIuLi4uLjMuMS4xLi4xIn19',
  steps: [
    // 1
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[2,2]] },
    // 2
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[3,1]] },
    // 3
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[1,2],[6,2]] },
    // 4
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[5,1]] },
    // 5
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[0,2]] },
    // 6
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[4,1]] },
    // 7
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[7,1]] },
    // 8
    { hint: "This 0 needs exactly 0 lines touching it. That settles these cells.",
      set: [[8,2]] },
    // 9
    { hint: "This 2 needs exactly 2 lines touching it. That settles these cells.",
      set: [[9,2]] },
    // 10
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[10,2],[13,2]] },
    // 11
    { hint: "This 3 needs exactly 3 lines touching it. That settles these cells.",
      set: [[14,1]] },
    // 12
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[12,2]] },
    // 13
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[15,1]] },
    // 14
    { hint: "This 1 needs exactly 1 line touching it. That settles these cells.",
      set: [[11,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
