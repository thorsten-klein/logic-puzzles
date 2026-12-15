// Different Neighbours, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('different-neighbours', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiZGlmZmVyZW50LW5laWdoYm91cnMiLCJkIjp7InIiOjgsImMiOjgsImciOiIwMTAxMGUwZTBlMGUwYTBhMGUwZTBlMGUwZTBhMGEwYTBlMGUwZTAzMGMwYjBhMGEwMDA0MDQwMzBiMGIwYjBiMDAwNDA0MDMwMzA5MGIwYjAwMDQwNzA3MDcwOTBiMGQwMDAwMDcwZjA3MDIwODBkMDAwMDA3MGYwNTA1MDgwNiIsInYiOiIzNDAwNDM0MDAwMDMwMDAxIn19',
  steps: [
    // 1
    { hint: "Only 1 is left for this region. Its neighbours use the other numbers.",
      set: [[2,1]] },
    // 2
    { hint: "Only 1 is left for this region. Its neighbours use the other numbers.",
      set: [[3,1]] },
    // 3
    { hint: "Only 2 is left for this region. Its neighbours use the other numbers.",
      set: [[7,2]] },
    // 4
    { hint: "Only 2 is left for this region. Its neighbours use the other numbers.",
      set: [[8,2]] },
    // 5
    { hint: "Only 4 is left for this region. Its neighbours use the other numbers.",
      set: [[9,4]] },
    // 6
    { hint: "Only 1 is left for this region. Its neighbours use the other numbers.",
      set: [[10,1]] },
    // 7
    { hint: "Only 4 is left for this region. Its neighbours use the other numbers.",
      set: [[12,4]] },
    // 8
    { hint: "Only 1 is left for this region. Its neighbours use the other numbers.",
      set: [[13,1]] },
    // 9
    { hint: "Only 2 is left for this region. Its neighbours use the other numbers.",
      set: [[14,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
