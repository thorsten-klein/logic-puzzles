// Peintoeria, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('peintoeria', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoicGVpbnRvZXJpYSIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjA2MDYwNjAwMDAwMDAxMDgwNzA3MDQwNDAxMDUwNzBiMGIwMjAxMDUwNzBiMGEwMjAxMDUwNzAzMGEwOTA3MDcwNzBhMGEwYSIsIm4iOiIuLi4uLi4uLjMuLi4uLi4uLjEuLi4uMi4uLi4uLi4uLi4uLi4ifX0',
  steps: [
    // 1
    { hint: "Suppose C2 is a white cell.\nThen D2, C3, C4, C5, A6, B6 and C6 are white cells, since all cells of a room have the same colour.\nNow a rule is broken at C2: This 3 needs more shaded neighbours. So C2 is a shaded cell.",
      set: [[8,1]] },
    // 2
    { hint: "All cells of a room have the same colour.",
      set: [[9,1],[14,1],[20,1],[26,1],[30,1],[31,1],[32,1]] },
    // 3
    { hint: "No 2×2 block may be all shaded.",
      set: [[15,2]] },
    // 4
    { hint: "No 2×2 block may be all shaded.",
      set: [[25,2]] },
    // 5
    { hint: "All cells of a room have the same colour.",
      set: [[13,2],[19,2]] },
    // 6
    { hint: "All cells of a room have the same colour.",
      set: [[16,2],[21,2]] },
    // 7
    { hint: "No 2×2 block may be all white.",
      set: [[22,1]] },
    // 8
    { hint: "This 2 needs more shaded neighbours.",
      set: [[28,1],[23,1]] },
    // 9
    { hint: "No 2×2 block may be all shaded.",
      set: [[29,2]] },
    // 10
    { hint: "This 1 already has its shaded neighbours.",
      set: [[11,2]] },
    // 11
    { hint: "All cells of a room have the same colour.",
      set: [[17,1]] },
    // 12
    { hint: "All cells of a room have the same colour.",
      set: [[10,2]] },
    // 13
    { hint: "All cells of a room have the same colour.",
      set: [[33,1],[34,1],[35,1]] },
    // 14
    { hint: "No 2×2 block may be all shaded.",
      set: [[27,2]] },
    // 15
    { hint: "Suppose D1 is a white cell.\nThen E1 and F1 are white cells, since all cells of a room have the same colour.\nNow a rule is broken at E1, F1, E2 and F2: No 2×2 block may be all white. So D1 is a shaded cell.",
      set: [[3,1]] },
    // 16
    { hint: "No 2×2 block may be all shaded.",
      set: [[2,2]] },
    // 17
    { hint: "This 3 needs more shaded neighbours.",
      set: [[7,1]] },
    // 18
    { hint: "All cells of a room have the same colour.",
      set: [[4,1],[5,1]] },
    // 19
    { hint: "All cells of a room have the same colour.",
      set: [[0,2],[1,2]] },
    // 20
    { hint: "Suppose A2 is a white cell.\nThen A3, A4 and A5 are white cells, since all cells of a room have the same colour.\nNow a rule is broken at A3, B3, A4 and B4: No 2×2 block may be all white. So A2 is a shaded cell.",
      set: [[6,1]] },
    // 21
    { hint: "All cells of a room have the same colour.",
      set: [[12,1],[18,1],[24,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
