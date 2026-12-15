// Tenner Grid, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tenner-grid', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoidGVubmVyLWdyaWQiLCJkIjp7InIiOjYsInMiOiIyMCwyNiwzMSwyNywyOCwxOCwzOCwyNywyMywzMiIsImciOiIuMzguLjA2LjIuMS4uNS4zLi4uLi4zLjIuLi4uMS42MTQuLi44Li4uLi4uMjYuLjAuLjIuNjcuMzkuLi4ifX0',
  steps: [
    // 1
    { hint: "Only 7 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[0,8]] },
    // 2
    { hint: "Only 4 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[3,5]] },
    // 3
    { hint: "Only 0 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[12,1]] },
    // 4
    { hint: "Only 0 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[20,1]] },
    // 5
    { hint: "Only 8 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[22,9]] },
    // 6
    { hint: "Only 7 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[33,8]] },
    // 7
    { hint: "Only 4 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[40,5]] },
    // 8
    { hint: "Only 5 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[42,6]] },
    // 9
    { hint: "No simple step is left. This cell is 1.",
      set: [[4,2]] },
    // 10
    { hint: "No simple step is left. This cell is 5.",
      set: [[7,6]] },
    // 11
    { hint: "Only 9 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[9,10]] },
    // 12
    { hint: "No simple step is left. This cell is 2.",
      set: [[11,3]] },
    // 13
    { hint: "Only 9 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[41,10]] },
    // 14
    { hint: "Only 8 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[51,9]] },
    // 15
    { hint: "No simple step is left. This cell is 9.",
      set: [[14,10]] },
    // 16
    { hint: "Only 0 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[59,1]] },
    // 17
    { hint: "No simple step is left. This cell is 8.",
      set: [[16,9]] },
    // 18
    { hint: "Only 4 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[24,5]] },
    // 19
    { hint: "Only 5 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[25,6]] },
    // 20
    { hint: "Only 6 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[26,7]] },
    // 21
    { hint: "Only 3 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[34,4]] },
    // 22
    { hint: "Only 0 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[35,1]] },
    // 23
    { hint: "Only 7 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[45,8]] },
    // 24
    { hint: "Only 1 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[46,2]] },
    // 25
    { hint: "Only 5 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[54,6]] },
    // 26
    { hint: "Only 4 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[57,5]] },
    // 27
    { hint: "Only 1 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[58,2]] },
    // 28
    { hint: "No simple step is left. This cell is 7.",
      set: [[17,8]] },
    // 29
    { hint: "Only 6 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[18,7]] },
    // 30
    { hint: "Only 4 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[19,5]] },
    // 31
    { hint: "Only 9 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[27,10]] },
    // 32
    { hint: "Only 7 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[29,8]] },
    // 33
    { hint: "Only 2 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[37,3]] },
    // 34
    { hint: "Only 5 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[38,6]] },
    // 35
    { hint: "Only 9 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[39,10]] },
    // 36
    { hint: "Only 8 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[48,9]] },
    // 37
    { hint: "Only 3 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[49,4]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
