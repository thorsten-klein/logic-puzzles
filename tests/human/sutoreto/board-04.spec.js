// Sutoreto, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sutoreto', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoic3V0b3JldG8iLCJkIjp7Im4iOjcsImIiOiIwMDAwMDAxMDEwMDEwMDAwMDAwMDAxMDAwMDEwMTAwMDAwMTAwMDEwMDExMTEwMDAwIiwidiI6IjA3NTAwMDAwMDAwMDA1MDAwNTAwMDAzMDAwMDMwMDYwMzAwMDIwMDAwMDAwMDQwMDMifX0',
  steps: [
    // 1
    { hint: "Only 4 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[0,4]] },
    // 2
    { hint: "Only 3 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[3,3]] },
    // 3
    { hint: "Only 6 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[4,6]] },
    // 4
    { hint: "Only 2 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[5,2]] },
    // 5
    { hint: "Only 5 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[7,5]] },
    // 6
    { hint: "Only 3 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[9,3]] },
    // 7
    { hint: "Only 4 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[10,4]] },
    // 8
    { hint: "Only 4 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[12,4]] },
    // 9
    { hint: "Only 6 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[14,6]] },
    // 10
    { hint: "Only 1 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[15,1]] },
    // 11
    { hint: "Only 7 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[16,7]] },
    // 12
    { hint: "Only 2 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[18,2]] },
    // 13
    { hint: "Only 3 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[19,3]] },
    // 14
    { hint: "Only 4 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[20,4]] },
    // 15
    { hint: "Only 2 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[23,2]] },
    // 16
    { hint: "Only 1 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[24,1]] },
    // 17
    { hint: "Only 4 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[25,4]] },
    // 18
    { hint: "Only 4 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[29,4]] },
    // 19
    { hint: "Only 2 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[31,2]] },
    // 20
    { hint: "Only 5 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[33,5]] },
    // 21
    { hint: "Only 3 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[35,3]] },
    // 22
    { hint: "Only 4 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[37,4]] },
    // 23
    { hint: "Only 6 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[39,6]] },
    // 24
    { hint: "Only 7 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[40,7]] },
    // 25
    { hint: "Only 5 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[46,5]] },
    // 26
    { hint: "Only 6 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[47,6]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
