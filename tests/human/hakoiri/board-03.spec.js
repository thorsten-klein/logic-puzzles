// Hakoiri, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hakoiri', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiaGFrb2lyaSIsImQiOnsibiI6NiwiZyI6IjAyMDIwMzAzMDMwMzAyMDEwMzAwMDAwMzAxMDEwMTAwMDAwMzAxMDEwNDAwMDUwMzAxMDQwNDA1MDUwNTA0MDQwNDA0MDUwNSIsInYiOiIwMzAyMDAwMDAwMTMzMjEyMDAwMDMwMzAwMjEyMTAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "Only ⬤ fits here: each room needs one of each, and equal figures may not touch.",
      set: [[0,2]] },
    // 2
    { hint: "Only ■ fits here: each room needs one of each, and equal figures may not touch.",
      set: [[2,1]] },
    // 3
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[4,4]] },
    // 4
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[5,4]] },
    // 5
    { hint: "Only ■ fits here: each room needs one of each, and equal figures may not touch.",
      set: [[6,1]] },
    // 6
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[7,4]] },
    // 7
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[8,4]] },
    // 8
    { hint: "Only ▲ fits here: each room needs one of each, and equal figures may not touch.",
      set: [[9,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
