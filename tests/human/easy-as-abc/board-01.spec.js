// Easy as ABC, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('easy-as-abc', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiZWFzeS1hcy1hYmMiLCJkIjp7Im4iOjQsIm0iOjMsImMiOiIwMDAwMTAxMDAzMDAwMDEwIn19',
  steps: [
    // 1
    { hint: "This cell must stay blank. Its row, its column and the edge letters leave no letter for it.",
      set: [[0,4]] },
    // 2
    { hint: "Only A fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[1,1]] },
    // 3
    { hint: "Only C fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[2,3]] },
    // 4
    { hint: "Only B fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[3,2]] },
    // 5
    { hint: "Only C fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[4,3]] },
    // 6
    { hint: "This cell must stay blank. Its row, its column and the edge letters leave no letter for it.",
      set: [[5,4]] },
    // 7
    { hint: "Only B fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[6,2]] },
    // 8
    { hint: "Only A fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[7,1]] },
    // 9
    { hint: "Only B fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[8,2]] },
    // 10
    { hint: "Only C fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[9,3]] },
    // 11
    { hint: "Only A fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[10,1]] },
    // 12
    { hint: "This cell must stay blank. Its row, its column and the edge letters leave no letter for it.",
      set: [[11,4]] },
    // 13
    { hint: "Only A fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[12,1]] },
    // 14
    { hint: "Only B fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[13,2]] },
    // 15
    { hint: "This cell must stay blank. Its row, its column and the edge letters leave no letter for it.",
      set: [[14,4]] },
    // 16
    { hint: "Only C fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[15,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
