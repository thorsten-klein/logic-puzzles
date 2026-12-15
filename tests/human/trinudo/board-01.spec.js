// Trinudo, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('trinudo', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoidHJpbnVkbyIsImQiOnsiciI6NCwiYyI6NCwiZyI6IjAwMDIwMDAwMTAxMDAzMzAifX0',
  steps: [
    // 1
    { hint: "A4 can only hold 3. With 1 it would join a region of the same size next to it and make it too big. For 2 there is not enough room around it.",
      set: [[12,3]] },
    // 2
    { hint: "B3 can only hold 2. With 1 and 3 it would join a region of the same size next to it and make it too big.",
      set: [[9,2]] },
    // 3
    { hint: "The region of 2 at B3 needs more cells, and B2 is its only way out.",
      set: [[5,2]] },
    // 4
    { hint: "A2 can only hold 3. With 1 and 2 it would join a region of the same size next to it and make it too big.",
      set: [[4,3]] },
    // 5
    { hint: "The region of 3 at A2 needs more cells, and A1 is its only way out.",
      set: [[0,3]] },
    // 6
    { hint: "The region of 3 at A1 needs more cells, and B1 is its only way out.",
      set: [[1,3]] },
    // 7
    { hint: "C2 can only hold 3. With 1 and 2 it would join a region of the same size next to it and make it too big.",
      set: [[6,3]] },
    // 8
    { hint: "Suppose C1 is 1. Then:\nD2 is 2: The region of 2 at D1 needs more cells, and D2 is its only way out.\nNow the region of 3 at C2 can not grow to 3 cells.\nSuppose C1 is 3. Then:\nNow the region of 3 at A1 has too many cells.\nSo C1 is 2.",
      set: [[2,2]] },
    // 9
    { hint: "The region of 3 at C2 needs more cells, and D2 is its only way out.",
      set: [[7,3]] },
    // 10
    { hint: "The region of 3 at C2 needs more cells, and D3 is its only way out.",
      set: [[11,3]] },
    // 11
    { hint: "D4 can only hold 1. With 3 it would join a region of the same size next to it and make it too big. For 2 there is not enough room around it.",
      set: [[15,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
