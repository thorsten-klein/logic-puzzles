// Chocona, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('chocona', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiY2hvY29uYSIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjAwMDEwMTAxMDEwMDAxMDEwMjA0MDAwMTAyMDIwNDA0MDMwMzAyMDQwNDA0MDQwNDA0IiwibiI6IjAsNCw0LDIsMCJ9fQ',
  steps: [
    // 1
    { hint: "This room already has its 0 shaded cells.",
      set: [[0,2],[5,2],[10,2]] },
    // 2
    { hint: "This room needs 4 shaded cells.",
      set: [[8,1],[12,1],[13,1],[18,1]] },
    // 3
    { hint: "This room needs 2 shaded cells.",
      set: [[16,1],[17,1]] },
    // 4
    { hint: "This room already has its 0 shaded cells.",
      set: [[9,2],[14,2],[15,2],[19,2],[20,2],[21,2],[22,2],[23,2],[24,2]] },
    // 5
    { hint: "Suppose B2 is a white cell.\nNow the shaded area at D2 can not become a rectangle. So B2 is a shaded cell.",
      set: [[6,1]] },
    // 6
    { hint: "Suppose C2 is a white cell.\nNow the shaded area at D2 can not become a rectangle. So C2 is a shaded cell.",
      set: [[7,1]] },
    // 7
    { hint: "Suppose B3 is a white cell.\nNow the shaded area at B2 can not become a rectangle. So B3 is a shaded cell.",
      set: [[11,1]] },
    // 8
    { hint: "Suppose B1 is a shaded cell.\nThen C1, D1 and E1 are white cells, since the room at B1 already has its 4 shaded cells.\nNow the shaded area at B1 can not become a rectangle. So B1 is a white cell.",
      set: [[1,2]] },
    // 9
    { hint: "Suppose C1 is a shaded cell.\nNow the shaded area at C1 can not become a rectangle. So C1 is a white cell.",
      set: [[2,2]] },
    // 10
    { hint: "Suppose D1 is a shaded cell.\nNow the shaded area at D1 can not become a rectangle. So D1 is a white cell.",
      set: [[3,2]] },
    // 11
    { hint: "This room needs 4 shaded cells.",
      set: [[4,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
