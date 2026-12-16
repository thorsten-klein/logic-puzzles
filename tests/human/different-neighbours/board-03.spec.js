// Different Neighbours, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('different-neighbours', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiZGlmZmVyZW50LW5laWdoYm91cnMiLCJkIjp7InIiOjgsImMiOjgsImciOiIwODA4MDgwZjAzMDUwNTA1MDgwODA4MDgwNDBlMDUwNTA4MDgwODA4MGUwZTBlMGUwODA5MDkwOTAxMGQwZTBkMDkwOTA5MDkwMTBkMGQwZDA3MDcwOTA5MGIwYjBkMGQwNjA3MGEwOTAyMDIwMjBjMDAwMDBhMGEwMjBjMGMwYyIsInYiOiIxMjA0MDAyMDAwMDAzMDEwIn19',
  steps: [
    // 1
    { hint: "Only 1 is left for this region. Its neighbours use the other numbers.",
      set: [[2,1]] },
    // 2
    { hint: "Only 2 is left for this region. Its neighbours use the other numbers.",
      set: [[4,2]] },
    // 3
    { hint: "Only 3 is left for this region. Its neighbours use the other numbers.",
      set: [[5,3]] },
    // 4
    { hint: "Only 3 is left for this region. Its neighbours use the other numbers.",
      set: [[7,3]] },
    // 5
    { hint: "Only 3 is left for this region. Its neighbours use the other numbers.",
      set: [[8,3]] },
    // 6
    { hint: "Only 4 is left for this region. Its neighbours use the other numbers.",
      set: [[9,4]] },
    // 7
    { hint: "Only 2 is left for this region. Its neighbours use the other numbers.",
      set: [[10,2]] },
    // 8
    { hint: "Only 3 is left for this region. Its neighbours use the other numbers.",
      set: [[11,3]] },
    // 9
    { hint: "Only 4 is left for this region. Its neighbours use the other numbers.",
      set: [[13,4]] },
    // 10
    { hint: "Only 1 is left for this region. Its neighbours use the other numbers.",
      set: [[15,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
