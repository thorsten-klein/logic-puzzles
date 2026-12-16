// Turf, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('turf', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoidHVyZiIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjQsMCwwLDAsNCwwLDAsMCwwLDAsMCwzLDQsNywwLDAsOSwwLDAsMCwwLDQsMCwwLDAsMCwxLDAsMCwwLDAsMjIsMCwwLDAsMCIsImgiOiIxMDAwMjAwMDAwMDIyMjAwMTAwMDAyMDAwMDEwMDAwMjAwMDAifX0',
  steps: [
    // 1
    { hint: "The 1 at C5 can not count the white cells around it, so it is its region's size. The region has 1 cell, so it is closed off.",
      set: [[20,2],[32,2],[25,2],[27,2]] },
    // 2
    { hint: "Suppose F1 is a shaded cell.\nNow the region at F1 can not reach any number.\nThat is not possible, so F1 must be a white cell.",
      set: [[5,2]] },
    // 3
    { hint: "Suppose E2 is a white cell.\nNow the 3 at F2 can not count the white cells around it, and its region is bigger than 3.\nThat is not possible, so E2 must be a shaded cell.",
      set: [[10,1]] },
    // 4
    { hint: "Suppose F3 is a white cell.\nNow the 3 at F2 can not count the white cells around it, and its region is bigger than 3.\nThat is not possible, so F3 must be a shaded cell.",
      set: [[17,1]] },
    // 5
    { hint: "Suppose A4 is a shaded cell.\nNow the region at A4 can not reach any number.\nThat is not possible, so A4 must be a white cell.",
      set: [[18,2]] },
    // 6
    { hint: "Suppose B4 is a shaded cell.\nNow the region at B4 can not reach any number.\nThat is not possible, so B4 must be a white cell.",
      set: [[19,2]] },
    // 7
    { hint: "The 4 at A3 is not its region's size: its region is already bigger than 4. So it counts 4 white cells around it, and the rest of its 3×3 block is shaded.",
      set: [[6,1],[7,1]] },
    // 8
    { hint: "The 7 at B3 is not its region's size: its region is already bigger than 7. So it counts 7 white cells around it, and the rest of its 3×3 block is white.",
      set: [[8,2],[14,2]] },
    // 9
    { hint: "The 4 at D4 is not its region's size: its region is already bigger than 4. So it counts 4 white cells around it, and the rest of its 3×3 block is shaded.",
      set: [[15,1],[22,1],[28,1]] },
    // 10
    { hint: "Suppose B1 is a white cell.\nNow the 4 at A1 can not count the white cells around it, and its region can not grow to 4 cells.\nThat is not possible, so B1 must be a shaded cell.",
      set: [[1,1]] },
    // 11
    { hint: "The 4 at A1 can not count the white cells around it, so it is its region's size. The region has 4 cells, so it is closed off.",
      set: [[2,2]] },
    // 12
    { hint: "Suppose A5 is a shaded cell.\nNow the region at A5 can not reach any number.\nThat is not possible, so A5 must be a white cell.",
      set: [[24,2]] },
    // 13
    { hint: "Suppose A6 is a shaded cell.\nNow the region at A6 can not reach any number.\nThat is not possible, so A6 must be a white cell.",
      set: [[30,2]] },
    // 14
    { hint: "Suppose D6 is a shaded cell.\nNow the 22 at B6 can not count the white cells around it, and its region can not grow to 22 cells.\nThat is not possible, so D6 must be a white cell.",
      set: [[33,2]] },
    // 15
    { hint: "Suppose E6 is a shaded cell.\nNow the 22 at B6 can not count the white cells around it, and its region can not grow to 22 cells.\nThat is not possible, so E6 must be a white cell.",
      set: [[34,2]] },
    // 16
    { hint: "Suppose D1 is a shaded cell.\nThen D2 is a white cell, since the 4 at E1 is not its region's size: its region can not grow to 4 cells. So it counts 4 white cells around it, and the rest of its 3×3 block is white.\nNow the 22 at B6 can not count the white cells around it, and its region can not grow to 22 cells.\nThat is not possible, so D1 must be a white cell.",
      set: [[3,2]] },
    // 17
    { hint: "The 4 at E1 is not its region's size: its region is already bigger than 4. So it counts 4 white cells around it, and the rest of its 3×3 block is shaded.",
      set: [[9,1]] },
    // 18
    { hint: "Suppose F5 is a white cell.\nNow the 9 at E3 can not count the white cells around it, and its region can not grow to 9 cells.\nThat is not possible, so F5 must be a shaded cell.",
      set: [[29,1]] },
    // 19
    { hint: "Suppose F4 is a white cell.\nNow the region at F4 can not reach any number.\nThat is not possible, so F4 must be a shaded cell.",
      set: [[23,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
