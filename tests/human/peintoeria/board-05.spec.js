// Peintoeria, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('peintoeria', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoicGVpbnRvZXJpYSIsImQiOnsiciI6NywiYyI6NywiZyI6IjBkMGQwMDAzMDUwNTA3MDYwZDBjMDIwMjAxMDcwZjBkMGMwMjA0MDQwNzBmMGYwZjAyMDQwNzA3MGYwYjBhMDgwNDBlMDgwYjBiMGIwODBlMGUwODBiMDkwOTA4MDgwODA4IiwibiI6Ii4uMi4xLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4ifX0',
  steps: [
    // 1
    { hint: "Suppose D1 is a white cell.\nThen C2 and B1 are shaded cells, since this 2 needs more shaded neighbours.\nThen C3, A1, B2 and B3 are shaded cells, since all cells of a room have the same colour.\nThen A2 and C1 are white cells, since no 2×2 block may be all shaded.\nNow a rule is broken at B2, C2, B3 and C3: No 2×2 block may be all shaded.\nThat is not possible, so D1 must be a shaded cell.",
      set: [[3,1]] },
    // 2
    { hint: "This 1 already has its shaded neighbours.",
      set: [[11,2],[5,2]] },
    // 3
    { hint: "All cells of a room have the same colour.",
      set: [[10,2],[17,2],[24,2]] },
    // 4
    { hint: "No 2×2 block may be all white.",
      set: [[18,1]] },
    // 5
    { hint: "All cells of a room have the same colour.",
      set: [[19,1],[25,1],[32,1]] },
    // 6
    { hint: "No 2×2 block may be all shaded.",
      set: [[26,2]] },
    // 7
    { hint: "All cells of a room have the same colour.",
      set: [[4,2]] },
    // 8
    { hint: "No 2×2 block may be all white.",
      set: [[12,1]] },
    // 9
    { hint: "All cells of a room have the same colour.",
      set: [[6,2],[13,2],[20,2],[27,2]] },
    // 10
    { hint: "Suppose C1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a shaded cell.",
      set: [[2,1]] },
    // 11
    { hint: "Suppose B1 is a shaded cell.\nThen C2 is a white cell, since this 2 already has its shaded neighbours.\nThen C3 is a shaded cell, since no 2×2 block may be all white.\nNow a rule is broken.\nThat is not possible, so B1 must be a white cell.",
      set: [[1,2]] },
    // 12
    { hint: "This 2 needs more shaded neighbours.",
      set: [[9,1]] },
    // 13
    { hint: "All cells of a room have the same colour.",
      set: [[16,1]] },
    // 14
    { hint: "All cells of a room have the same colour.",
      set: [[0,2],[8,2],[15,2]] },
    // 15
    { hint: "No 2×2 block may be all white.",
      set: [[7,1]] },
    // 16
    { hint: "Suppose F5 is a shaded cell.\nThen E6 and F6 are shaded cells, since all cells of a room have the same colour.\nNow a rule is broken at E5, F5, E6 and F6: No 2×2 block may be all shaded.\nThat is not possible, so F5 must be a white cell.",
      set: [[33,2]] },
    // 17
    { hint: "No 2×2 block may be all white.",
      set: [[34,1]] },
    // 18
    { hint: "All cells of a room have the same colour.",
      set: [[31,1],[38,1],[41,1],[45,1],[46,1],[47,1],[48,1]] },
    // 19
    { hint: "No 2×2 block may be all shaded.",
      set: [[39,2]] },
    // 20
    { hint: "No 2×2 block may be all shaded.",
      set: [[40,2]] },
    // 21
    { hint: "Suppose A3 is a white cell.\nThen A4, B4, C4 and A5 are white cells, since all cells of a room have the same colour.\nNow a rule is broken at A3, B3, A4 and B4: No 2×2 block may be all shaded.\nThat is not possible, so A3 must be a shaded cell.",
      set: [[14,1]] },
    // 22
    { hint: "All cells of a room have the same colour.",
      set: [[21,1],[22,1],[23,1],[28,1]] },
    // 23
    { hint: "No 2×2 block may be all shaded.",
      set: [[29,2]] },
    // 24
    { hint: "All cells of a room have the same colour.",
      set: [[35,2],[36,2],[37,2],[42,2]] },
    // 25
    { hint: "No 2×2 block may be all white.",
      set: [[30,1]] },
    // 26
    { hint: "No 2×2 block may be all white.",
      set: [[43,1]] },
    // 27
    { hint: "All cells of a room have the same colour.",
      set: [[44,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
