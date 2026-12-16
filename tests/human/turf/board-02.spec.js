// Turf, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('turf', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoidHVyZiIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjQsMCwwLDQsMiw2LDAsMCwwLDAsMjEsMCwwLDAsMCw2LDAsOSwwLDAsMCwwLDAsMCwwIiwiaCI6IjIwMDExMjAwMDAyMDAwMDIwMjAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "Suppose D2 is a shaded cell.\nNow the 2 at E1 can not count the white cells around it, and its region is bigger than 2.\nThat is not possible, so D2 must be a white cell.",
      set: [[8,2]] },
    // 2
    { hint: "Suppose E2 is a shaded cell.\nNow the 2 at E1 can not count the white cells around it, and its region is bigger than 2.\nThat is not possible, so E2 must be a white cell.",
      set: [[9,2]] },
    // 3
    { hint: "Suppose B1 is a shaded cell.\nThen B2, B3, A5 and B4 are shaded cells, since the 4 at A1 can not count the white cells around it, so it is its region's size. The region has 4 cells, so it is closed off.\nNow the 6 at A2 can not count the white cells around it, and its region can not grow to 6 cells.\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 4
    { hint: "The 4 at A1 is not its region's size: its region is already bigger than 4. So it counts 4 white cells around it, and the rest of its 3×3 block is white.",
      set: [[6,2]] },
    // 5
    { hint: "Suppose B3 is a shaded cell.\nThen C2, C1, A5 and B4 are shaded cells, since the 6 at A2 can not count the white cells around it, so it is its region's size. The region has 6 cells, so it is closed off.\nThen C3 is a white cell, since the 4 at D1 can not count the white cells around it, so it is its region's size. The region has 4 cells, so it is closed off.\nNow the 21 at A3 can not count the white cells around it, and its region can not grow to 21 cells.\nThat is not possible, so B3 must be a white cell.",
      set: [[11,2]] },
    // 6
    { hint: "The 6 at A4 is not its region's size: its region is already bigger than 6. So it counts 6 white cells around it, and the rest of its 3×3 block is white.",
      set: [[16,2],[20,2],[21,2]] },
    // 7
    { hint: "The 9 at C4 is not its region's size: its region is already bigger than 9. So it counts 9 white cells around it, and the rest of its 3×3 block is white.",
      set: [[12,2],[13,2],[18,2],[22,2],[23,2]] },
    // 8
    { hint: "Suppose E3 is a shaded cell.\nNow the region at E3 can not reach any number.\nThat is not possible, so E3 must be a white cell.",
      set: [[14,2]] },
    // 9
    { hint: "Suppose E4 is a shaded cell.\nNow the region at E4 can not reach any number.\nThat is not possible, so E4 must be a white cell.",
      set: [[19,2]] },
    // 10
    { hint: "Suppose E5 is a shaded cell.\nNow the region at E5 can not reach any number.\nThat is not possible, so E5 must be a white cell.",
      set: [[24,2]] },
    // 11
    { hint: "The 21 at A3 can not count the white cells around it, so it is its region's size. The region has 21 cells, so it is closed off.",
      set: [[7,1],[2,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
