// Peintoeria, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('peintoeria', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoicGVpbnRvZXJpYSIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjBiMGIwMzAzMGEwNjAyMGIwNzBhMGEwNjAyMDgwODA4MGEwNjA5MDkwOTA5MDkwNjAxMDAwOTA1MDkwNDAwMDAwMDA1MDkwNCIsIm4iOiIuLi4uLi4uLjEuLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4ifX0',
  steps: [
    // 1
    { hint: "Suppose E1 is a white cell.\nThen D2, E2 and E3 are white cells, since all cells of a room have the same colour.\nThen D1 and D3 are shaded cells, since no 2×2 block may be all white.\nThen C1 is a shaded cell, since all cells of a room have the same colour.\nThen C3 and B2 are white cells, since this 1 already has its shaded neighbours.\nNow a rule is broken.\nThat is not possible, so E1 must be a shaded cell.",
      set: [[4,1]] },
    // 2
    { hint: "All cells of a room have the same colour.",
      set: [[9,1],[10,1],[16,1]] },
    // 3
    { hint: "No 2×2 block may be all shaded.",
      set: [[3,2]] },
    // 4
    { hint: "No 2×2 block may be all shaded.",
      set: [[15,2]] },
    // 5
    { hint: "This 1 already has its shaded neighbours.",
      set: [[2,2],[14,2],[7,2]] },
    // 6
    { hint: "All cells of a room have the same colour.",
      set: [[13,2]] },
    // 7
    { hint: "No 2×2 block may be all white.",
      set: [[8,1]] },
    // 8
    { hint: "All cells of a room have the same colour.",
      set: [[0,2],[1,2]] },
    // 9
    { hint: "No 2×2 block may be all white.",
      set: [[6,1]] },
    // 10
    { hint: "All cells of a room have the same colour.",
      set: [[12,1]] },
    // 11
    { hint: "Suppose F1 is a shaded cell.\nThen F2 is a white cell, since no 2×2 block may be all shaded.\nNow a rule is broken.\nThat is not possible, so F1 must be a white cell.",
      set: [[5,2]] },
    // 12
    { hint: "All cells of a room have the same colour.",
      set: [[11,2],[17,2],[23,2]] },
    // 13
    { hint: "Suppose B4 is a white cell.\nThen C4 is a shaded cell, since no 2×2 block may be all white.\nNow a rule is broken.\nThat is not possible, so B4 must be a shaded cell.",
      set: [[19,1]] },
    // 14
    { hint: "All cells of a room have the same colour.",
      set: [[18,1],[20,1],[21,1],[22,1],[26,1],[28,1],[34,1]] },
    // 15
    { hint: "No 2×2 block may be all shaded.",
      set: [[25,2]] },
    // 16
    { hint: "No 2×2 block may be all shaded.",
      set: [[27,2]] },
    // 17
    { hint: "All cells of a room have the same colour.",
      set: [[30,2],[31,2],[32,2]] },
    // 18
    { hint: "No 2×2 block may be all white.",
      set: [[24,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
