// Nurimaze, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nurimaze', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibnVyaW1hemUiLCJkIjp7InIiOjYsImMiOjYsImciOiIwOTA5MDYwMzAzMDcwODA5MDAwMzAyMDcwODA5MDAwMjAyMDcwODA5MDgwMTA1MDcwODA4MDgwMTAxMDQwYTA4MGIwYjA0MDQiLCJtIjoiMDAwMDAwMDAxMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDIwIn19',
  steps: [
    // 1
    { hint: "A room is shaded or white as a whole.",
      set: [[14,2]] },
    // 2
    { hint: "A room is shaded or white as a whole.",
      set: [[29,2],[35,2]] },
    // 3
    { hint: "No 2×2 block may be all white.",
      set: [[28,1]] },
    // 4
    { hint: "A room is shaded or white as a whole.",
      set: [[21,1],[27,1]] },
    // 5
    { hint: "No 2×2 block may be all shaded.",
      set: [[22,2]] },
    // 6
    { hint: "Suppose B2 is a white cell.\nThen B3 is a shaded cell, since no 2×2 block may be all white.\nNow a rule is broken.\nThat is not possible, so B2 must be a shaded cell.",
      set: [[7,1]] },
    // 7
    { hint: "A room is shaded or white as a whole.",
      set: [[0,1],[1,1],[13,1],[19,1]] },
    // 8
    { hint: "No 2×2 block may be all shaded.",
      set: [[6,2]] },
    // 9
    { hint: "A room is shaded or white as a whole.",
      set: [[12,2],[18,2],[20,2],[24,2],[25,2],[26,2],[31,2]] },
    // 10
    { hint: "No 2×2 block may be all white.",
      set: [[30,1]] },
    // 11
    { hint: "No 2×2 block may be all white.",
      set: [[32,1]] },
    // 12
    { hint: "A room is shaded or white as a whole.",
      set: [[33,1]] },
    // 13
    { hint: "Suppose F1 is a shaded cell.\nThen F2, F3 and F4 are shaded cells, since a room is shaded or white as a whole.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be a white cell.",
      set: [[5,2]] },
    // 14
    { hint: "A room is shaded or white as a whole.",
      set: [[11,2],[17,2],[23,2]] },
    // 15
    { hint: "No 2×2 block may be all white.",
      set: [[16,1]] },
    // 16
    { hint: "A room is shaded or white as a whole.",
      set: [[10,1],[15,1]] },
    // 17
    { hint: "No 2×2 block may be all shaded.",
      set: [[9,2]] },
    // 18
    { hint: "A room is shaded or white as a whole.",
      set: [[3,2],[4,2]] },
    // 19
    { hint: "No 2×2 block may be all white.",
      set: [[2,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
