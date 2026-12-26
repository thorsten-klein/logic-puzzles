// Trinudo, board 04 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('trinudo', 4, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoidHJpbnVkbyIsImQiOnsiciI6OCwiYyI6OCwiZyI6IjIwMDEwMDAwMDAxMzEwMjMwMDMwMDAzMDAwMTAwMzIwMDAwMDMzMDAwMjAwMDAxMDEwMDAwMDAwMDMzMDAxMDAifX0',
  steps: [
    // 1
    { hint: "The region of 3 at D2 needs more cells, and D3 is its only way out.",
      set: [[19,3]] },
    // 2
    { hint: "E3 can only hold 2. With 1 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[20,2]] },
    // 3
    { hint: "D4 can only hold 2. With 1 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[27,2]] },
    // 4
    { hint: "E4 can only hold 1. With 2 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[28,1]] },
    // 5
    { hint: "The region of 2 at E3 needs more cells, and F3 is its only way out.",
      set: [[21,2]] },
    // 6
    { hint: "The region of 3 at G3 needs more cells, and H3 is its only way out.",
      set: [[23,3]] },
    // 7
    { hint: "The region of 2 at D4 needs more cells, and D5 is its only way out.",
      set: [[35,2]] },
    // 8
    { hint: "F2 can only hold 3. With 1 and 2 it would join a region of the same size next to it and make it too big.",
      set: [[13,3]] },
    // 9
    { hint: "The region of 3 at F2 needs more cells, and F1 is its only way out.",
      set: [[5,3]] },
    // 10
    { hint: "The region of 2 at G2 needs more cells, and G1 is its only way out.",
      set: [[6,2]] },
    // 11
    { hint: "The region of 3 at F1 needs more cells, and E1 is its only way out.",
      set: [[4,3]] },
    // 12
    { hint: "H1 can only hold 1. With 2 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[7,1]] },
    // 13
    { hint: "C5 can only hold 3. With 1 and 2 it would join a region of the same size next to it and make it too big.",
      set: [[34,3]] },
    // 14
    { hint: "G5 can only hold 2. With 1 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[38,2]] },
    // 15
    { hint: "H4 can only hold 1. With 2 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[31,1]] },
    // 16
    { hint: "H5 can only hold 3. With 1 and 2 it would join a region of the same size next to it and make it too big.",
      set: [[39,3]] },
    // 17
    { hint: "The region of 3 at H5 needs more cells, and H6 is its only way out.",
      set: [[47,3]] },
    // 18
    { hint: "The region of 3 at H5 needs more cells, and H7 is its only way out.",
      set: [[55,3]] },
    // 19
    { hint: "F6 can only hold 2. With 1 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[45,2]] },
    // 20
    { hint: "G7 can only hold 2. With 1 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[54,2]] },
    // 21
    { hint: "F7 can only hold 3. With 1 and 2 it would join a region of the same size next to it and make it too big.",
      set: [[53,3]] },
    // 22
    { hint: "The region of 2 at F6 needs more cells, and E6 is its only way out.",
      set: [[44,2]] },
    // 23
    { hint: "The region of 3 at F7 needs more cells, and E7 is its only way out.",
      set: [[52,3]] },
    // 24
    { hint: "The region of 2 at G7 needs more cells, and G8 is its only way out.",
      set: [[62,2]] },
    // 25
    { hint: "A8 can only hold 3. With 1 it would join a region of the same size next to it and make it too big. For 2 there is not enough room around it.",
      set: [[56,3]] },
    // 26
    { hint: "B7 can only hold 2. With 1 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[49,2]] },
    // 27
    { hint: "A6 can only hold 3. With 1 and 2 it would join a region of the same size next to it and make it too big.",
      set: [[40,3]] },
    // 28
    { hint: "The region of 3 at A6 needs more cells, and A5 is its only way out.",
      set: [[32,3]] },
    // 29
    { hint: "B5 can only hold 1. With 2 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[33,1]] },
    // 30
    { hint: "The region of 3 at A5 needs more cells, and A4 is its only way out.",
      set: [[24,3]] },
    // 31
    { hint: "The region of 3 at C5 needs more cells, and C6 is its only way out.",
      set: [[42,3]] },
    // 32
    { hint: "B4 can only hold 2. With 1 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[25,2]] },
    // 33
    { hint: "The region of 2 at B4 needs more cells, and B3 is its only way out.",
      set: [[17,2]] },
    // 34
    { hint: "B2 can only hold 3. With 1 and 2 it would join a region of the same size next to it and make it too big.",
      set: [[9,3]] },
    // 35
    { hint: "A3 can only hold 1. With 2 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[16,1]] },
    // 36
    { hint: "The region of 3 at B2 needs 3 cells. Without B1 it can not reach that many, so B1 belongs to it.",
      set: [[1,3]] },
    // 37
    { hint: "The region of 2 at A1 needs more cells, and A2 is its only way out.",
      set: [[8,2]] },
    // 38
    { hint: "The region of 3 at B1 needs more cells, and C1 is its only way out.",
      set: [[2,3]] },
    // 39
    { hint: "C7 can only hold 1. With 2 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[50,1]] },
    // 40
    { hint: "The region of 3 at C5 needs more cells, and D6 is its only way out.",
      set: [[43,3]] },
    // 41
    { hint: "D7 can only hold 2. With 1 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[51,2]] },
    // 42
    { hint: "The region of 2 at D7 needs more cells, and D8 is its only way out.",
      set: [[59,2]] },
    // 43
    { hint: "The region of 3 at E7 needs more cells, and E8 is its only way out.",
      set: [[60,3]] },
    // 44
    { hint: "H8 can only hold 1. With 2 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[63,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
