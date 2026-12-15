// Trilogy, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('trilogy', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoidHJpbG9neSIsImQiOnsibiI6NCwidiI6IjEyMjAzMDEzMTAwMDAwMjAifX0',
  steps: [
    // 1
    { hint: "Only ■ fits here: any other figure would make three in a row all equal or all different.",
      set: [[3,1]] },
    // 2
    { hint: "Only ■ fits here: any other figure would make three in a row all equal or all different.",
      set: [[5,1]] },
    // 3
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[9,2]] },
    // 4
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[10,2]] },
    // 5
    { hint: "Only ■ fits here: any other figure would make three in a row all equal or all different.",
      set: [[11,1]] },
    // 6
    { hint: "Only ■ fits here: any other figure would make three in a row all equal or all different.",
      set: [[12,1]] },
    // 7
    { hint: "Only ⬤ fits here: any other figure would make three in a row all equal or all different.",
      set: [[13,2]] },
    // 8
    { hint: "Only ■ fits here: any other figure would make three in a row all equal or all different.",
      set: [[15,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
