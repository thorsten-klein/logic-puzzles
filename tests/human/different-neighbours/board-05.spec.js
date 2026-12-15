// Different Neighbours, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('different-neighbours', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoiZGlmZmVyZW50LW5laWdoYm91cnMiLCJkIjp7InIiOjEwLCJjIjoxMCwiZyI6IjBrMGswazBkMGQwNzA3MG4wbjBuMGswajBrMDgwZDA3MDcwNzBuMG4wajBqMDgwODA4MGkwaTBpMGkwYTBqMGowajA4MDgwNjBoMGEwYTBhMGYwZjBmMDgwbTBsMGgwaDBoMGEwZTBlMGUwMTA0MDQwYzBjMGMwYTBnMGUwMjAxMDMwMzBjMGMwYzBjMGcwMDAxMDEwMTAxMDEwYjBjMGMwNTAwMDAwbzBvMGIwYjBiMGIwYzA1MDUwMDBvMG8wOTA5MDkwOTBjIiwidiI6IjIwMDMwMTAwMDAwMTAwMDM0MDA0MzAwMDAifX0',
  steps: [
    // 1
    { hint: "Only 4 is left for this region. Its neighbours use the other numbers.",
      set: [[1,4]] },
    // 2
    { hint: "Only 3 is left for this region. Its neighbours use the other numbers.",
      set: [[2,3]] },
    // 3
    { hint: "Only 1 is left for this region. Its neighbours use the other numbers.",
      set: [[4,1]] },
    // 4
    { hint: "Only 1 is left for this region. Its neighbours use the other numbers.",
      set: [[6,1]] },
    // 5
    { hint: "Only 3 is left for this region. Its neighbours use the other numbers.",
      set: [[7,3]] },
    // 6
    { hint: "Only 2 is left for this region. Its neighbours use the other numbers.",
      set: [[8,2]] },
    // 7
    { hint: "Only 4 is left for this region. Its neighbours use the other numbers.",
      set: [[9,4]] },
    // 8
    { hint: "Only 1 is left for this region. Its neighbours use the other numbers.",
      set: [[10,1]] },
    // 9
    { hint: "Only 2 is left for this region. Its neighbours use the other numbers.",
      set: [[12,2]] },
    // 10
    { hint: "Only 1 is left for this region. Its neighbours use the other numbers.",
      set: [[13,1]] },
    // 11
    { hint: "Only 1 is left for this region. Its neighbours use the other numbers.",
      set: [[14,1]] },
    // 12
    { hint: "Only 3 is left for this region. Its neighbours use the other numbers.",
      set: [[17,3]] },
    // 13
    { hint: "Only 4 is left for this region. Its neighbours use the other numbers.",
      set: [[18,4]] },
    // 14
    { hint: "Only 4 is left for this region. Its neighbours use the other numbers.",
      set: [[21,4]] },
    // 15
    { hint: "Only 3 is left for this region. Its neighbours use the other numbers.",
      set: [[22,3]] },
    // 16
    { hint: "Only 2 is left for this region. Its neighbours use the other numbers.",
      set: [[23,2]] },
    // 17
    { hint: "Only 3 is left for this region. Its neighbours use the other numbers.",
      set: [[24,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
