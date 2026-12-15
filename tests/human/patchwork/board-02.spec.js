// Patchwork, board 02 (size 2), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('patchwork', 2, {
  size: 2,
  id: 'eyJ2IjoxLCJnIjoicGF0Y2h3b3JrIiwiZCI6eyJuIjo2LCJnIjoiMDAwMDAwMDEwMTAxMDIwMjAyMDMwNDA1MDYwNjA2MDMwNDA1MDcwODA5MDMwNDA1MDcwODA5MGEwYTBhMDcwODA5MGIwYjBiIiwidiI6IjAwMDMwMDAwMDAwMDAyMDAzMDIwMDAwMDAwMDAwMDAwMDAwMiJ9fQ',
  steps: [
    // 1
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[0,3]] },
    // 2
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[1,1]] },
    // 3
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[2,2]] },
    // 4
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[4,2]] },
    // 5
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[5,1]] },
    // 6
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[6,2]] },
    // 7
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[7,3]] },
    // 8
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[8,1]] },
    // 9
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[9,2]] },
    // 10
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[10,1]] },
    // 11
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[11,3]] },
    // 12
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[12,1]] },
    // 13
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[14,3]] },
    // 14
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[15,1]] },
    // 15
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[17,2]] },
    // 16
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[19,3]] },
    // 17
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[20,1]] },
    // 18
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[21,3]] },
    // 19
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[22,2]] },
    // 20
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[23,1]] },
    // 21
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[24,1]] },
    // 22
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[25,2]] },
    // 23
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[26,3]] },
    // 24
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[27,2]] },
    // 25
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[28,1]] },
    // 26
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[29,3]] },
    // 27
    { hint: "Only 3 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[30,3]] },
    // 28
    { hint: "Only 1 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[31,1]] },
    // 29
    { hint: "Only 2 fits here: its room, its neighbours and the digit counts of its row and column leave no other choice.",
      set: [[32,2]] },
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
