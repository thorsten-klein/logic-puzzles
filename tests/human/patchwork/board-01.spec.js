// Patchwork, board 01 (size 2), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('patchwork', 1, {
  size: 2,
  id: 'eyJ2IjoxLCJnIjoicGF0Y2h3b3JrIiwiZCI6eyJuIjo2LCJnIjoiMDAwMTAxMDEwMjAzMDAwNDA1MDYwMjAzMDAwNDA1MDYwMjAzMDcwNDA1MDYwODA5MDcwYTBhMGEwODA5MDcwYjBiMGIwODA5IiwidiI6IjAwMDAwMDAxMDAwMDAwMDAwMDAwMDEyMDAwMDAwMDAwMjAwMSJ9fQ',
  steps: [
    // 1
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[0,1]] },
    // 2
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[1,2]] },
    // 3
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[2,1]] },
    // 4
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[3,3]] },
    // 5
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[4,2]] },
    // 6
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[5,3]] },
    // 7
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[6,2]] },
    // 8
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[8,3]] },
    // 9
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[9,2]] },
    // 10
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[10,3]] },
    // 11
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[11,1]] },
    // 12
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[12,3]] },
    // 13
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[13,2]] },
    // 14
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[14,1]] },
    // 15
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[15,3]] },
    // 16
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[16,1]] },
    // 17
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[17,2]] },
    // 18
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[18,1]] },
    // 19
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[19,3]] },
    // 20
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[20,2]] },
    // 21
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[23,3]] },
    // 22
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[24,3]] },
    // 23
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[25,1]] },
    // 24
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[26,3]] },
    // 25
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[27,2]] },
    // 26
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[28,1]] },
    // 27
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[29,2]] },
    // 28
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[30,2]] },
    // 29
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[31,3]] },
    // 30
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[33,1]] },
    // 31
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[34,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
