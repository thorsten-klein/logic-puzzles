// Trilogy, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('trilogy', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoidHJpbG9neSIsImQiOnsibiI6NSwidiI6IjMwMDEwMTAwMDMwMjAxMDAwMDAxMDIwMDIifX0',
  steps: [
    // 1
    { hint: "Only ■ fits here: any other figure would make three in a row all equal or all different.",
      set: [[1,1]] },
    // 2
    { hint: "Only ▲ fits here: any other figure would make three in a row all equal or all different.",
      set: [[2,3]] },
    // 3
    { hint: "Only ▲ fits here: any other figure would make three in a row all equal or all different.",
      set: [[4,3]] },
    // 4
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[6,2]] },
    // 5
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[7,2]] },
    // 6
    { hint: "Only ▲ fits here: any other figure would make three in a row all equal or all different.",
      set: [[8,3]] },
    // 7
    { hint: "Only ▲ fits here: any other figure would make three in a row all equal or all different.",
      set: [[10,3]] },
    // 8
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[12,2]] },
    // 9
    { hint: "Only ■ fits here: any other figure would make three in a row all equal or all different.",
      set: [[14,1]] },
    // 10
    { hint: "Only ▲ fits here: any other figure would make three in a row all equal or all different.",
      set: [[15,3]] },
    // 11
    { hint: "Only ▲ fits here: any other figure would make three in a row all equal or all different.",
      set: [[16,3]] },
    // 12
    { hint: "Only ■ fits here: any other figure would make three in a row all equal or all different.",
      set: [[17,1]] },
    // 13
    { hint: "Only ▲ fits here: any other figure would make three in a row all equal or all different.",
      set: [[18,3]] },
    // 14
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[20,2]] },
    // 15
    { hint: "Only ■ fits here: any other figure would make three in a row all equal or all different.",
      set: [[22,1]] },
    // 16
    { hint: "Only ■ fits here: any other figure would make three in a row all equal or all different.",
      set: [[23,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
