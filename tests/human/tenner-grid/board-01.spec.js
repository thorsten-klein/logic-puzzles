// Tenner Grid, board 01 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tenner-grid', 1, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoidGVubmVyLWdyaWQiLCJkIjp7InIiOjMsInMiOiIxMSwyMSw5LDgsMTYsMTMsMTksMTAsMTIsMTYiLCJnIjoiLi4wMy4uNy4uLi4uLi4uMy4uLjguLjAuLi4uNy4uIn19',
  steps: [
    // 1
    { hint: "Only 9 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[12,10]] },
    // 2
    { hint: "No simple step is left. This cell is 2.",
      set: [[0,3]] },
    // 3
    { hint: "Only 1 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[7,2]] },
    // 4
    { hint: "Only 2 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[17,3]] },
    // 5
    { hint: "No simple step is left. This cell is 8.",
      set: [[1,9]] },
    // 6
    { hint: "No simple step is left. This cell is 5.",
      set: [[4,6]] },
    // 7
    { hint: "Only 9 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[5,10]] },
    // 8
    { hint: "Only 4 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[8,5]] },
    // 9
    { hint: "Only 6 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[9,7]] },
    // 10
    { hint: "Only 0 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[10,1]] },
    // 11
    { hint: "Only 7 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[11,8]] },
    // 12
    { hint: "Only 1 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[13,2]] },
    // 13
    { hint: "Only 6 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[14,7]] },
    // 14
    { hint: "Only 4 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[16,5]] },
    // 15
    { hint: "Only 5 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[18,6]] },
    // 16
    { hint: "Only 9 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[20,10]] },
    // 17
    { hint: "Only 6 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[21,7]] },
    // 18
    { hint: "Only 4 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[23,5]] },
    // 19
    { hint: "Only 5 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[24,6]] },
    // 20
    { hint: "Only 1 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[25,2]] },
    // 21
    { hint: "Only 8 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[26,9]] },
    // 22
    { hint: "Only 3 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[28,4]] },
    // 23
    { hint: "Only 2 fits here. Its row, its neighbours and the column sum rule out the rest.",
      set: [[29,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
