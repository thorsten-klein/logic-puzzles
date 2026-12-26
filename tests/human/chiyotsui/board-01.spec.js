// Chiyotsui, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('chiyotsui', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiY2hpeW90c3VpIiwiZCI6eyJyIjo0LCJjIjo0LCJnIjoiMDMwMzAzMDMwMzAzMDMwMzAyMDIwMzAxMDAwMDAwMDEiLCJuIjoiMiwyLDIsMiJ9fQ',
  steps: [
    // 1
    { hint: "This room needs 2 shaded cells.",
      set: [[11,1],[15,1]] },
    // 2
    { hint: "This room needs 2 shaded cells.",
      set: [[8,1],[9,1]] },
    // 3
    { hint: "Suppose C3 is a shaded cell.\nNow the shaded area at A3 is in more than two rooms. So C3 is a white cell.",
      set: [[10,2]] },
    // 4
    { hint: "Suppose A4 is a white cell.\nThen B4 and C4 are shaded cells, since the room at A4 needs 2 shaded cells.\nNow the shaded area at A3 is in more than two rooms. So A4 is a shaded cell.",
      set: [[12,1]] },
    // 5
    { hint: "Suppose A2 is a shaded cell.\nNow the shaded area at A2 is in more than two rooms. So A2 is a white cell.",
      set: [[4,2]] },
    // 6
    { hint: "Suppose B2 is a shaded cell.\nNow the shaded area at B2 is in more than two rooms. So B2 is a white cell.",
      set: [[5,2]] },
    // 7
    { hint: "Suppose B4 is a white cell.\nNow the shaded area at A3 is closed, but a room border does not mirror it. So B4 is a shaded cell.",
      set: [[13,1]] },
    // 8
    { hint: "This room already has its 2 shaded cells.",
      set: [[14,2]] },
    // 9
    { hint: "Suppose D2 is a white cell.\nNow the shaded area at D3 is closed, but a room border does not mirror it. So D2 is a shaded cell.",
      set: [[7,1]] },
    // 10
    { hint: "Suppose A1 is a shaded cell.\nThen B1, C1, D1 and C2 are white cells, since the room at A1 already has its 2 shaded cells.\nNow the shaded area at A1 is closed, but a room border does not mirror it. So A1 is a white cell.",
      set: [[0,2]] },
    // 11
    { hint: "Suppose B1 is a shaded cell.\nThen C1, D1 and C2 are white cells, since the room at A1 already has its 2 shaded cells.\nNow the shaded area at B1 is closed, but a room border does not mirror it. So B1 is a white cell.",
      set: [[1,2]] },
    // 12
    { hint: "Suppose C1 is a shaded cell.\nThen D1 and C2 are white cells, since the room at A1 already has its 2 shaded cells.\nNow the shaded area at C1 is closed, but a room border does not mirror it. So C1 is a white cell.",
      set: [[2,2]] },
    // 13
    { hint: "Suppose D1 is a white cell.\nThen C2 is a shaded cell, since the room at A1 needs 2 shaded cells.\nNow the shaded area at C2 is closed, but a room border does not mirror it. So D1 is a shaded cell.",
      set: [[3,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
