// Arrow Maze, board 01 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('arrow-maze', 1, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoiYXJyb3ctbWF6ZSIsImQiOnsibiI6MywiZCI6IjQzNTMzNjAwLiIsImciOiIwLDAsMSwwLDAsMCwwLDAsOSJ9fQ',
  steps: [
    // 1
    { hint: "No simple step is left. This cell is 3.",
      set: [[0,3]] },
    // 2
    { hint: "No simple step is left. This cell is 6.",
      set: [[1,6]] },
    // 3
    { hint: "7 follows 6, and only one free cell lies along the arrow of 6.",
      set: [[5,7]] },
    // 4
    { hint: "No simple step is left. This cell is 4.",
      set: [[3,4]] },
    // 5
    { hint: "5 follows 4, and only one free cell lies along the arrow of 4.",
      set: [[7,5]] },
    // 6
    { hint: "8 follows 7, and only one free cell lies along the arrow of 7.",
      set: [[4,8]] },
    // 7
    { hint: "2 follows 1, and only one free cell lies along the arrow of 1.",
      set: [[6,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
