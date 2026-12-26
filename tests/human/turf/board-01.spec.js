// Turf, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('turf', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoidHVyZiIsImQiOnsiciI6NCwiYyI6NCwiZyI6IjAsMCwyLDIsMTIsNCwwLDAsMCwwLDAsMCwwLDAsMCwwIiwiaCI6IjAwMTIyMTAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "Suppose D2 is a shaded cell.\nNow no number in the region at D1 fits its size of 1. So D2 is a white cell.",
      set: [[7,2]] },
    // 2
    { hint: "Suppose C2 is a white cell.\nNow the 2 at D1 can not count the white cells around it, and its region is bigger than 2. So C2 is a shaded cell.",
      set: [[6,1]] },
    // 3
    { hint: "The 2 at C1 is not its region's size: its region is already bigger than 2. So it counts 2 white cells around it, and the rest of its 3×3 block is shaded.",
      set: [[1,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
