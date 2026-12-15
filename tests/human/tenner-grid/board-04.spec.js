// Tenner Grid, board 04 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tenner-grid', 4, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoidGVubmVyLWdyaWQiLCJkIjp7InIiOjUsInMiOiIyMywxMiwzMCwyNSwzMSwxOCwxOSwyMywxOCwyNiIsImciOiIuLjguNS4uLi43OTAuLi4uLi4zLi43LjIuLjM2MS4uLjUuLi4uLi4uLjQ3Li4uMjEuOCJ9fQ',
  steps: [
    // 1
    { hint: "Only 1 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[1,2]] },
    // 2
    { hint: "Only 6 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[12,7]] },
    // 3
    { hint: "Only 4 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[22,5]] },
    // 4
    { hint: "Only 0 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[31,1]] },
    // 5
    { hint: "No simple step is left. This cell is 4.",
      set: [[0,5]] },
    // 6
    { hint: "Only 5 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[20,6]] },
    // 7
    { hint: "Only 0 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[29,1]] },
    // 8
    { hint: "Only 2 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[30,3]] },
    // 9
    { hint: "Only 3 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[40,4]] },
    // 10
    { hint: "No simple step is left. This cell is 9.",
      set: [[3,10]] },
    // 11
    { hint: "No simple step is left. This cell is 3.",
      set: [[5,4]] },
    // 12
    { hint: "No simple step is left. This cell is 2.",
      set: [[6,3]] },
    // 13
    { hint: "Only 0 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[7,1]] },
    // 14
    { hint: "Only 6 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[8,7]] },
    // 15
    { hint: "Only 7 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[13,8]] },
    // 16
    { hint: "Only 4 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[14,5]] },
    // 17
    { hint: "Only 1 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[15,2]] },
    // 18
    { hint: "Only 5 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[16,6]] },
    // 19
    { hint: "Only 8 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[17,9]] },
    // 20
    { hint: "Only 2 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[19,3]] },
    // 21
    { hint: "Only 9 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[24,10]] },
    // 22
    { hint: "Only 8 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[25,9]] },
    // 23
    { hint: "Only 1 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[33,2]] },
    // 24
    { hint: "Only 4 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[34,5]] },
    // 25
    { hint: "Only 6 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[35,7]] },
    // 26
    { hint: "Only 7 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[36,8]] },
    // 27
    { hint: "Only 8 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[37,9]] },
    // 28
    { hint: "Only 3 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[38,4]] },
    // 29
    { hint: "Only 9 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[39,10]] },
    // 30
    { hint: "Only 6 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[43,7]] },
    // 31
    { hint: "Only 9 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[44,10]] },
    // 32
    { hint: "Only 0 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[45,1]] },
    // 33
    { hint: "Only 5 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[48,6]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
