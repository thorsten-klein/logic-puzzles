// Peintoeria, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('peintoeria', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoicGVpbnRvZXJpYSIsImQiOnsiciI6NywiYyI6NywiZyI6IjA3MGEwNDA5MDkwOTA5MDcwYTBmMGYwNjA2MGQwZTBhMDUwYzA2MGQwZDBlMGEwYTA4MDYwNjAzMGUwMjA4MDgwODA2MDMwZTAyMDEwMDAwMDAwMDBlMGUwMTAwMGIwYjAwIiwibiI6Ii4uLi4uLjAuLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4ifX0',
  steps: [
    // 1
    { hint: "This 0 already has its shaded neighbours.",
      set: [[13,2],[5,2]] },
    // 2
    { hint: "All cells of a room have the same colour.",
      set: [[3,2],[4,2],[6,2]] },
    // 3
    { hint: "No 2×2 block may be all white.",
      set: [[12,1]] },
    // 4
    { hint: "All cells of a room have the same colour.",
      set: [[11,1],[18,1],[25,1],[26,1],[33,1]] },
    // 5
    { hint: "No 2×2 block may be all shaded.",
      set: [[19,2]] },
    // 6
    { hint: "No 2×2 block may be all shaded.",
      set: [[32,2]] },
    // 7
    { hint: "All cells of a room have the same colour.",
      set: [[24,2],[30,2],[31,2]] },
    // 8
    { hint: "No 2×2 block may be all white.",
      set: [[23,1]] },
    // 9
    { hint: "All cells of a room have the same colour.",
      set: [[1,1],[8,1],[15,1],[22,1]] },
    // 10
    { hint: "No 2×2 block may be all shaded.",
      set: [[16,2]] },
    // 11
    { hint: "All cells of a room have the same colour.",
      set: [[20,2]] },
    // 12
    { hint: "Suppose A1 is a shaded cell.\nThen A2 is a white cell, since no 2×2 block may be all shaded.\nNow a rule is broken.\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 13
    { hint: "All cells of a room have the same colour.",
      set: [[7,2]] },
    // 14
    { hint: "Suppose A3 is a shaded cell.\nThen A4 is a white cell, since no 2×2 block may be all shaded.\nNow a rule is broken.\nThat is not possible, so A3 must be a white cell.",
      set: [[14,2]] },
    // 15
    { hint: "All cells of a room have the same colour.",
      set: [[21,2],[28,2],[35,2],[42,2],[43,2]] },
    // 16
    { hint: "No 2×2 block may be all white.",
      set: [[36,1]] },
    // 17
    { hint: "All cells of a room have the same colour.",
      set: [[29,1]] },
    // 18
    { hint: "Suppose G4 is a shaded cell.\nThen G5 is a white cell, since no 2×2 block may be all shaded.\nNow a rule is broken.\nThat is not possible, so G4 must be a white cell.",
      set: [[27,2]] },
    // 19
    { hint: "All cells of a room have the same colour.",
      set: [[34,2]] },
    // 20
    { hint: "Suppose E6 is a white cell.\nThen D6 is a shaded cell, since no 2×2 block may be all white.\nNow a rule is broken.\nThat is not possible, so E6 must be a shaded cell.",
      set: [[39,1]] },
    // 21
    { hint: "All cells of a room have the same colour.",
      set: [[38,1],[40,1],[41,1],[45,1],[48,1]] },
    // 22
    { hint: "No 2×2 block may be all shaded.",
      set: [[46,2]] },
    // 23
    { hint: "No 2×2 block may be all shaded.",
      set: [[47,2]] },
    // 24
    { hint: "Suppose C6 is a shaded cell.\nThen C7 is a white cell, since no 2×2 block may be all shaded.\nNow a rule is broken.\nThat is not possible, so C6 must be a white cell.",
      set: [[37,2]] },
    // 25
    { hint: "All cells of a room have the same colour.",
      set: [[44,2]] },
    // 26
    { hint: "Suppose C1 is a shaded cell.\nThen C2 is a white cell, since no 2×2 block may be all shaded.\nThen D2 is a white cell, since all cells of a room have the same colour.\nThen D3 is a shaded cell, since no 2×2 block may be all white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 27
    { hint: "Suppose D2 is a white cell.\nThen C2 is a shaded cell, since no 2×2 block may be all white.\nNow a rule is broken.\nThat is not possible, so D2 must be a shaded cell.",
      set: [[10,1]] },
    // 28
    { hint: "No 2×2 block may be all shaded.",
      set: [[17,2]] },
    // 29
    { hint: "All cells of a room have the same colour.",
      set: [[9,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
