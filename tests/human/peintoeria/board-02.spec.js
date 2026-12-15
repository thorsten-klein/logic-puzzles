// Peintoeria, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('peintoeria', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoicGVpbnRvZXJpYSIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjA4MDkwNzA3MDcwNjA4MDkwMzAzMGEwNjAwMDAwNDA0MDYwNjAyMDAwNDBiMGIwNjAxMDAwNDA0MGIwNjAxMDAwMDAwMDUwNSIsIm4iOiIuLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4ifX0',
  steps: [
    // 1
    { hint: "Suppose A3 is a white cell.\nThen B3, B4, B5, B6, C6 and D6 are white cells, since all cells of a room have the same colour.\nThen A4 and C5 are shaded cells, since no 2×2 block may be all white.\nThen C3, D3, C4 and D5 are shaded cells, since all cells of a room have the same colour.\nThen D4 is a white cell, since no 2×2 block may be all shaded.\nThen E4 and E5 are white cells, since all cells of a room have the same colour.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be a shaded cell.",
      set: [[12,1]] },
    // 2
    { hint: "All cells of a room have the same colour.",
      set: [[13,1],[19,1],[25,1],[31,1],[32,1],[33,1]] },
    // 3
    { hint: "No 2×2 block may be all shaded.",
      set: [[18,2]] },
    // 4
    { hint: "No 2×2 block may be all shaded.",
      set: [[26,2]] },
    // 5
    { hint: "All cells of a room have the same colour.",
      set: [[14,2],[15,2],[20,2],[27,2]] },
    // 6
    { hint: "No 2×2 block may be all white.",
      set: [[21,1]] },
    // 7
    { hint: "All cells of a room have the same colour.",
      set: [[22,1],[28,1]] },
    // 8
    { hint: "Suppose C2 is a white cell.\nThen D2 is a shaded cell, since no 2×2 block may be all white.\nNow a rule is broken.\nThat is not possible, so C2 must be a shaded cell.",
      set: [[8,1]] },
    // 9
    { hint: "All cells of a room have the same colour.",
      set: [[9,1]] },
    // 10
    { hint: "Suppose C1 is a shaded cell.\nThen D1 is a white cell, since no 2×2 block may be all shaded.\nNow a rule is broken.\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 11
    { hint: "All cells of a room have the same colour.",
      set: [[3,2],[4,2]] },
    // 12
    { hint: "Suppose F4 is a shaded cell.\nThen F5 is a white cell, since no 2×2 block may be all shaded.\nNow a rule is broken.\nThat is not possible, so F4 must be a white cell.",
      set: [[23,2]] },
    // 13
    { hint: "All cells of a room have the same colour.",
      set: [[5,2],[11,2],[16,2],[17,2],[29,2]] },
    // 14
    { hint: "No 2×2 block may be all white.",
      set: [[10,1]] },
    // 15
    { hint: "Suppose B1 is a white cell.\nThen B2 is a white cell, since all cells of a room have the same colour.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a shaded cell.",
      set: [[1,1]] },
    // 16
    { hint: "All cells of a room have the same colour.",
      set: [[7,1]] },
    // 17
    { hint: "No 2×2 block may be all shaded.",
      set: [[6,2]] },
    // 18
    { hint: "All cells of a room have the same colour.",
      set: [[0,2]] },
    // 19
    { hint: "Suppose A5 is a shaded cell.\nThen A6 is a white cell, since no 2×2 block may be all shaded.\nNow a rule is broken.\nThat is not possible, so A5 must be a white cell.",
      set: [[24,2]] },
    // 20
    { hint: "All cells of a room have the same colour.",
      set: [[30,2]] },
    // 21
    { hint: "Suppose E6 is a white cell.\nThen F6 is a white cell, since all cells of a room have the same colour.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E6 must be a shaded cell.",
      set: [[34,1]] },
    // 22
    { hint: "All cells of a room have the same colour.",
      set: [[35,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
