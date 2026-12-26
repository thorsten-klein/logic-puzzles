// Trinudo, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('trinudo', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoidHJpbnVkbyIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjAwMDAxMDAwMDAwMTAwMjAwMDAxMTMxMjAifX0',
  steps: [
    // 1
    { hint: "The region of 3 at B5 needs more cells, and B4 is its only way out.",
      set: [[16,3]] },
    // 2
    { hint: "E5 can only hold 2. With 1 it would join a region of the same size next to it and make it too big. For 3 there is not enough room around it.",
      set: [[24,2]] },
    // 3
    { hint: "D4 can only hold 3. With 1 and 2 it would join a region of the same size next to it and make it too big.",
      set: [[18,3]] },
    // 4
    { hint: "C4 can only hold 2. With 1 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[17,2]] },
    // 5
    { hint: "The region of 3 at B4 needs more cells, and A4 is its only way out.",
      set: [[15,3]] },
    // 6
    { hint: "The region of 2 at C4 needs more cells, and C3 is its only way out.",
      set: [[12,2]] },
    // 7
    { hint: "The region of 3 at D4 needs more cells, and D3 is its only way out.",
      set: [[13,3]] },
    // 8
    { hint: "The region of 3 at D3 needs more cells, and D2 is its only way out.",
      set: [[8,3]] },
    // 9
    { hint: "The region of 2 at E3 needs more cells, and E2 is its only way out.",
      set: [[9,2]] },
    // 10
    { hint: "D1 can only hold 2. With 1 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[3,2]] },
    // 11
    { hint: "The region of 2 at D1 needs more cells, and C1 is its only way out.",
      set: [[2,2]] },
    // 12
    { hint: "C2 can only hold 1. With 2 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[7,1]] },
    // 13
    { hint: "A3 can only hold 2. With 1 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[10,2]] },
    // 14
    { hint: "The region of 2 at A3 needs more cells, and A2 is its only way out.",
      set: [[5,2]] },
    // 15
    { hint: "B2 can only hold 3. With 1 and 2 it would join a region of the same size next to it and make it too big.",
      set: [[6,3]] },
    // 16
    { hint: "The region of 3 at B2 needs more cells, and B1 is its only way out.",
      set: [[1,3]] },
    // 17
    { hint: "The region of 3 at B1 needs more cells, and A1 is its only way out.",
      set: [[0,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
