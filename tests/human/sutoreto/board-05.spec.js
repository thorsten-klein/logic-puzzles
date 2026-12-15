// Sutoreto, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sutoreto', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoic3V0b3JldG8iLCJkIjp7Im4iOjgsImIiOiIwMDAwMDAwMDAwMDAxMDAwMTExMDAwMDAwMDExMTAwMDAwMDAwMDAwMTAwMDAwMDEwMDAxMTAwMDAwMTEwMDAwIiwidiI6IjAwNjAyMDA0NjAwMDAwMDUwMDAwMDAxMDgwMDAwMDg3MDAwMDQyMDAwMDAwMDQwMDAwMDAwMDA2MjAwMDQwMDAifX0',
  steps: [
    // 1
    { hint: "Only 7 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[0,7]] },
    // 2
    { hint: "Only 8 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[1,8]] },
    // 3
    { hint: "Only 3 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[3,3]] },
    // 4
    { hint: "Only 1 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[5,1]] },
    // 5
    { hint: "Only 5 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[6,5]] },
    // 6
    { hint: "Only 7 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[9,7]] },
    // 7
    { hint: "Only 5 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[10,5]] },
    // 8
    { hint: "Only 4 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[11,4]] },
    // 9
    { hint: "Only 3 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[13,3]] },
    // 10
    { hint: "Only 4 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[14,4]] },
    // 11
    { hint: "Only 2 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[19,2]] },
    // 12
    { hint: "Only 4 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[20,4]] },
    // 13
    { hint: "Only 5 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[21,5]] },
    // 14
    { hint: "Only 3 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[23,3]] },
    // 15
    { hint: "Only 7 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[25,7]] },
    // 16
    { hint: "Only 6 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[29,6]] },
    // 17
    { hint: "Only 7 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[32,7]] },
    // 18
    { hint: "Only 5 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[33,5]] },
    // 19
    { hint: "Only 1 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[34,1]] },
    // 20
    { hint: "Only 8 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[35,8]] },
    // 21
    { hint: "Only 3 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[38,3]] },
    // 22
    { hint: "Only 6 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[39,6]] },
    // 23
    { hint: "Only 6 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[41,6]] },
    // 24
    { hint: "Only 3 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[42,3]] },
    // 25
    { hint: "Only 7 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[43,7]] },
    // 26
    { hint: "Only 5 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[44,5]] },
    // 27
    { hint: "Only 2 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[46,2]] },
    // 28
    { hint: "Only 3 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[48,3]] },
    // 29
    { hint: "Only 4 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[49,4]] },
    // 30
    { hint: "Only 2 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[50,2]] },
    // 31
    { hint: "Only 8 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[53,8]] },
    // 32
    { hint: "Only 7 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[54,7]] },
    // 33
    { hint: "Only 3 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[57,3]] },
    // 34
    { hint: "Only 7 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[61,7]] },
    // 35
    { hint: "Only 6 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[62,6]] },
    // 36
    { hint: "Only 5 fits here: its stretches across and down must be runs of consecutive numbers.",
      set: [[63,5]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
