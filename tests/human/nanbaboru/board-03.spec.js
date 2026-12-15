// Nanbaboru, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nanbaboru', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibmFuYmFib3J1IiwiZCI6eyJuIjo2LCJrIjo0LCJtIjoiMDAwMDAyMDAwMDAwMTExMDAwMDAxMjAwMDAwMDAwMDAwMjAwIiwidiI6IjAwMDAwMDAxNDAwMDAwMDAwMDAyMDAwMDAwMDMwMDAwMjA0MCJ9fQ',
  steps: [
    // 1
    { hint: "Only 1 fits here: its row and column leave no other choice.",
      set: [[0,1]] },
    // 2
    { hint: "Only 3 fits here: its row and column leave no other choice.",
      set: [[1,3]] },
    // 3
    { hint: "Only 4 fits here: its row and column leave no other choice.",
      set: [[3,4]] },
    // 4
    { hint: "Only 2 fits here: its row and column leave no other choice.",
      set: [[4,2]] },
    // 5
    { hint: "Only 2 fits here: its row and column leave no other choice.",
      set: [[9,2]] },
    // 6
    { hint: "Only 3 fits here: its row and column leave no other choice.",
      set: [[11,3]] },
    // 7
    { hint: "Only 2 fits here: its row and column leave no other choice.",
      set: [[12,2]] },
    // 8
    { hint: "Only 4 fits here: its row and column leave no other choice.",
      set: [[13,4]] },
    // 9
    { hint: "Only 3 fits here: its row and column leave no other choice.",
      set: [[14,3]] },
    // 10
    { hint: "Only 1 fits here: its row and column leave no other choice.",
      set: [[15,1]] },
    // 11
    { hint: "Only 1 fits here: its row and column leave no other choice.",
      set: [[20,1]] },
    // 12
    { hint: "Only 3 fits here: its row and column leave no other choice.",
      set: [[22,3]] },
    // 13
    { hint: "Only 4 fits here: its row and column leave no other choice.",
      set: [[23,4]] },
    // 14
    { hint: "Only 4 fits here: its row and column leave no other choice.",
      set: [[24,4]] },
    // 15
    { hint: "Only 1 fits here: its row and column leave no other choice.",
      set: [[28,1]] },
    // 16
    { hint: "Only 2 fits here: its row and column leave no other choice.",
      set: [[29,2]] },
    // 17
    { hint: "Only 3 fits here: its row and column leave no other choice.",
      set: [[30,3]] },
    // 18
    { hint: "Only 1 fits here: its row and column leave no other choice.",
      set: [[35,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
