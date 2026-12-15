// Nanbaboru, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nanbaboru', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoibmFuYmFib3J1IiwiZCI6eyJuIjo4LCJrIjo2LCJtIjoiMDAwMjAxMDAwMDAwMDEwMDAyMDAwMDAwMDAwMDAwMDAyMDAwMjAwMDAwMDAwMTEwMDAxMDAwMTAwMDAwMjAxMCIsInYiOiIwMDAwMDAwMDAzNDAwMDA2MDAwMzYwMDA0MDYwMDAwNTAwMDAwMDQwMDAwMTMwMDAwMDAwMjUwMDA2MDAwMTAwIn19',
  steps: [
    // 1
    { hint: "Only 6 fits here: its row and column leave no other choice.",
      set: [[0,6]] },
    // 2
    { hint: "Only 2 fits here: its row and column leave no other choice.",
      set: [[1,2]] },
    // 3
    { hint: "Only 5 fits here: its row and column leave no other choice.",
      set: [[2,5]] },
    // 4
    { hint: "Only 4 fits here: its row and column leave no other choice.",
      set: [[4,4]] },
    // 5
    { hint: "Only 3 fits here: its row and column leave no other choice.",
      set: [[5,3]] },
    // 6
    { hint: "Only 1 fits here: its row and column leave no other choice.",
      set: [[7,1]] },
    // 7
    { hint: "Only 1 fits here: its row and column leave no other choice.",
      set: [[8,1]] },
    // 8
    { hint: "Only 5 fits here: its row and column leave no other choice.",
      set: [[12,5]] },
    // 9
    { hint: "Only 2 fits here: its row and column leave no other choice.",
      set: [[13,2]] },
    // 10
    { hint: "Only 5 fits here: its row and column leave no other choice.",
      set: [[16,5]] },
    // 11
    { hint: "Only 1 fits here: its row and column leave no other choice.",
      set: [[18,1]] },
    // 12
    { hint: "Only 2 fits here: its row and column leave no other choice.",
      set: [[22,2]] },
    // 13
    { hint: "Only 4 fits here: its row and column leave no other choice.",
      set: [[23,4]] },
    // 14
    { hint: "Only 2 fits here: its row and column leave no other choice.",
      set: [[27,2]] },
    // 15
    { hint: "Only 1 fits here: its row and column leave no other choice.",
      set: [[28,1]] },
    // 16
    { hint: "Only 3 fits here: its row and column leave no other choice.",
      set: [[30,3]] },
    // 17
    { hint: "Only 1 fits here: its row and column leave no other choice.",
      set: [[33,1]] },
    // 18
    { hint: "Only 2 fits here: its row and column leave no other choice.",
      set: [[34,2]] },
    // 19
    { hint: "Only 5 fits here: its row and column leave no other choice.",
      set: [[35,5]] },
    // 20
    { hint: "Only 6 fits here: its row and column leave no other choice.",
      set: [[37,6]] },
    // 21
    { hint: "Only 3 fits here: its row and column leave no other choice.",
      set: [[39,3]] },
    // 22
    { hint: "Only 2 fits here: its row and column leave no other choice.",
      set: [[40,2]] },
    // 23
    { hint: "Only 5 fits here: its row and column leave no other choice.",
      set: [[41,5]] },
    // 24
    { hint: "Only 4 fits here: its row and column leave no other choice.",
      set: [[45,4]] },
    // 25
    { hint: "Only 6 fits here: its row and column leave no other choice.",
      set: [[46,6]] },
    // 26
    { hint: "Only 4 fits here: its row and column leave no other choice.",
      set: [[49,4]] },
    // 27
    { hint: "Only 3 fits here: its row and column leave no other choice.",
      set: [[50,3]] },
    // 28
    { hint: "Only 6 fits here: its row and column leave no other choice.",
      set: [[51,6]] },
    // 29
    { hint: "Only 1 fits here: its row and column leave no other choice.",
      set: [[54,1]] },
    // 30
    { hint: "Only 3 fits here: its row and column leave no other choice.",
      set: [[56,3]] },
    // 31
    { hint: "Only 4 fits here: its row and column leave no other choice.",
      set: [[59,4]] },
    // 32
    { hint: "Only 5 fits here: its row and column leave no other choice.",
      set: [[62,5]] },
    // 33
    { hint: "Only 2 fits here: its row and column leave no other choice.",
      set: [[63,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
