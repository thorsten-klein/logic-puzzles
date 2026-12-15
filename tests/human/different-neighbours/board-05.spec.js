// Different Neighbours, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('different-neighbours', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoiZGlmZmVyZW50LW5laWdoYm91cnMiLCJkIjp7InIiOjEwLCJjIjoxMCwiZyI6IjAzMDMwaTA0MDQwYTBhMGEwYTBvMDMwMzAzMDQwNDA0MGEwYTBvMG8wazAzMDMwNDA5MDkwYTBvMG8wbzBrMGswazA0MDkwOTA5MDIwbjBuMGQwZDBkMGQwZTBnMGcwODBoMG4wajBmMGYwZDBlMGcwMTAxMGgwaDBqMDcwNzA3MDcwNzA2MDEwaDBoMGwwYjA1MDUwNjA2MDYwMTAxMGgwbTBtMDUwNjA2MDAwYzA2MDYwNjBtMG0wNjA2MDYwNjA2MDYwNjA2IiwidiI6IjIxMDAyMDAwMDAwMDAwMDAwMjM0NDEwMDAifX0',
  steps: [
    // 1
    { hint: "Only 1 is left for this region. Its neighbours use the other numbers.",
      set: [[3,1]] },
    // 2
    { hint: "No simple step is left. This region is 1.",
      set: [[2,1]] },
    // 3
    { hint: "No simple step is left. This region is 1.",
      set: [[5,1]] },
    // 4
    { hint: "No simple step is left. This region is 4.",
      set: [[6,4]] },
    // 5
    { hint: "Only 3 is left for this region. Its neighbours use the other numbers.",
      set: [[12,3]] },
    // 6
    { hint: "No simple step is left. This region is 3.",
      set: [[7,3]] },
    // 7
    { hint: "Only 4 is left for this region. Its neighbours use the other numbers.",
      set: [[8,4]] },
    // 8
    { hint: "Only 3 is left for this region. Its neighbours use the other numbers.",
      set: [[9,3]] },
    // 9
    { hint: "Only 4 is left for this region. Its neighbours use the other numbers.",
      set: [[10,4]] },
    // 10
    { hint: "Only 2 is left for this region. Its neighbours use the other numbers.",
      set: [[11,2]] },
    // 11
    { hint: "Only 1 is left for this region. Its neighbours use the other numbers.",
      set: [[13,1]] },
    // 12
    { hint: "Only 4 is left for this region. Its neighbours use the other numbers.",
      set: [[14,4]] },
    // 13
    { hint: "Only 2 is left for this region. Its neighbours use the other numbers.",
      set: [[15,2]] },
    // 14
    { hint: "Only 2 is left for this region. Its neighbours use the other numbers.",
      set: [[16,2]] },
    // 15
    { hint: "Only 3 is left for this region. Its neighbours use the other numbers.",
      set: [[22,3]] },
    // 16
    { hint: "Only 3 is left for this region. Its neighbours use the other numbers.",
      set: [[23,3]] },
    // 17
    { hint: "Only 2 is left for this region. Its neighbours use the other numbers.",
      set: [[24,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
