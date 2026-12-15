// Arrow Maze, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('arrow-maze', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiYXJyb3ctbWF6ZSIsImQiOnsibiI6NywiZCI6IjI1NTQ0NDQ0LjQ0NzQ1MTQ1MDA0MDEyNzUwMDQwMjcxNjE0MDI2MDAwMDIyNjE2NjAiLCJnIjoiMCwzNiwwLDAsMCwwLDAsMCw0OSwwLDAsMCwxMSwwLDAsMCwwLDI4LDAsMCw1LDAsMCwwLDAsMCwwLDAsMCwwLDAsMjMsMCwxLDAsMCwwLDAsMCwwLDEyLDcsMTUsMTcsMCwwLDAsMCwwIn19',
  steps: [
    // 1
    { hint: "2 follows 1, and only one free cell lies along the arrow of 1.",
      set: [[27,2]] },
    // 2
    { hint: "37 follows 36, and only one free cell lies along the arrow of 36.",
      set: [[7,37]] },
    // 3
    { hint: "No simple step is left. This cell is 35.",
      set: [[0,35]] },
    // 4
    { hint: "No simple step is left. This cell is 48.",
      set: [[2,48]] },
    // 5
    { hint: "No simple step is left. This cell is 27.",
      set: [[3,27]] },
    // 6
    { hint: "29 follows 28, and only one free cell lies along the arrow of 28.",
      set: [[10,29]] },
    // 7
    { hint: "No simple step is left. This cell is 21.",
      set: [[4,21]] },
    // 8
    { hint: "No simple step is left. This cell is 13.",
      set: [[5,13]] },
    // 9
    { hint: "No simple step is left. This cell is 6.",
      set: [[6,6]] },
    // 10
    { hint: "No simple step is left. This cell is 40.",
      set: [[9,40]] },
    // 11
    { hint: "No simple step is left. This cell is 26.",
      set: [[11,26]] },
    // 12
    { hint: "No simple step is left. This cell is 8.",
      set: [[13,8]] },
    // 13
    { hint: "No simple step is left. This cell is 47.",
      set: [[14,47]] },
    // 14
    { hint: "No simple step is left. This cell is 44.",
      set: [[15,44]] },
    // 15
    { hint: "No simple step is left. This cell is 41.",
      set: [[16,41]] },
    // 16
    { hint: "No simple step is left. This cell is 25.",
      set: [[18,25]] },
    // 17
    { hint: "No simple step is left. This cell is 9.",
      set: [[19,9]] },
    // 18
    { hint: "24 follows 23, and only one free cell lies along the arrow of 23.",
      set: [[25,24]] },
    // 19
    { hint: "No simple step is left. This cell is 39.",
      set: [[21,39]] },
    // 20
    { hint: "No simple step is left. This cell is 42.",
      set: [[22,42]] },
    // 21
    { hint: "No simple step is left. This cell is 43.",
      set: [[23,43]] },
    // 22
    { hint: "No simple step is left. This cell is 31.",
      set: [[24,31]] },
    // 23
    { hint: "No simple step is left. This cell is 10.",
      set: [[26,10]] },
    // 24
    { hint: "14 follows 13, and only one free cell lies along the arrow of 13.",
      set: [[47,14]] },
    // 25
    { hint: "No simple step is left. This cell is 38.",
      set: [[28,38]] },
    // 26
    { hint: "No simple step is left. This cell is 45.",
      set: [[29,45]] },
    // 27
    { hint: "No simple step is left. This cell is 46.",
      set: [[30,46]] },
    // 28
    { hint: "32 follows 31, and only one free cell lies along the arrow of 31.",
      set: [[36,32]] },
    // 29
    { hint: "No simple step is left. This cell is 22.",
      set: [[32,22]] },
    // 30
    { hint: "No simple step is left. This cell is 3.",
      set: [[34,3]] },
    // 31
    { hint: "4 follows 3, and only one free cell lies along the arrow of 3.",
      set: [[48,4]] },
    // 32
    { hint: "No simple step is left. This cell is 34.",
      set: [[35,34]] },
    // 33
    { hint: "No simple step is left. This cell is 33.",
      set: [[37,33]] },
    // 34
    { hint: "No simple step is left. This cell is 30.",
      set: [[38,30]] },
    // 35
    { hint: "No simple step is left. This cell is 20.",
      set: [[39,20]] },
    // 36
    { hint: "No simple step is left. This cell is 16.",
      set: [[44,16]] },
    // 37
    { hint: "No simple step is left. This cell is 19.",
      set: [[45,19]] },
    // 38
    { hint: "18 follows 17, and only one free cell lies along the arrow of 17.",
      set: [[46,18]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
