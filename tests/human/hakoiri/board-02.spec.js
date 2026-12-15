// Hakoiri, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hakoiri', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiaGFrb2lyaSIsImQiOnsibiI6NSwiZyI6IjAwMDAwMTAxMDIwMDAwMDEwMTAyMDAwMDAxMDMwMjAxMDEwMTAzMDIwMTAxMDMwMzAzIiwidiI6IjEzMjAwMDAxMDAwMjMyMDAwMDEwMDAwMzAifX0',
  steps: [
    // 1
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[3,4]] },
    // 2
    { hint: "Only ⬤ fits here: each room needs one of each, and equal figures may not touch.",
      set: [[4,2]] },
    // 3
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[5,4]] },
    // 4
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[6,4]] },
    // 5
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[8,4]] },
    // 6
    { hint: "Only ■ fits here: each room needs one of each, and equal figures may not touch.",
      set: [[9,1]] },
    // 7
    { hint: "No figure fits here any more. This cell stays empty.",
      set: [[10,4]] },
    // 8
    { hint: "Only ▲ fits here: each room needs one of each, and equal figures may not touch.",
      set: [[14,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
