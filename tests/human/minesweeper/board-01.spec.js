// Minesweeper, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('minesweeper', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibWluZXN3ZWVwZXIiLCJkIjp7InIiOjUsImMiOjUsImciOiIuMS4uMDEuLi4uMS4uLjExMTEuLjEuLjEuIn19',
  steps: [
    // 1
    { hint: "A 0 has no mines around it. All cells around it are safe.",
      set: [[3,2],[8,2],[9,2]] },
    // 2
    { hint: "This 1 needs a mine in every open cell around it.",
      set: [[21,1]] },
    // 3
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[11,2]] },
    // 4
    { hint: "This 1 needs a mine in every open cell around it.",
      set: [[6,1]] },
    // 5
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[0,2],[2,2],[7,2]] },
    // 6
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[12,2],[22,2]] },
    // 7
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[13,2],[18,2]] },
    // 8
    { hint: "This 1 needs a mine in every open cell around it.",
      set: [[19,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
