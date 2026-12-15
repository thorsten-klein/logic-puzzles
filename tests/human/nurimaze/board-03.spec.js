// Nurimaze, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nurimaze', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibnVyaW1hemUiLCJkIjp7InIiOjYsImMiOjYsImciOiIwMzAzMDMwMzAzMDgwMDAwMDAwYjA1MDgwNDBhMGEwYjA1MDIwNDAxMDEwYjBiMDIwNDA0MDcwNjA5MDIwNDA2MDYwNjA2MDIiLCJtIjoiMDAwMDAwMDAwMDAyMDEwMDAwMDAwMDAwMDAwMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "A room is shaded or white as a whole.",
      set: [[5,2]] },
    // 2
    { hint: "A room is shaded or white as a whole.",
      set: [[14,2]] },
    // 3
    { hint: "Suppose B2 is a white cell.\nThen C2 is a shaded cell, since no 2×2 block may be all white.\nNow a rule is broken.\nThat is not possible, so B2 must be a shaded cell.",
      set: [[7,1]] },
    // 4
    { hint: "A room is shaded or white as a whole.",
      set: [[6,1],[8,1]] },
    // 5
    { hint: "Suppose A1 is a shaded cell.\nThen B1 is a white cell, since no 2×2 block may be all shaded.\nNow a rule is broken.\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 6
    { hint: "A room is shaded or white as a whole.",
      set: [[1,2],[2,2],[3,2],[4,2]] },
    // 7
    { hint: "No 2×2 block may be all white.",
      set: [[10,1]] },
    // 8
    { hint: "A room is shaded or white as a whole.",
      set: [[16,1]] },
    // 9
    { hint: "Suppose D2 is a shaded cell.\nThen D3 is a white cell, since no 2×2 block may be all shaded.\nNow a rule is broken.\nThat is not possible, so D2 must be a white cell.",
      set: [[9,2]] },
    // 10
    { hint: "A room is shaded or white as a whole.",
      set: [[15,2],[21,2],[22,2]] },
    // 11
    { hint: "No 2×2 block may be all white.",
      set: [[20,1]] },
    // 12
    { hint: "A room is shaded or white as a whole.",
      set: [[19,1]] },
    // 13
    { hint: "Suppose A3 is a shaded cell.\nThen A4, A5, B5 and A6 are shaded cells, since a room is shaded or white as a whole.\nNow a rule is broken at A4, B4, A5 and B5: No 2×2 block may be all shaded.\nThat is not possible, so A3 must be a white cell.",
      set: [[12,2]] },
    // 14
    { hint: "A room is shaded or white as a whole.",
      set: [[18,2],[24,2],[25,2],[30,2]] },
    // 15
    { hint: "No 2×2 block may be all white.",
      set: [[31,1]] },
    // 16
    { hint: "A room is shaded or white as a whole.",
      set: [[27,1],[32,1],[33,1],[34,1]] },
    // 17
    { hint: "No 2×2 block may be all shaded.",
      set: [[26,2]] },
    // 18
    { hint: "No 2×2 block may be all shaded.",
      set: [[28,2]] },
    // 19
    { hint: "Suppose F4 is a white cell.\nThen F5 is a shaded cell, since no 2×2 block may be all white.\nNow a rule is broken.\nThat is not possible, so F4 must be a shaded cell.",
      set: [[23,1]] },
    // 20
    { hint: "A room is shaded or white as a whole.",
      set: [[17,1],[29,1],[35,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
