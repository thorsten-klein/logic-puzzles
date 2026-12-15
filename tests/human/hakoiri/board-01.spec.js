// Hakoiri, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hakoiri', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiaGFrb2lyaSIsImQiOnsibiI6NCwiZyI6IjAyMDIwMjAyMDEwMjAwMDAwMTAyMDAwMDAxMDIwMDAwIiwidiI6IjAyMzAwMDEwMDAzMDMwMjAifX0',
  steps: [
    // 1
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[0,4]] },
    // 2
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[3,4]] },
    // 3
    { hint: "Only ■ fits here: each room needs one of each, and equal figures may not touch.",
      set: [[4,1]] },
    // 4
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[5,4]] },
    // 5
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[7,4]] },
    // 6
    { hint: "Only ⬤ fits here: each room needs one of each, and equal figures may not touch.",
      set: [[8,2]] },
    // 7
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[9,4]] },
    // 8
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[11,4]] },
    // 9
    { hint: "Only ■ fits here: each room needs one of each, and equal figures may not touch.",
      set: [[13,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
