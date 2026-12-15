// Peintoeria, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('peintoeria', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoicGVpbnRvZXJpYSIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjAxMDMwMzA2MDYwMTA3MDcwNzA2MDIwMjA3MDQwNDAwMDUwNTA0MDUwMDAwMDUwNTA1IiwibiI6Ii4xLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4ifX0',
  steps: [
    // 1
    { hint: "Suppose A1 is a shaded cell.\nThen B2 and C1 are white cells, since this 1 already has its shaded neighbours.\nThen A2 is a shaded cell, since all cells of a room have the same colour.\nThen B1 is a white cell, since all cells of a room have the same colour.\nThen C2 is a shaded cell, since no 2×2 block may be all white.\nNow a rule is broken.\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 2
    { hint: "All cells of a room have the same colour.",
      set: [[5,2]] },
    // 3
    { hint: "Suppose B1 is a shaded cell.\nThen C1 is a shaded cell, since all cells of a room have the same colour.\nThen B2 is a white cell, since this 1 already has its shaded neighbours.\nThen C2, D2 and C3 are white cells, since all cells of a room have the same colour.\nThen B3 and D3 are shaded cells, since no 2×2 block may be all white.\nThen A3, E3 and D4 are shaded cells, since all cells of a room have the same colour.\nThen E4 is a white cell, since no 2×2 block may be all shaded.\nThen B4, C4, C5, D5 and E5 are white cells, since all cells of a room have the same colour.\nThen B5 is a shaded cell, since no 2×2 block may be all white.\nThen A4 and A5 are shaded cells, since all cells of a room have the same colour.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 4
    { hint: "No 2×2 block may be all white.",
      set: [[6,1]] },
    // 5
    { hint: "This 1 already has its shaded neighbours.",
      set: [[2,2]] },
    // 6
    { hint: "All cells of a room have the same colour.",
      set: [[7,1],[8,1],[12,1]] },
    // 7
    { hint: "No 2×2 block may be all shaded.",
      set: [[11,2]] },
    // 8
    { hint: "No 2×2 block may be all shaded.",
      set: [[13,2]] },
    // 9
    { hint: "All cells of a room have the same colour.",
      set: [[10,2]] },
    // 10
    { hint: "All cells of a room have the same colour.",
      set: [[14,2],[18,2]] },
    // 11
    { hint: "No 2×2 block may be all white.",
      set: [[19,1]] },
    // 12
    { hint: "All cells of a room have the same colour.",
      set: [[16,1],[17,1],[22,1],[23,1],[24,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
