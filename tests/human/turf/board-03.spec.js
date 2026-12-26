// Turf, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('turf', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoidHVyZiIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjMsMCwwLDAsMCwyLDAsMjAsMCwwLDAsMTIsMCwwLDAsMCwwLDAsMCwyLDMsMCwwLDAsMCwxLDQsMCwwLDAsMCwwLDMsMCwwLDAiLCJoIjoiMjAwMDAyMDEwMDAyMDAwMDAwMDExMDAwMDIxMDAwMDAxMDAwIn19',
  steps: [
    // 1
    { hint: "Suppose E1 is a white cell.\nNow the 2 at F1 can not count the white cells around it, and its region is bigger than 2. So E1 is a shaded cell.",
      set: [[4,1]] },
    // 2
    { hint: "Suppose E2 is a white cell.\nNow the 2 at F1 can not count the white cells around it, and its region is bigger than 2. So E2 is a shaded cell.",
      set: [[10,1]] },
    // 3
    { hint: "Suppose F3 is a shaded cell.\nNow the 12 at F2 can not count the white cells around it, and its region can not grow to 12 cells. So F3 is a white cell.",
      set: [[17,2]] },
    // 4
    { hint: "Suppose A5 is a white cell.\nNow the 1 at B5 can not count the white cells around it, and its region is bigger than 1. So A5 is a shaded cell.",
      set: [[24,1]] },
    // 5
    { hint: "Suppose B6 is a white cell.\nNow the 1 at B5 can not count the white cells around it, and its region is bigger than 1. So B6 is a shaded cell.",
      set: [[31,1]] },
    // 6
    { hint: "The 4 at C5 is not its region's size: its region is already bigger than 4. So it counts 4 white cells around it, and the rest of its 3×3 block is white.",
      set: [[21,2],[27,2],[33,2]] },
    // 7
    { hint: "The 3 at C4 is not its region's size: its region is already bigger than 3. So it counts 3 white cells around it, and the rest of its 3×3 block is shaded.",
      set: [[13,1],[14,1],[15,1]] },
    // 8
    { hint: "Suppose A6 is a white cell.\nNow the region at A6 can not reach any number. So A6 is a shaded cell.",
      set: [[30,1]] },
    // 9
    { hint: "Suppose A3 is a shaded cell.\nThen A4 is a white cell, since the 2 at B4 is not its region's size: its region is already bigger than 2. So it counts 2 white cells around it, and the rest of its 3×3 block is white.\nNow the region at A4 can not reach any number. So A3 is a white cell.",
      set: [[12,2]] },
    // 10
    { hint: "The 2 at B4 is not its region's size: its region is already bigger than 2. So it counts 2 white cells around it, and the rest of its 3×3 block is shaded.",
      set: [[18,1]] },
    // 11
    { hint: "Suppose A2 is a shaded cell.\nNow the region at A3 can not reach any number. So A2 is a white cell.",
      set: [[6,2]] },
    // 12
    { hint: "Suppose E3 is a white cell.\nNow the 20 at B2 can not count the white cells around it, and its region can not grow to 20 cells. So E3 is a shaded cell.",
      set: [[16,1]] },
    // 13
    { hint: "Suppose E4 is a shaded cell.\nNow the 12 at F2 can not count the white cells around it, and its region can not grow to 12 cells. So E4 is a white cell.",
      set: [[22,2]] },
    // 14
    { hint: "Suppose B1 is a white cell.\nNow the 20 at B2 can not count the white cells around it, and its region can not grow to 20 cells. So B1 is a shaded cell.",
      set: [[1,1]] },
    // 15
    { hint: "Suppose C1 is a white cell.\nNow the 20 at B2 can not count the white cells around it, and its region can not grow to 20 cells. So C1 is a shaded cell.",
      set: [[2,1]] },
    // 16
    { hint: "Suppose D1 is a white cell.\nNow the 20 at B2 can not count the white cells around it, and its region can not grow to 20 cells. So D1 is a shaded cell.",
      set: [[3,1]] },
    // 17
    { hint: "Suppose C2 is a white cell.\nNow the 20 at B2 can not count the white cells around it, and its region can not grow to 20 cells. So C2 is a shaded cell.",
      set: [[8,1]] },
    // 18
    { hint: "Suppose D2 is a white cell.\nNow the 20 at B2 can not count the white cells around it, and its region can not grow to 20 cells. So D2 is a shaded cell.",
      set: [[9,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
