// Minesweeper, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('minesweeper', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibWluZXN3ZWVwZXIiLCJkIjp7InIiOjUsImMiOjUsImciOiIuLi4uMDEuMC4uMS4uLi4uLjAyLi4xLi4xIn19',
  steps: [
    // 1
    { hint: "A 0 has no mines around it. All cells around it are safe.",
      set: [[3,2],[8,2],[9,2]] },
    // 2
    { hint: "A 0 has no mines around it. All cells around it are safe.",
      set: [[1,2],[2,2],[6,2],[11,2],[12,2],[13,2]] },
    // 3
    { hint: "This 1 needs a mine in every open cell around it.",
      set: [[0,1]] },
    // 4
    { hint: "A 0 has no mines around it. All cells around it are safe.",
      set: [[16,2],[22,2],[23,2]] },
    // 5
    { hint: "This 1 needs a mine in every open cell around it.",
      set: [[15,1]] },
    // 6
    { hint: "This 2 needs a mine in every open cell around it.",
      set: [[14,1],[19,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
