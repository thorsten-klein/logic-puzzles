// Turf, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('turf', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoidHVyZiIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjAsMCwwLDEsMiwwLDIsMywwLDAsMCwwLDAsNiw0LDUsMCw4LDAsMCw0LDAsMCwwLDAsMCwwLDAsNCwwLDAsMCwwLDIyLDAsMCIsImgiOiIwMDAxMTAxMTAwMDAwMjIxMDIwMDIwMDAwMDAwMTAwMDAxMDAifX0',
  steps: [
    // 1
    { hint: "Suppose C1 is a white cell.\nThen C2, D2 and E2 are shaded cells, since the 1 at D1 is not its region's size: its region is already bigger than 1. So it counts 1 white cell around it, and the rest of its 3×3 block is shaded.\nNow the region at C1 can not reach any number. So C1 is a shaded cell.",
      set: [[2,1]] },
    // 2
    { hint: "Suppose A1 is a white cell.\nNow the region at A1 can not reach any number. So A1 is a shaded cell.",
      set: [[0,1]] },
    // 3
    { hint: "Suppose B1 is a white cell.\nNow the region at B1 can not reach any number. So B1 is a shaded cell.",
      set: [[1,1]] },
    // 4
    { hint: "The 2 at A2 is not its region's size: its region is already bigger than 2. So it counts 2 white cells around it, and the rest of its 3×3 block is white.",
      set: [[12,2]] },
    // 5
    { hint: "The 3 at B2 is not its region's size: its region is already bigger than 3. So it counts 3 white cells around it, and the rest of its 3×3 block is shaded.",
      set: [[8,1]] },
    // 6
    { hint: "Suppose D2 is a white cell.\nThen E2 is a shaded cell, since the 1 at D1 is not its region's size: its region is already bigger than 1. So it counts 1 white cell around it, and the rest of its 3×3 block is shaded.\nNow the region at D2 can not reach any number. So D2 is a shaded cell.",
      set: [[9,1]] },
    // 7
    { hint: "The 1 at D1 is not its region's size: its region is already bigger than 1. So it counts 1 white cell around it, and the rest of its 3×3 block is white.",
      set: [[10,2]] },
    // 8
    { hint: "Suppose F1 is a white cell.\nThen F2 is a shaded cell, since the 2 at E1 is not its region's size: its region is already bigger than 2. So it counts 2 white cells around it, and the rest of its 3×3 block is shaded.\nNow the region at F1 can not reach any number. So F1 is a shaded cell.",
      set: [[5,1]] },
    // 9
    { hint: "The 2 at E1 is not its region's size: its region is already bigger than 2. So it counts 2 white cells around it, and the rest of its 3×3 block is white.",
      set: [[11,2]] },
    // 10
    { hint: "Suppose E3 is a shaded cell.\nThen D4 and E4 are white cells, since the 5 at D3 is not its region's size: its region is already bigger than 5. So it counts 5 white cells around it, and the rest of its 3×3 block is white.\nNow no number in the region at A1 fits its size of 12. So E3 is a white cell.",
      set: [[16,2]] },
    // 11
    { hint: "Suppose D4 is a white cell.\nNow no number in the region at A1 fits its size of 11. So D4 is a shaded cell.",
      set: [[21,1]] },
    // 12
    { hint: "The 5 at D3 is not its region's size: its region is already bigger than 5. So it counts 5 white cells around it, and the rest of its 3×3 block is white.",
      set: [[22,2]] },
    // 13
    { hint: "Suppose F4 is a shaded cell.\nNow the 8 at F3 can not count the white cells around it, and its region can not grow to 8 cells. So F4 is a white cell.",
      set: [[23,2]] },
    // 14
    { hint: "Suppose D5 is a white cell.\nNow no number in the region at A1 fits its size of 12. So D5 is a shaded cell.",
      set: [[27,1]] },
    // 15
    { hint: "Suppose F5 is a shaded cell.\nNow the 8 at F3 can not count the white cells around it, and its region can not grow to 8 cells. So F5 is a white cell.",
      set: [[29,2]] },
    // 16
    { hint: "Suppose F6 is a shaded cell.\nNow the 8 at F3 can not count the white cells around it, and its region can not grow to 8 cells. So F6 is a white cell.",
      set: [[35,2]] },
    // 17
    { hint: "The 8 at F3 can not count the white cells around it, so it is its region's size. The region has 8 cells, so it is closed off.",
      set: [[34,1]] },
    // 18
    { hint: "Suppose B4 is a shaded cell.\nThen C5 and A4 are shaded cells, since the 4 at C3 can not count the white cells around it, so it is its region's size. The region has 4 cells, so it is closed off.\nNow the 6 at B3 can not count the white cells around it, and its region can not grow to 6 cells. So B4 is a white cell.",
      set: [[19,2]] },
    // 19
    { hint: "The 4 at C4 is not its region's size: its region is already bigger than 4. So it counts 4 white cells around it, and the rest of its 3×3 block is shaded.",
      set: [[25,1],[26,1]] },
    // 20
    { hint: "Suppose A4 is a shaded cell.\nNow the 6 at B3 can not count the white cells around it, and its region can not grow to 6 cells. So A4 is a white cell.",
      set: [[18,2]] },
    // 21
    { hint: "Suppose A5 is a white cell.\nNow the 22 at D6 can not count the white cells around it, and its region can not grow to 22 cells. So A5 is a shaded cell.",
      set: [[24,1]] },
    // 22
    { hint: "Suppose A6 is a white cell.\nNow the 22 at D6 can not count the white cells around it, and its region can not grow to 22 cells. So A6 is a shaded cell.",
      set: [[30,1]] },
    // 23
    { hint: "Suppose B6 is a white cell.\nNow the 22 at D6 can not count the white cells around it, and its region can not grow to 22 cells. So B6 is a shaded cell.",
      set: [[31,1]] },
    // 24
    { hint: "Suppose C6 is a white cell.\nNow the 22 at D6 can not count the white cells around it, and its region can not grow to 22 cells. So C6 is a shaded cell.",
      set: [[32,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
