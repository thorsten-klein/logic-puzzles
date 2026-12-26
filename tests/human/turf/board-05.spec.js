// Turf, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('turf', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoidHVyZiIsImQiOnsiciI6NywiYyI6NywiZyI6IjAsMCwwLDAsMCwwLDAsMSwwLDAsMCwwLDAsMCw1LDAsMCwwLDYsMCwxLDAsMCwwLDgsMCwwLDEsMiwwLDAsMCwwLDAsMCwwLDAsMjYsOCwwLDE0LDAsNywwLDQsMCw0LDAsMCIsImgiOiIwMDAwMDAwMTAwMDAwMDIwMDAyMDIwMDAyMDAxMTAwMDAwMDAwMjIwMTAxMDIwMjAwIn19',
  steps: [
    // 1
    { hint: "Suppose G2 is a white cell.\nNow the 1 at G3 can not count the white cells around it, and its region is bigger than 1. So G2 is a shaded cell.",
      set: [[13,1]] },
    // 2
    { hint: "Suppose F3 is a white cell.\nNow the 1 at G3 can not count the white cells around it, and its region is bigger than 1. So F3 is a shaded cell.",
      set: [[19,1]] },
    // 3
    { hint: "Suppose D7 is a shaded cell.\nNow the region at D7 can not reach any number. So D7 is a white cell.",
      set: [[45,2]] },
    // 4
    { hint: "The 4 at C7 is not its region's size: its region is already bigger than 4. So it counts 4 white cells around it, and the rest of its 3×3 block is shaded.",
      set: [[36,1],[43,1]] },
    // 5
    { hint: "Suppose A6 is a white cell.\nNow the region at A6 can not reach any number. So A6 is a shaded cell.",
      set: [[35,1]] },
    // 6
    { hint: "Suppose A4 is a shaded cell.\nThen B4 and B5 are white cells, since the 2 at A5 is not its region's size: its region is already bigger than 2. So it counts 2 white cells around it, and the rest of its 3×3 block is white.\nNow the 7 at A7 can not count the white cells around it, and its region can not grow to 7 cells. So A4 is a white cell.",
      set: [[21,2]] },
    // 7
    { hint: "Suppose B5 is a white cell.\nNow the 7 at A7 can not count the white cells around it, and its region can not grow to 7 cells. So B5 is a shaded cell.",
      set: [[29,1]] },
    // 8
    { hint: "The 2 at A5 is not its region's size: its region is already bigger than 2. So it counts 2 white cells around it, and the rest of its 3×3 block is white.",
      set: [[22,2]] },
    // 9
    { hint: "Suppose C5 is a white cell.\nNow the 7 at A7 can not count the white cells around it, and its region can not grow to 7 cells. So C5 is a shaded cell.",
      set: [[30,1]] },
    // 10
    { hint: "The 7 at A7 can not count the white cells around it, so it is its region's size. The region has 7 cells, so it is closed off.",
      set: [[23,2],[31,2]] },
    // 11
    { hint: "The 5 at A3 is not its region's size: its region is already bigger than 5. So it counts 5 white cells around it, and the rest of its 3×3 block is white.",
      set: [[8,2],[15,2]] },
    // 12
    { hint: "The 1 at A2 can not count the white cells around it, so it is its region's size. The region has 1 cell, so it is closed off.",
      set: [[0,2]] },
    // 13
    { hint: "The 8 at D4 is not its region's size: its region is already bigger than 8. So it counts 8 white cells around it, and the rest of its 3×3 block is white.",
      set: [[16,2],[17,2],[25,2],[32,2]] },
    // 14
    { hint: "The 8 at D6 is not its region's size: its region is already bigger than 8. So it counts 8 white cells around it, and the rest of its 3×3 block is white.",
      set: [[39,2]] },
    // 15
    { hint: "The 4 at E7 is not its region's size: its region is already bigger than 4. So it counts 4 white cells around it, and the rest of its 3×3 block is shaded.",
      set: [[47,1]] },
    // 16
    { hint: "Suppose B1 is a shaded cell.\nNow the region at A1 can not reach any number. So B1 is a white cell.",
      set: [[1,2]] },
    // 17
    { hint: "Suppose F2 is a white cell.\nNow the region at G2 can not reach any number. So F2 is a shaded cell.",
      set: [[12,1]] },
    // 18
    { hint: "Suppose F4 is a white cell.\nNow the region at F2 can not reach any number. So F4 is a shaded cell.",
      set: [[26,1]] },
    // 19
    { hint: "The 6 at E3 is not its region's size: its region is already bigger than 6. So it counts 6 white cells around it, and the rest of its 3×3 block is white.",
      set: [[10,2],[11,2]] },
    // 20
    { hint: "The 1 at G4 is not its region's size: its region is already bigger than 1. So it counts 1 white cell around it, and the rest of its 3×3 block is shaded.",
      set: [[33,1],[34,1]] },
    // 21
    { hint: "Suppose E1 is a white cell.\nNow the 14 at F6 can not count the white cells around it, and its region can not grow to 14 cells. So E1 is a shaded cell.",
      set: [[4,1]] },
    // 22
    { hint: "Suppose C1 is a shaded cell.\nNow the 26 at C6 can not count the white cells around it, and its region can not grow to 26 cells. So C1 is a white cell.",
      set: [[2,2]] },
    // 23
    { hint: "Suppose D1 is a shaded cell.\nNow the 26 at C6 can not count the white cells around it, and its region can not grow to 26 cells. So D1 is a white cell.",
      set: [[3,2]] },
    // 24
    { hint: "Suppose F1 is a white cell.\nNow the region at E1 can not reach any number. So F1 is a shaded cell.",
      set: [[5,1]] },
    // 25
    { hint: "Suppose G1 is a white cell.\nNow the 14 at F6 can not count the white cells around it, and its region can not grow to 14 cells. So G1 is a shaded cell.",
      set: [[6,1]] },
    // 26
    { hint: "Suppose C2 is a shaded cell.\nNow the 26 at C6 can not count the white cells around it, and its region can not grow to 26 cells. So C2 is a white cell.",
      set: [[9,2]] },
    // 27
    { hint: "Suppose G6 is a white cell.\nNow the 14 at F6 can not count the white cells around it, and its region can not grow to 14 cells. So G6 is a shaded cell.",
      set: [[41,1]] },
    // 28
    { hint: "Suppose G7 is a white cell.\nNow the 14 at F6 can not count the white cells around it, and its region can not grow to 14 cells. So G7 is a shaded cell.",
      set: [[48,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
