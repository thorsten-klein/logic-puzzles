// Trinudo, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('trinudo', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoidHJpbnVkbyIsImQiOnsiciI6NCwiYyI6NCwiZyI6IjMwMDAwMDEwMDIzMzAwMDMifX0',
  steps: [
    // 1
    { hint: "D2 can only hold 2. With 1 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[7,2]] },
    // 2
    { hint: "The region of 2 at D2 needs more cells, and D1 is its only way out.",
      set: [[3,2]] },
    // 3
    { hint: "C1 can only hold 3. With 1 and 2 it would join a region of the same size next to it and make it too big.",
      set: [[2,3]] },
    // 4
    { hint: "The region of 3 at C1 needs more cells, and B1 is its only way out.",
      set: [[1,3]] },
    // 5
    { hint: "B2 can only hold 2. With 1 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[5,2]] },
    // 6
    { hint: "A2 can only hold 1. With 2 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[4,1]] },
    // 7
    { hint: "A3 can only hold 3. With 1 and 2 it would join a region of the same size next to it and make it too big.",
      set: [[8,3]] },
    // 8
    { hint: "The region of 3 at A3 needs more cells, and A4 is its only way out.",
      set: [[12,3]] },
    // 9
    { hint: "The region of 3 at A3 needs more cells, and B4 is its only way out.",
      set: [[13,3]] },
    // 10
    { hint: "C4 can only hold 1. With 3 it would join a region of the same size next to it and make it too big. For 2 there is not enough room around it.",
      set: [[14,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
