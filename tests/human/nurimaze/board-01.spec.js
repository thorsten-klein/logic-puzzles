// Nurimaze, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nurimaze', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibnVyaW1hemUiLCJkIjp7InIiOjUsImMiOjUsImciOiIwNjAxMDIwMDAwMDYwNTAyMDAwMzA3MDUwNTA1MDMwNzA0MDQwNDAzMDcwNzA3MDcwMyIsIm0iOiIwNDAwMjAwMDAwMDAwMDAxMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "A room is shaded or white as a whole.",
      set: [[3,2],[8,2]] },
    // 2
    { hint: "No 2×2 block may be all white.",
      set: [[9,1]] },
    // 3
    { hint: "A room is shaded or white as a whole.",
      set: [[14,1],[19,1],[24,1]] },
    // 4
    { hint: "A room is shaded or white as a whole.",
      set: [[10,2],[20,2],[21,2],[22,2],[23,2]] },
    // 5
    { hint: "No 2×2 block may be all white.",
      set: [[16,1]] },
    // 6
    { hint: "A room is shaded or white as a whole.",
      set: [[17,1],[18,1]] },
    // 7
    { hint: "No 2×2 block may be all shaded.",
      set: [[13,2]] },
    // 8
    { hint: "A room is shaded or white as a whole.",
      set: [[6,2],[11,2],[12,2]] },
    // 9
    { hint: "No 2×2 block may be all white.",
      set: [[5,1]] },
    // 10
    { hint: "No 2×2 block may be all white.",
      set: [[7,1]] },
    // 11
    { hint: "A room is shaded or white as a whole.",
      set: [[2,1]] },
    // 12
    { hint: "A room is shaded or white as a whole.",
      set: [[0,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
