// Turf, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('turf', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoidHVyZiIsImQiOnsiciI6NywiYyI6NywiZyI6IjIsMTEsMCwxLDAsMCwwLDAsMCwwLDIsMCwwLDMsMCwwLDAsMCw0LDAsMTEsNiwwLDAsMCwwLDAsMCwwLDcsNiwwLDIzLDIsMCw0LDAsMCw2LDAsMCwwLDAsMiw0LDAsMywwLDAiLCJoIjoiMTEwMTAwMDAwMDEwMDIwMDAwMjAxMjAwMDAwMDAyMjAyMTAyMDAyMDAwMDExMDIwMCJ9fQ',
  steps: [
    // 1
    { hint: "Suppose A2 is a shaded cell.\nNow the 2 at A1 can not count the white cells around it, and its region is bigger than 2.\nThat is not possible, so A2 must be a white cell.",
      set: [[7,2]] },
    // 2
    { hint: "Suppose B2 is a shaded cell.\nNow the 2 at A1 can not count the white cells around it, and its region is bigger than 2.\nThat is not possible, so B2 must be a white cell.",
      set: [[8,2]] },
    // 3
    { hint: "Suppose A5 is a shaded cell.\nNow the region at A5 can not reach any number.\nThat is not possible, so A5 must be a white cell.",
      set: [[28,2]] },
    // 4
    { hint: "Suppose C1 is a white cell.\nThen E1, C2 and E2 are shaded cells, since the 1 at D1 is not its region's size: its region is already bigger than 1. So it counts 1 white cell around it, and the rest of its 3×3 block is shaded.\nThen C3 and D3 are shaded cells, since the 2 at D2 is not its region's size: its region is already bigger than 2. So it counts 2 white cells around it, and the rest of its 3×3 block is shaded.\nNow the 11 at B1 can not count the white cells around it, and its region can not grow to 11 cells.\nThat is not possible, so C1 must be a shaded cell.",
      set: [[2,1]] },
    // 5
    { hint: "Suppose C3 is a white cell.\nThen E1, C2, E2 and D3 are shaded cells, since the 2 at D2 is not its region's size: its region is already bigger than 2. So it counts 2 white cells around it, and the rest of its 3×3 block is shaded.\nNow the 1 at D1 can not count the white cells around it, and its region is bigger than 1.\nThat is not possible, so C3 must be a shaded cell.",
      set: [[16,1]] },
    // 6
    { hint: "Suppose D3 is a white cell.\nThen E1, C2 and E2 are shaded cells, since the 2 at D2 is not its region's size: its region is already bigger than 2. So it counts 2 white cells around it, and the rest of its 3×3 block is shaded.\nNow the 1 at D1 can not count the white cells around it, and its region is bigger than 1.\nThat is not possible, so D3 must be a shaded cell.",
      set: [[17,1]] },
    // 7
    { hint: "Suppose C6 is a white cell.\nThen A3, B3 and B4 are white cells, since the 6 at A4 is not its region's size: its region is already bigger than 6. So it counts 6 white cells around it, and the rest of its 3×3 block is white.\nThen C4 and B6 are shaded cells, since the 7 at B5 is not its region's size: its region is already bigger than 7. So it counts 7 white cells around it, and the rest of its 3×3 block is shaded.\nThen A7 is a white cell, since the 4 at A6 is not its region's size: its region is already bigger than 4. So it counts 4 white cells around it, and the rest of its 3×3 block is white.\nNow the 2 at B7 can not count the white cells around it, and its region is bigger than 2.\nThat is not possible, so C6 must be a shaded cell.",
      set: [[37,1]] },
    // 8
    { hint: "Suppose D7 is a shaded cell.\nThen B6 and A7 are white cells, since the 4 at C7 can not count the white cells around it, so it is its region's size. The region has 4 cells, so it is closed off.\nThen A3, B3 and B4 are white cells, since the 6 at A4 is not its region's size: its region is already bigger than 6. So it counts 6 white cells around it, and the rest of its 3×3 block is white.\nThen C4 is a shaded cell, since the 7 at B5 is not its region's size: its region is already bigger than 7. So it counts 7 white cells around it, and the rest of its 3×3 block is shaded.\nNow the 4 at A6 can not count the white cells around it, and its region is bigger than 4.\nThat is not possible, so D7 must be a white cell.",
      set: [[45,2]] },
    // 9
    { hint: "Suppose E6 is a white cell.\nNow the 3 at E7 can not count the white cells around it, and its region is bigger than 3.\nThat is not possible, so E6 must be a shaded cell.",
      set: [[39,1]] },
    // 10
    { hint: "Suppose F7 is a white cell.\nNow the 3 at E7 can not count the white cells around it, and its region is bigger than 3.\nThat is not possible, so F7 must be a shaded cell.",
      set: [[47,1]] },
    // 11
    { hint: "Suppose E4 is a shaded cell.\nNow the 23 at E5 can not count the white cells around it, and its region can not grow to 23 cells.\nThat is not possible, so E4 must be a white cell.",
      set: [[25,2]] },
    // 12
    { hint: "Suppose F3 is a white cell.\nNow the 11 at G3 can not count the white cells around it, and its region can not grow to 11 cells.\nThat is not possible, so F3 must be a shaded cell.",
      set: [[19,1]] },
    // 13
    { hint: "Suppose D5 is a shaded cell.\nNow the 6 at D6 can not count the white cells around it, and its region can not grow to 6 cells.\nThat is not possible, so D5 must be a white cell.",
      set: [[31,2]] },
    // 14
    { hint: "The 6 at A4 is not its region's size: its region is already bigger than 6. So it counts 6 white cells around it, and the rest of its 3×3 block is white.",
      set: [[14,2],[15,2],[22,2]] },
    // 15
    { hint: "The 3 at E7 is not its region's size: its region is already bigger than 3. So it counts 3 white cells around it, and the rest of its 3×3 block is shaded.",
      set: [[40,1]] },
    // 16
    { hint: "The 2 at F5 is not its region's size: its region is already bigger than 2. So it counts 2 white cells around it, and the rest of its 3×3 block is shaded.",
      set: [[26,1],[27,1],[34,1],[41,1]] },
    // 17
    { hint: "Suppose G7 is a white cell.\nNow the region at G7 can not reach any number.\nThat is not possible, so G7 must be a shaded cell.",
      set: [[48,1]] },
    // 18
    { hint: "The 11 at G3 can not count the white cells around it, so it is its region's size. The region has 11 cells, so it is closed off.",
      set: [[12,2]] },
    // 19
    { hint: "Suppose E2 is a shaded cell.\nThen D4 is a white cell, since the 4 at E3 is not its region's size: its region is already bigger than 4. So it counts 4 white cells around it, and the rest of its 3×3 block is white.\nThen C4 and B6 are shaded cells, since the 6 at C5 is not its region's size: its region is already bigger than 6. So it counts 6 white cells around it, and the rest of its 3×3 block is shaded.\nThen A7 is a white cell, since the 4 at A6 is not its region's size: its region is already bigger than 4. So it counts 4 white cells around it, and the rest of its 3×3 block is white.\nNow the 7 at B5 can not count the white cells around it, and its region is bigger than 7.\nThat is not possible, so E2 must be a white cell.",
      set: [[11,2]] },
    // 20
    { hint: "The 1 at D1 is not its region's size: its region is already bigger than 1. So it counts 1 white cell around it, and the rest of its 3×3 block is shaded.",
      set: [[4,1],[9,1]] },
    // 21
    { hint: "The 4 at E3 is not its region's size: its region is already bigger than 4. So it counts 4 white cells around it, and the rest of its 3×3 block is shaded.",
      set: [[24,1]] },
    // 22
    { hint: "Suppose F1 is a white cell.\nThen G1 is a shaded cell, since the 3 at G2 is not its region's size: its region is already bigger than 3. So it counts 3 white cells around it, and the rest of its 3×3 block is shaded.\nNow the region at G1 can not reach any number.\nThat is not possible, so F1 must be a shaded cell.",
      set: [[5,1]] },
    // 23
    { hint: "The 11 at B1 can not count the white cells around it, so it is its region's size. The region has 11 cells, so it is closed off.",
      set: [[23,2],[6,2]] },
    // 24
    { hint: "The 7 at B5 is not its region's size: its region is already bigger than 7. So it counts 7 white cells around it, and the rest of its 3×3 block is shaded.",
      set: [[36,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
