// Turf, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('turf', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoidHVyZiIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjAsMCwwLDAsNCwwLDAsOSwyMSwwLDAsMCw3LDcsMCwwLDAsMCwwLDAsMCwwLDAsNCwyIiwiaCI6IjAwMDAyMDAyMjAwMDIyMDAwMDAwMDAwMTIifX0',
  steps: [
    // 1
    { hint: "Suppose E4 is a shaded cell.\nNow no number in the region at E5 fits its size of 1. So E4 is a white cell.",
      set: [[19,2]] },
    // 2
    { hint: "Suppose E2 is a shaded cell.\nNow the region at E2 can not reach any number. So E2 is a white cell.",
      set: [[9,2]] },
    // 3
    { hint: "The 4 at E1 is not its region's size: its region is already bigger than 4. So it counts 4 white cells around it, and the rest of its 3×3 block is white.",
      set: [[3,2]] },
    // 4
    { hint: "Suppose E3 is a shaded cell.\nNow the region at E3 can not reach any number. So E3 is a white cell.",
      set: [[14,2]] },
    // 5
    { hint: "The 9 at C2 is not its region's size: its region is already bigger than 9. So it counts 9 white cells around it, and the rest of its 3×3 block is white.",
      set: [[1,2],[2,2],[6,2],[11,2]] },
    // 6
    { hint: "The 7 at D3 is not its region's size: its region is already bigger than 7. So it counts 7 white cells around it, and the rest of its 3×3 block is shaded.",
      set: [[17,1],[18,1]] },
    // 7
    { hint: "The 7 at C3 is not its region's size: its region is already bigger than 7. So it counts 7 white cells around it, and the rest of its 3×3 block is white.",
      set: [[16,2]] },
    // 8
    { hint: "Suppose B5 is a shaded cell.\nNow the 21 at D2 can not count the white cells around it, and its region can not grow to 21 cells. So B5 is a white cell.",
      set: [[21,2]] },
    // 9
    { hint: "Suppose A1 is a shaded cell.\nNow the region at A1 can not reach any number. So A1 is a white cell.",
      set: [[0,2]] },
    // 10
    { hint: "Suppose A2 is a shaded cell.\nNow the region at A2 can not reach any number. So A2 is a white cell.",
      set: [[5,2]] },
    // 11
    { hint: "Suppose A3 is a shaded cell.\nNow the region at A3 can not reach any number. So A3 is a white cell.",
      set: [[10,2]] },
    // 12
    { hint: "Suppose A4 is a shaded cell.\nNow the region at A4 can not reach any number. So A4 is a white cell.",
      set: [[15,2]] },
    // 13
    { hint: "Suppose A5 is a shaded cell.\nNow the region at A5 can not reach any number. So A5 is a white cell.",
      set: [[20,2]] },
    // 14
    { hint: "The 21 at D2 can not count the white cells around it, so it is its region's size. The region has 21 cells, so it is closed off.",
      set: [[22,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
