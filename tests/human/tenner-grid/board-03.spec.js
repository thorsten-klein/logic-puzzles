// Tenner Grid, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tenner-grid', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoidGVubmVyLWdyaWQiLCJkIjp7InIiOjUsInMiOiIxNywyMywyNSwyOCwzNCwxNiwxOCwxOCwxOSwyNyIsImciOiIuLi42Li4wMy40Li4uLjUyLjQuNi4yLjkuLi4uOC4uLi4uNS4uMC4uODYzLi4uLi4uLiJ9fQ',
  steps: [
    // 1
    { hint: "Only 9 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[44,10]] },
    // 2
    { hint: "No simple step is left. This cell is 1.",
      set: [[0,2]] },
    // 3
    { hint: "No simple step is left. This cell is 2.",
      set: [[1,3]] },
    // 4
    { hint: "Only 9 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[11,10]] },
    // 5
    { hint: "Only 4 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[31,5]] },
    // 6
    { hint: "No simple step is left. This cell is 7.",
      set: [[2,8]] },
    // 7
    { hint: "Only 5 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[8,6]] },
    // 8
    { hint: "No simple step is left. This cell is 8.",
      set: [[4,9]] },
    // 9
    { hint: "Only 9 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[5,10]] },
    // 10
    { hint: "Only 7 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[24,8]] },
    // 11
    { hint: "Only 3 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[25,4]] },
    // 12
    { hint: "Only 1 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[26,2]] },
    // 13
    { hint: "Only 6 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[27,7]] },
    // 14
    { hint: "Only 4 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[29,5]] },
    // 15
    { hint: "Only 2 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[35,3]] },
    // 16
    { hint: "Only 0 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[45,1]] },
    // 17
    { hint: "Only 1 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[46,2]] },
    // 18
    { hint: "Only 5 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[47,6]] },
    // 19
    { hint: "No simple step is left. This cell is 0.",
      set: [[10,1]] },
    // 20
    { hint: "Only 8 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[12,9]] },
    // 21
    { hint: "Only 3 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[13,4]] },
    // 22
    { hint: "Only 7 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[16,8]] },
    // 23
    { hint: "Only 1 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[18,2]] },
    // 24
    { hint: "Only 5 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[20,6]] },
    // 25
    { hint: "Only 0 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[22,1]] },
    // 26
    { hint: "Only 3 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[30,4]] },
    // 27
    { hint: "Only 7 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[32,8]] },
    // 28
    { hint: "Only 8 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[33,9]] },
    // 29
    { hint: "Only 9 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[36,10]] },
    // 30
    { hint: "Only 1 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[38,2]] },
    // 31
    { hint: "Only 6 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[39,7]] },
    // 32
    { hint: "Only 2 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[43,3]] },
    // 33
    { hint: "Only 4 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[48,5]] },
    // 34
    { hint: "Only 7 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[49,8]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
