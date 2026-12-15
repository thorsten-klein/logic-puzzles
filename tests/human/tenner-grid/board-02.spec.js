// Tenner Grid, board 02 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tenner-grid', 2, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoidGVubmVyLWdyaWQiLCJkIjp7InIiOjQsInMiOiIyNSw4LDExLDM0LDgsMjgsMTYsMjAsMTcsMTMiLCJnIjoiLi4xLjYuLi4uLjYwLi4uLi44Li4uLi4uLi4uNi4uLjIwLi4uMy4uLiJ9fQ',
  steps: [
    // 1
    { hint: "Only 2 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[7,3]] },
    // 2
    { hint: "Only 1 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[14,2]] },
    // 3
    { hint: "Only 0 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[24,1]] },
    // 4
    { hint: "Only 1 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[34,2]] },
    // 5
    { hint: "Only 4 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[37,5]] },
    // 6
    { hint: "No simple step is left. This cell is 7.",
      set: [[0,8]] },
    // 7
    { hint: "No simple step is left. This cell is 5.",
      set: [[1,6]] },
    // 8
    { hint: "Only 1 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[21,2]] },
    // 9
    { hint: "No simple step is left. This cell is 8.",
      set: [[3,9]] },
    // 10
    { hint: "Only 9 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[5,10]] },
    // 11
    { hint: "Only 9 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[13,10]] },
    // 12
    { hint: "Only 8 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[23,9]] },
    // 13
    { hint: "Only 9 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[33,10]] },
    // 14
    { hint: "No simple step is left. This cell is 4.",
      set: [[6,5]] },
    // 15
    { hint: "Only 3 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[8,4]] },
    // 16
    { hint: "Only 0 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[9,1]] },
    // 17
    { hint: "Only 3 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[12,4]] },
    // 18
    { hint: "Only 5 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[15,6]] },
    // 19
    { hint: "Only 7 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[16,8]] },
    // 20
    { hint: "Only 4 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[18,5]] },
    // 21
    { hint: "Only 2 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[19,3]] },
    // 22
    { hint: "Only 4 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[20,5]] },
    // 23
    { hint: "Only 7 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[22,8]] },
    // 24
    { hint: "Only 9 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[25,10]] },
    // 25
    { hint: "Only 2 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[26,3]] },
    // 26
    { hint: "Only 3 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[28,4]] },
    // 27
    { hint: "Only 5 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[29,6]] },
    // 28
    { hint: "Only 8 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[30,9]] },
    // 29
    { hint: "Only 5 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[35,6]] },
    // 30
    { hint: "Only 7 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[38,8]] },
    // 31
    { hint: "Only 6 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[39,7]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
