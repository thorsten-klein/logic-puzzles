// Trinudo, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('trinudo', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoidHJpbnVkbyIsImQiOnsiciI6NywiYyI6NywiZyI6IjAwMDAwMDEwMDAyMjMzMDMzMDAyMDIwMTMwMDMyMDAwMDEwMDMwMTAwMDIwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "D3 can only hold 1. With 2 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[17,1]] },
    // 2
    { hint: "E3 can only hold 3. With 1 and 2 it would join a region of the same size next to it and make it too big.",
      set: [[18,3]] },
    // 3
    { hint: "The region of 3 at E3 needs more cells, and E4 is its only way out.",
      set: [[25,3]] },
    // 4
    { hint: "B4 can only hold 3. With 1 and 2 it would join a region of the same size next to it and make it too big.",
      set: [[22,3]] },
    // 5
    { hint: "C2 can only hold 1. With 2 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[9,1]] },
    // 6
    { hint: "B2 can only hold 2. With 1 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[8,2]] },
    // 7
    { hint: "A3 can only hold 1. With 2 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[14,1]] },
    // 8
    { hint: "F4 can only hold 2. With 1 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[26,2]] },
    // 9
    { hint: "G3 can only hold 1. With 2 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[20,1]] },
    // 10
    { hint: "The region of 3 at F2 needs more cells, and F1 is its only way out.",
      set: [[5,3]] },
    // 11
    { hint: "The region of 3 at G4 needs more cells, and G5 is its only way out.",
      set: [[34,3]] },
    // 12
    { hint: "The region of 3 at G4 needs more cells, and G6 is its only way out.",
      set: [[41,3]] },
    // 13
    { hint: "E1 can only hold 1. With 2 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[4,1]] },
    // 14
    { hint: "D1 can only hold 3. With 1 and 2 it would join a region of the same size next to it and make it too big.",
      set: [[3,3]] },
    // 15
    { hint: "The region of 3 at D1 needs more cells, and C1 is its only way out.",
      set: [[2,3]] },
    // 16
    { hint: "The region of 3 at C1 needs more cells, and B1 is its only way out.",
      set: [[1,3]] },
    // 17
    { hint: "The region of 2 at B2 needs more cells, and A2 is its only way out.",
      set: [[7,2]] },
    // 18
    { hint: "A1 can only hold 1. With 2 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[0,1]] },
    // 19
    { hint: "B5 can only hold 1. With 2 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[29,1]] },
    // 20
    { hint: "D5 can only hold 2. With 1 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[31,2]] },
    // 21
    { hint: "E5 can only hold 2. With 1 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[32,2]] },
    // 22
    { hint: "C5 can only hold 3. With 1 and 2 it would join a region of the same size next to it and make it too big.",
      set: [[30,3]] },
    // 23
    { hint: "The region of 3 at C5 needs more cells, and C6 is its only way out.",
      set: [[37,3]] },
    // 24
    { hint: "A6 can only hold 1. With 2 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[35,1]] },
    // 25
    { hint: "The region of 2 at A7 needs more cells, and B7 is its only way out.",
      set: [[43,2]] },
    // 26
    { hint: "E6 can only hold 3. With 1 and 2 it would join a region of the same size next to it and make it too big.",
      set: [[39,3]] },
    // 27
    { hint: "F6 can only hold 2. With 1 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[40,2]] },
    // 28
    { hint: "The region of 3 at E6 needs more cells, and E7 is its only way out.",
      set: [[46,3]] },
    // 29
    { hint: "The region of 2 at F6 needs more cells, and F7 is its only way out.",
      set: [[47,2]] },
    // 30
    { hint: "The region of 3 at E6 needs more cells, and D7 is its only way out.",
      set: [[45,3]] },
    // 31
    { hint: "C7 can only hold 1. With 2 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[44,1]] },
    // 32
    { hint: "G7 can only hold 1. With 2 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[48,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
