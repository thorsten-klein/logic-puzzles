// Peintoeria, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('peintoeria', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoicGVpbnRvZXJpYSIsImQiOnsiciI6NywiYyI6NywiZyI6IjA4MDgwNDBlMGQwZDBkMDgwNjA0MDQwNDA0MDQwODA4MDgwYzA0MDIwNDBmMGYwMzBjMGMwMjBhMDcwZjAzMGMwMTAyMGEwNzA3MDkwOTAxMDEwYTBiMGIwNTA1MDAwMDAwIiwibiI6Ii4uLi4uLi4uLi4uLi4uLi4uLi4zLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4ifX0',
  steps: [
    // 1
    { hint: "Suppose C1 is a white cell.\nThen C2, D2, E2, F2, G2, E3 and G3 are white cells, since all cells of a room have the same colour.\nNow a rule is broken at F3: This 3 needs more shaded neighbours. So C1 is a shaded cell.",
      set: [[2,1]] },
    // 2
    { hint: "All cells of a room have the same colour.",
      set: [[9,1],[10,1],[11,1],[12,1],[13,1],[18,1],[20,1]] },
    // 3
    { hint: "No 2×2 block may be all shaded.",
      set: [[3,2]] },
    // 4
    { hint: "No 2×2 block may be all shaded.",
      set: [[17,2]] },
    // 5
    { hint: "No 2×2 block may be all shaded.",
      set: [[19,2]] },
    // 6
    { hint: "This 3 already has its shaded neighbours.",
      set: [[26,2]] },
    // 7
    { hint: "All cells of a room have the same colour.",
      set: [[33,2]] },
    // 8
    { hint: "All cells of a room have the same colour.",
      set: [[24,2],[25,2],[31,2]] },
    // 9
    { hint: "No 2×2 block may be all white.",
      set: [[32,1]] },
    // 10
    { hint: "All cells of a room have the same colour.",
      set: [[39,1],[40,1]] },
    // 11
    { hint: "Suppose E1 is a shaded cell.\nThen F1 is a white cell, since no 2×2 block may be all shaded.\nNow the room at E1 has two colours. So E1 is a white cell.",
      set: [[4,2]] },
    // 12
    { hint: "All cells of a room have the same colour.",
      set: [[5,2],[6,2]] },
    // 13
    { hint: "Suppose C4 is a white cell.\nThen C5 is a shaded cell, since no 2×2 block may be all white.\nNow the room at C4 has two colours. So C4 is a shaded cell.",
      set: [[23,1]] },
    // 14
    { hint: "All cells of a room have the same colour.",
      set: [[30,1]] },
    // 15
    { hint: "Suppose A4 is a shaded cell.\nThen B4 and B5 are shaded cells, since all cells of a room have the same colour.\nNow a rule is broken at B4, C4, B5 and C5: No 2×2 block may be all shaded. So A4 is a white cell.",
      set: [[21,2]] },
    // 16
    { hint: "All cells of a room have the same colour.",
      set: [[22,2],[29,2]] },
    // 17
    { hint: "No 2×2 block may be all white.",
      set: [[28,1]] },
    // 18
    { hint: "All cells of a room have the same colour.",
      set: [[35,1],[36,1]] },
    // 19
    { hint: "Suppose A1 is a white cell.\nThen B1, A2, A3, B3 and C3 are white cells, since all cells of a room have the same colour.\nNow a rule is broken at A3, B3, A4 and B4: No 2×2 block may be all white. So A1 is a shaded cell.",
      set: [[0,1]] },
    // 20
    { hint: "All cells of a room have the same colour.",
      set: [[1,1],[7,1],[14,1],[15,1],[16,1]] },
    // 21
    { hint: "No 2×2 block may be all shaded.",
      set: [[8,2]] },
    // 22
    { hint: "Suppose G4 is a white cell.\nThen G5 is a shaded cell, since no 2×2 block may be all white.\nNow the room at G4 has two colours. So G4 is a shaded cell.",
      set: [[27,1]] },
    // 23
    { hint: "All cells of a room have the same colour.",
      set: [[34,1],[41,1]] },
    // 24
    { hint: "Suppose A7 is a shaded cell.\nThen B7 is a white cell, since no 2×2 block may be all shaded.\nNow the room at A7 has two colours. So A7 is a white cell.",
      set: [[42,2]] },
    // 25
    { hint: "All cells of a room have the same colour.",
      set: [[43,2]] },
    // 26
    { hint: "Suppose C6 is a white cell.\nNow A1 and A5 can no longer connect. So C6 is a shaded cell.",
      set: [[37,1]] },
    // 27
    { hint: "All cells of a room have the same colour.",
      set: [[38,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
