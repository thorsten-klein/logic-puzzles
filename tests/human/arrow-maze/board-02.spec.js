// Arrow Maze, board 02 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('arrow-maze', 2, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiYXJyb3ctbWF6ZSIsImQiOnsibiI6NCwiZCI6IjQyNTYyMzM1LjA2NjIyNzAiLCJnIjoiMCwwLDAsMSwwLDAsMCwwLDE2LDAsMCwxMCwwLDAsMCwwIn19',
  steps: [
    // 1
    { hint: "No simple step is left. This cell is 2.",
      set: [[0,2]] },
    // 2
    { hint: "No simple step is left. This cell is 12.",
      set: [[1,12]] },
    // 3
    { hint: "13 follows 12, and only one free cell lies along the arrow of 12.",
      set: [[2,13]] },
    // 4
    { hint: "14 follows 13, and only one free cell lies along the arrow of 13.",
      set: [[5,14]] },
    // 5
    { hint: "No simple step is left. This cell is 8.",
      set: [[4,8]] },
    // 6
    { hint: "3 follows 2, and only one free cell lies along the arrow of 2.",
      set: [[12,3]] },
    // 7
    { hint: "No simple step is left. This cell is 9.",
      set: [[6,9]] },
    // 8
    { hint: "No simple step is left. This cell is 5.",
      set: [[7,5]] },
    // 9
    { hint: "No simple step is left. This cell is 11.",
      set: [[9,11]] },
    // 10
    { hint: "No simple step is left. This cell is 15.",
      set: [[10,15]] },
    // 11
    { hint: "6 follows 5, and only one free cell lies along the arrow of 5.",
      set: [[13,6]] },
    // 12
    { hint: "No simple step is left. This cell is 7.",
      set: [[14,7]] },
    // 13
    { hint: "4 follows 3, and only one free cell lies along the arrow of 3.",
      set: [[15,4]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
