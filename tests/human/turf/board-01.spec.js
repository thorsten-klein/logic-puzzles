// Turf, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('turf', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoidHVyZiIsImQiOnsiciI6NCwiYyI6NCwiZyI6IjAsMCwwLDAsMCwxLDAsMCwwLDgsMCwwLDAsOCwwLDQiLCJoIjoiMDAwMDAxMDAwMTAwMDIwMiJ9fQ',
  steps: [
    // 1
    { hint: "Suppose C1 is a white cell.\nThen A1, B1, A2, C2, A3 and C3 are shaded cells, since the 1 at B2 is not its region's size: its region is already bigger than 1. So it counts 1 white cell around it, and the rest of its 3×3 block is shaded.\nThen A4, C4, D3 and D2 are white cells, since the 8 at B3 can not count the white cells around it, so it is its region's size. The region has 8 cells, so it is closed off.\nNow the 4 at D4 can not count the white cells around it, and its region is bigger than 4.\nThat is not possible, so C1 must be a shaded cell.",
      set: [[2,1]] },
    // 2
    { hint: "Suppose C4 is a shaded cell.\nNow the 8 at B4 can not count the white cells around it, and its region can not grow to 8 cells.\nThat is not possible, so C4 must be a white cell.",
      set: [[14,2]] },
    // 3
    { hint: "Suppose C2 is a white cell.\nThen A1, B1, A2, A3 and C3 are shaded cells, since the 1 at B2 is not its region's size: its region is already bigger than 1. So it counts 1 white cell around it, and the rest of its 3×3 block is shaded.\nThen A4, D3 and D1 are white cells, since the 8 at B3 can not count the white cells around it, so it is its region's size. The region has 8 cells, so it is closed off.\nNow the 4 at D4 can not count the white cells around it, and its region is bigger than 4.\nThat is not possible, so C2 must be a shaded cell.",
      set: [[6,1]] },
    // 4
    { hint: "Suppose A4 is a shaded cell.\nNow the 8 at B4 can not count the white cells around it, and its region can not grow to 8 cells.\nThat is not possible, so A4 must be a white cell.",
      set: [[12,2]] },
    // 5
    { hint: "Suppose C3 is a shaded cell.\nThen D3 and A3 are shaded cells, since the 4 at D4 can not count the white cells around it, so it is its region's size. The region has 4 cells, so it is closed off.\nNow the 8 at B4 can not count the white cells around it, and its region can not grow to 8 cells.\nThat is not possible, so C3 must be a white cell.",
      set: [[10,2]] },
    // 6
    { hint: "The 1 at B2 is not its region's size: its region is already bigger than 1. So it counts 1 white cell around it, and the rest of its 3×3 block is shaded.",
      set: [[0,1],[1,1],[4,1],[8,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
