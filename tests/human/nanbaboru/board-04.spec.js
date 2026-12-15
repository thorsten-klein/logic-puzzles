// Nanbaboru, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nanbaboru', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibmFuYmFib3J1IiwiZCI6eyJuIjo3LCJrIjo1LCJtIjoiMDAwMDAwMTAyMjAwMDAwMDIwMDAwMDAwMjIwMDEwMDAwMDAwMjAwMDAwMDAwMDAxMSIsInYiOiI0MDAwMDAwMDAwMDAwMzAwMDUxMjAwMDQwMDA1MDAwMDAwMDUwMDQwMDAwMDAxMDAwIn19',
  steps: [
    // 1
    { hint: "Only 5 fits here: its row and column leave no other choice.",
      set: [[1,5]] },
    // 2
    { hint: "Only 2 fits here: its row and column leave no other choice.",
      set: [[2,2]] },
    // 3
    { hint: "Only 3 fits here: its row and column leave no other choice.",
      set: [[4,3]] },
    // 4
    { hint: "Only 1 fits here: its row and column leave no other choice.",
      set: [[6,1]] },
    // 5
    { hint: "Only 1 fits here: its row and column leave no other choice.",
      set: [[7,1]] },
    // 6
    { hint: "Only 2 fits here: its row and column leave no other choice.",
      set: [[10,2]] },
    // 7
    { hint: "Only 5 fits here: its row and column leave no other choice.",
      set: [[11,5]] },
    // 8
    { hint: "Only 4 fits here: its row and column leave no other choice.",
      set: [[12,4]] },
    // 9
    { hint: "Only 3 fits here: its row and column leave no other choice.",
      set: [[15,3]] },
    // 10
    { hint: "Only 4 fits here: its row and column leave no other choice.",
      set: [[20,4]] },
    // 11
    { hint: "Only 3 fits here: its row and column leave no other choice.",
      set: [[21,3]] },
    // 12
    { hint: "Only 2 fits here: its row and column leave no other choice.",
      set: [[22,2]] },
    // 13
    { hint: "Only 1 fits here: its row and column leave no other choice.",
      set: [[26,1]] },
    // 14
    { hint: "Only 2 fits here: its row and column leave no other choice.",
      set: [[28,2]] },
    // 15
    { hint: "Only 1 fits here: its row and column leave no other choice.",
      set: [[29,1]] },
    // 16
    { hint: "Only 5 fits here: its row and column leave no other choice.",
      set: [[30,5]] },
    // 17
    { hint: "Only 3 fits here: its row and column leave no other choice.",
      set: [[31,3]] },
    // 18
    { hint: "Only 4 fits here: its row and column leave no other choice.",
      set: [[32,4]] },
    // 19
    { hint: "Only 1 fits here: its row and column leave no other choice.",
      set: [[37,1]] },
    // 20
    { hint: "Only 2 fits here: its row and column leave no other choice.",
      set: [[39,2]] },
    // 21
    { hint: "Only 3 fits here: its row and column leave no other choice.",
      set: [[40,3]] },
    // 22
    { hint: "Only 4 fits here: its row and column leave no other choice.",
      set: [[43,4]] },
    // 23
    { hint: "Only 3 fits here: its row and column leave no other choice.",
      set: [[44,3]] },
    // 24
    { hint: "Only 5 fits here: its row and column leave no other choice.",
      set: [[47,5]] },
    // 25
    { hint: "Only 2 fits here: its row and column leave no other choice.",
      set: [[48,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
