// Peintoeria, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('peintoeria', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoicGVpbnRvZXJpYSIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjA1MDAwNTAyMDIwNTA1MDUwMzA0MDYwMTA3MDMwNDA2MDEwMTAxMDQwNjA2MDYwMTA0IiwibiI6Ii4uLi4uLi4uLi4uLi4uLi4uLjEuLi4uLi4ifX0',
  steps: [
    // 1
    { hint: "Suppose B3 is a shaded cell.\nThen B4, C4, D4 and D5 are shaded cells, since all cells of a room have the same colour.\nNow a rule is broken at D4: This 1 already has its shaded neighbours. So B3 is a white cell.",
      set: [[11,2]] },
    // 2
    { hint: "All cells of a room have the same colour.",
      set: [[16,2],[17,2],[18,2],[23,2]] },
    // 3
    { hint: "No 2×2 block may be all white.",
      set: [[12,1]] },
    // 4
    { hint: "No 2×2 block may be all white.",
      set: [[22,1]] },
    // 5
    { hint: "All cells of a room have the same colour.",
      set: [[10,1],[15,1],[20,1],[21,1]] },
    // 6
    { hint: "Suppose A2 is a white cell.\nNow A3 and C3 can no longer connect. So A2 is a shaded cell.",
      set: [[5,1]] },
    // 7
    { hint: "All cells of a room have the same colour.",
      set: [[0,1],[2,1],[6,1],[7,1]] },
    // 8
    { hint: "No 2×2 block may be all shaded.",
      set: [[1,2]] },
    // 9
    { hint: "Suppose D2 is a shaded cell.\nThen D3 is a white cell, since no 2×2 block may be all shaded.\nNow the room at D2 has two colours. So D2 is a white cell.",
      set: [[8,2]] },
    // 10
    { hint: "All cells of a room have the same colour.",
      set: [[13,2]] },
    // 11
    { hint: "This 1 needs more shaded neighbours.",
      set: [[19,1]] },
    // 12
    { hint: "All cells of a room have the same colour.",
      set: [[9,1],[14,1],[24,1]] },
    // 13
    { hint: "Suppose D1 is a white cell.\nNow A1 and E2 can no longer connect. So D1 is a shaded cell.",
      set: [[3,1]] },
    // 14
    { hint: "All cells of a room have the same colour.",
      set: [[4,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
