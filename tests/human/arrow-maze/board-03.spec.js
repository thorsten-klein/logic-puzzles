// Arrow Maze, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('arrow-maze', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiYXJyb3ctbWF6ZSIsImQiOnsibiI6NSwiZCI6IjQyMzQ2NDA1NDYyNjc1MC4wMDI2MTY2MjYiLCJnIjoiMCwxNSwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDI1LDAsMCwwLDAsMCwwLDAsMSwwIn19',
  steps: [
    // 1
    { hint: "2 follows 1, and only one free cell lies along the arrow of 1.",
      set: [[24,2]] },
    // 2
    { hint: "No simple step is left. This cell is 23.",
      set: [[0,23]] },
    // 3
    { hint: "No simple step is left. This cell is 7.",
      set: [[2,7]] },
    // 4
    { hint: "No simple step is left. This cell is 16.",
      set: [[3,16]] },
    // 5
    { hint: "No simple step is left. This cell is 6.",
      set: [[4,6]] },
    // 6
    { hint: "No simple step is left. This cell is 24.",
      set: [[5,24]] },
    // 7
    { hint: "No simple step is left. This cell is 14.",
      set: [[6,14]] },
    // 8
    { hint: "No simple step is left. This cell is 19.",
      set: [[7,19]] },
    // 9
    { hint: "20 follows 19, and only one free cell lies along the arrow of 19.",
      set: [[11,20]] },
    // 10
    { hint: "21 follows 20, and only one free cell lies along the arrow of 20.",
      set: [[10,21]] },
    // 11
    { hint: "No simple step is left. This cell is 10.",
      set: [[8,10]] },
    // 12
    { hint: "8 follows 7, and only one free cell lies along the arrow of 7.",
      set: [[14,8]] },
    // 13
    { hint: "9 follows 8, and only one free cell lies along the arrow of 8.",
      set: [[9,9]] },
    // 14
    { hint: "No simple step is left. This cell is 22.",
      set: [[12,22]] },
    // 15
    { hint: "No simple step is left. This cell is 17.",
      set: [[13,17]] },
    // 16
    { hint: "11 follows 10, and only one free cell lies along the arrow of 10.",
      set: [[18,11]] },
    // 17
    { hint: "12 follows 11, and only one free cell lies along the arrow of 11.",
      set: [[19,12]] },
    // 18
    { hint: "No simple step is left. This cell is 13.",
      set: [[16,13]] },
    // 19
    { hint: "No simple step is left. This cell is 18.",
      set: [[17,18]] },
    // 20
    { hint: "No simple step is left. This cell is 5.",
      set: [[20,5]] },
    // 21
    { hint: "No simple step is left. This cell is 4.",
      set: [[21,4]] },
    // 22
    { hint: "3 follows 2, and only one free cell lies along the arrow of 2.",
      set: [[22,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
