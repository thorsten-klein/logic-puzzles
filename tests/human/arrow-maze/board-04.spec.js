// Arrow Maze, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('arrow-maze', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiYXJyb3ctbWF6ZSIsImQiOnsibiI6NiwiZCI6IjIyMjY1NDIzNTU2NDI2NjU0NDIyMjQwMDA0LjY0NzExMTY2MCIsImciOiIwLDAsMCwxMCwwLDMsMCwwLDAsMCwwLDYsMCwwLDAsMCwyNCwwLDAsMSwwLDMwLDAsMCwwLDAsMzYsMCwwLDAsMCwwLDAsMCwwLDAifX0',
  steps: [
    // 1
    { hint: "No simple step is left. This cell is 11.",
      set: [[0,11]] },
    // 2
    { hint: "No simple step is left. This cell is 8.",
      set: [[1,8]] },
    // 3
    { hint: "No simple step is left. This cell is 9.",
      set: [[2,9]] },
    // 4
    { hint: "12 follows 11, and only one free cell lies along the arrow of 11.",
      set: [[4,12]] },
    // 5
    { hint: "No simple step is left. This cell is 15.",
      set: [[6,15]] },
    // 6
    { hint: "No simple step is left. This cell is 20.",
      set: [[7,20]] },
    // 7
    { hint: "No simple step is left. This cell is 16.",
      set: [[8,16]] },
    // 8
    { hint: "No simple step is left. This cell is 13.",
      set: [[9,13]] },
    // 9
    { hint: "No simple step is left. This cell is 19.",
      set: [[10,19]] },
    // 10
    { hint: "No simple step is left. This cell is 23.",
      set: [[12,23]] },
    // 11
    { hint: "No simple step is left. This cell is 22.",
      set: [[13,22]] },
    // 12
    { hint: "17 follows 16, and only one free cell lies along the arrow of 16.",
      set: [[18,17]] },
    // 13
    { hint: "No simple step is left. This cell is 21.",
      set: [[14,21]] },
    // 14
    { hint: "14 follows 13, and only one free cell lies along the arrow of 13.",
      set: [[24,14]] },
    // 15
    { hint: "No simple step is left. This cell is 28.",
      set: [[15,28]] },
    // 16
    { hint: "No simple step is left. This cell is 4.",
      set: [[17,4]] },
    // 17
    { hint: "No simple step is left. This cell is 29.",
      set: [[20,29]] },
    // 18
    { hint: "No simple step is left. This cell is 18.",
      set: [[22,18]] },
    // 19
    { hint: "2 follows 1, and only one free cell lies along the arrow of 1.",
      set: [[23,2]] },
    // 20
    { hint: "No simple step is left. This cell is 34.",
      set: [[25,34]] },
    // 21
    { hint: "35 follows 34, and only one free cell lies along the arrow of 34.",
      set: [[31,35]] },
    // 22
    { hint: "No simple step is left. This cell is 33.",
      set: [[27,33]] },
    // 23
    { hint: "31 follows 30, and only one free cell lies along the arrow of 30.",
      set: [[33,31]] },
    // 24
    { hint: "No simple step is left. This cell is 25.",
      set: [[28,25]] },
    // 25
    { hint: "26 follows 25, and only one free cell lies along the arrow of 25.",
      set: [[34,26]] },
    // 26
    { hint: "No simple step is left. This cell is 7.",
      set: [[29,7]] },
    // 27
    { hint: "5 follows 4, and only one free cell lies along the arrow of 4.",
      set: [[35,5]] },
    // 28
    { hint: "No simple step is left. This cell is 27.",
      set: [[30,27]] },
    // 29
    { hint: "32 follows 31, and only one free cell lies along the arrow of 31.",
      set: [[32,32]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
