// Maze, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('maze', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibWF6ZSIsImQiOnsibiI6NSwidyI6IjEwMDIzMTMxMDEyMTExMTAzMjMxMjIyMjMifX0',
  steps: [
    // 1
    { hint: "From the start there is only one way on.",
      set: [[5,1]] },
    // 2
    { hint: "From the end of your path there is only one way on.",
      set: [[10,1]] },
    // 3
    { hint: "From the end of your path there is only one way on.",
      set: [[11,1]] },
    // 4
    { hint: "From the end of your path there is only one way on.",
      set: [[16,1]] },
    // 5
    { hint: "From the end of your path there is only one way on.",
      set: [[15,1]] },
    // 6
    { hint: "From the end of your path there is only one way on.",
      set: [[20,1]] },
    // 7
    { hint: "From the end of your path there is only one way on.",
      set: [[21,1]] },
    // 8
    { hint: "From the end of your path there is only one way on.",
      set: [[22,1]] },
    // 9
    { hint: "From the end of your path there is only one way on.",
      set: [[23,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
