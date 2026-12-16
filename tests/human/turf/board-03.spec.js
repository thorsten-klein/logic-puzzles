// Turf, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('turf', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoidHVyZiIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjAsMCwwLDAsMCwxLDYsMCwwLDksMCwwLDAsNSwwLDAsMCwwLDQsNywwLDcsMCwwLDI0LDAsNyw1LDQsMCwwLDAsMCwwLDEsMCIsImgiOiIwMDAwMDExMDAyMDAwMTAwMDAyMjAyMDAyMDIxMTAwMDAwMTAifX0',
  steps: [
    // 1
    { hint: "Suppose C4 is a shaded cell.\nNow the 24 at A5 can not count the white cells around it, and its region can not grow to 24 cells.\nThat is not possible, so C4 must be a white cell.",
      set: [[20,2]] },
    // 2
    { hint: "Suppose F6 is a white cell.\n(2 steps before)\nThen C3, D3 and E3 are white cells, since the 7 at D4 is not its region's size: its region is already bigger than 7. So it counts 7 white cells around it, and the rest of its 3×3 block is white.\nThen C1, D1, E1, C2 and E2 are white cells, since the 9 at D2 is not its region's size: its region is already bigger than 9. So it counts 9 white cells around it, and the rest of its 3×3 block is white.\nThen F2 is a white cell, since the 1 at F1 can not count the white cells around it, so it is its region's size. The region has 1 cell, so it is closed off.\nThen B5, B6 and C6 are white cells, since the 7 at C5 is not its region's size: its region is already bigger than 7. So it counts 7 white cells around it, and the rest of its 3×3 block is white.\nThen A3 is a shaded cell, since the 4 at A4 is not its region's size: its region is already bigger than 4. So it counts 4 white cells around it, and the rest of its 3×3 block is shaded.\nNow the region at F6 can not reach any number.\nThat is not possible, so F6 must be a shaded cell.",
      set: [[35,1]] },
    // 3
    { hint: "Suppose E4 is a shaded cell.\nThen F4, F5 and D6 are white cells, since the 4 at E5 is not its region's size: its region is already bigger than 4. So it counts 4 white cells around it, and the rest of its 3×3 block is white.\nNow the 1 at E6 can not count the white cells around it, and its region is bigger than 1.\nThat is not possible, so E4 must be a white cell.",
      set: [[22,2]] },
    // 4
    { hint: "Suppose C3 is a shaded cell.\nThen D3, E3, F4, C6, B5, A3 and A6 are shaded cells, since the 7 at D4 can not count the white cells around it, so it is its region's size. The region has 7 cells, so it is closed off.\nThen A1, B2, C2, E2 and F3 are white cells, since the 6 at A2 can not count the white cells around it, so it is its region's size. The region has 6 cells, so it is closed off.\nNow the 4 at A4 can not count the white cells around it, and its region is bigger than 4.\nThat is not possible, so C3 must be a white cell.",
      set: [[14,2]] },
    // 5
    { hint: "The 7 at D4 is not its region's size: its region is already bigger than 7. So it counts 7 white cells around it, and the rest of its 3×3 block is white.",
      set: [[15,2],[16,2]] },
    // 6
    { hint: "The 9 at D2 is not its region's size: its region is already bigger than 9. So it counts 9 white cells around it, and the rest of its 3×3 block is white.",
      set: [[2,2],[3,2],[4,2],[8,2],[10,2]] },
    // 7
    { hint: "The 1 at F1 can not count the white cells around it, so it is its region's size. The region has 1 cell, so it is closed off.",
      set: [[11,2]] },
    // 8
    { hint: "Suppose A1 is a white cell.\nNow the 6 at A2 can not count the white cells around it, and its region can not grow to 6 cells.\nThat is not possible, so A1 must be a shaded cell.",
      set: [[0,1]] },
    // 9
    { hint: "Suppose B1 is a white cell.\nNow the 6 at A2 can not count the white cells around it, and its region can not grow to 6 cells.\nThat is not possible, so B1 must be a shaded cell.",
      set: [[1,1]] },
    // 10
    { hint: "Suppose B2 is a white cell.\nNow the 6 at A2 can not count the white cells around it, and its region can not grow to 6 cells.\nThat is not possible, so B2 must be a shaded cell.",
      set: [[7,1]] },
    // 11
    { hint: "Suppose A3 is a white cell.\nThen B5 is a shaded cell, since the 4 at A4 is not its region's size: its region is already bigger than 4. So it counts 4 white cells around it, and the rest of its 3×3 block is shaded.\nThen B6, C6 and D6 are white cells, since the 7 at C5 is not its region's size: its region is already bigger than 7. So it counts 7 white cells around it, and the rest of its 3×3 block is white.\nThen F5 is a shaded cell, since the 1 at E6 is not its region's size: its region is already bigger than 1. So it counts 1 white cell around it, and the rest of its 3×3 block is shaded.\nThen F4 is a white cell, since the 5 at D5 can not count the white cells around it, so it is its region's size. The region has 5 cells, so it is closed off.\nNow the 6 at A2 can not count the white cells around it, and its region can not grow to 6 cells.\nThat is not possible, so A3 must be a shaded cell.",
      set: [[12,1]] },
    // 12
    { hint: "The 4 at A4 is not its region's size: its region is already bigger than 4. So it counts 4 white cells around it, and the rest of its 3×3 block is white.",
      set: [[25,2]] },
    // 13
    { hint: "Suppose F4 is a shaded cell.\nNow the 24 at A5 can not count the white cells around it, and its region can not grow to 24 cells.\nThat is not possible, so F4 must be a white cell.",
      set: [[23,2]] },
    // 14
    { hint: "Suppose F3 is a shaded cell.\nNow the region at F3 can not reach any number.\nThat is not possible, so F3 must be a white cell.",
      set: [[17,2]] },
    // 15
    { hint: "Suppose B6 is a shaded cell.\nThen C6 and D6 are white cells, since the 7 at C5 is not its region's size: its region is already bigger than 7. So it counts 7 white cells around it, and the rest of its 3×3 block is white.\nThen F5 is a shaded cell, since the 1 at E6 is not its region's size: its region is already bigger than 1. So it counts 1 white cell around it, and the rest of its 3×3 block is shaded.\nNow the 24 at A5 can not count the white cells around it, and its region can not grow to 24 cells.\nThat is not possible, so B6 must be a white cell.",
      set: [[31,2]] },
    // 16
    { hint: "Suppose A6 is a shaded cell.\nNow the region at A6 can not reach any number.\nThat is not possible, so A6 must be a white cell.",
      set: [[30,2]] },
    // 17
    { hint: "Suppose F5 is a shaded cell.\nThen D6 is a white cell, since the 4 at E5 is not its region's size: its region is already bigger than 4. So it counts 4 white cells around it, and the rest of its 3×3 block is white.\nThen C6 is a shaded cell, since the 7 at C5 is not its region's size: its region is already bigger than 7. So it counts 7 white cells around it, and the rest of its 3×3 block is shaded.\nNow the 24 at A5 can not count the white cells around it, and its region can not grow to 24 cells.\nThat is not possible, so F5 must be a white cell.",
      set: [[29,2]] },
    // 18
    { hint: "The 1 at E6 is not its region's size: its region is already bigger than 1. So it counts 1 white cell around it, and the rest of its 3×3 block is shaded.",
      set: [[33,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
