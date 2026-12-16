// Different Neighbours, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('different-neighbours', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoiZGlmZmVyZW50LW5laWdoYm91cnMiLCJkIjp7InIiOjksImMiOjksImciOiIwOTA2MDMwMzBkMGkwaTBpMGEwNzA3MGcwZzBkMGkwaTBhMGEwNzA3MGcwZzAxMGkwaTBpMDIwZTBlMGcwZzAxMDUwaTBpMGkwODA4MGcwajAxMDEwMTBpMGkwYjA4MGowajAxMDEwZjBmMDQwYjBiMDAwYjBmMGYwZjBmMDQwYjBiMGIwYjBiMGgwZjBjMDQwYjBiMGIwYjBoMGgwaDBjMDQiLCJ2IjoiMDA0MDQxMDE0MzIwMDIwMDAyMDAifX0',
  steps: [
    // 1
    { hint: "Only 1 is left for this region. Its neighbours use the other numbers.",
      set: [[0,1]] },
    // 2
    { hint: "Only 4 is left for this region. Its neighbours use the other numbers.",
      set: [[1,4]] },
    // 3
    { hint: "Only 4 is left for this region. Its neighbours use the other numbers.",
      set: [[3,4]] },
    // 4
    { hint: "Only 2 is left for this region. Its neighbours use the other numbers.",
      set: [[6,2]] },
    // 5
    { hint: "Only 3 is left for this region. Its neighbours use the other numbers.",
      set: [[11,3]] },
    // 6
    { hint: "Only 3 is left for this region. Its neighbours use the other numbers.",
      set: [[12,3]] },
    // 7
    { hint: "Only 2 is left for this region. Its neighbours use the other numbers.",
      set: [[14,2]] },
    // 8
    { hint: "Only 1 is left for this region. Its neighbours use the other numbers.",
      set: [[15,1]] },
    // 9
    { hint: "Only 3 is left for this region. Its neighbours use the other numbers.",
      set: [[16,3]] },
    // 10
    { hint: "Only 3 is left for this region. Its neighbours use the other numbers.",
      set: [[18,3]] },
    // 11
    { hint: "Only 2 is left for this region. Its neighbours use the other numbers.",
      set: [[19,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
