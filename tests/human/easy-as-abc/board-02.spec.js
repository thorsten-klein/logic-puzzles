// Easy as ABC, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('easy-as-abc', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZWFzeS1hcy1hYmMiLCJkIjp7Im4iOjUsIm0iOjMsImMiOiIwMDMwMjIwMDExMDIyMDAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "Only A fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[0,1]] },
    // 2
    { hint: "This cell must stay blank. Its row, its column and the edge letters leave no letter for it.",
      set: [[1,4]] },
    // 3
    { hint: "Only C fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[2,3]] },
    // 4
    { hint: "This cell must stay blank. Its row, its column and the edge letters leave no letter for it.",
      set: [[3,4]] },
    // 5
    { hint: "Only B fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[4,2]] },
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
    { hint: "This cell must stay blank. Its row, its column and the edge letters leave no letter for it.",
      set: [[8,4]] },
    // 10
    { hint: "Only C fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[9,3]] },
    // 11
    { hint: "This cell must stay blank. Its row, its column and the edge letters leave no letter for it.",
      set: [[10,4]] },
    // 12
    { hint: "This cell must stay blank. Its row, its column and the edge letters leave no letter for it.",
      set: [[11,4]] },
    // 13
    { hint: "Only B fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[12,2]] },
    // 14
    { hint: "Only C fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[13,3]] },
    // 15
    { hint: "Only A fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[14,1]] },
    // 16
    { hint: "Only C fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[15,3]] },
    // 17
    { hint: "Only A fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[16,1]] },
    // 18
    { hint: "This cell must stay blank. Its row, its column and the edge letters leave no letter for it.",
      set: [[17,4]] },
    // 19
    { hint: "Only B fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[18,2]] },
    // 20
    { hint: "This cell must stay blank. Its row, its column and the edge letters leave no letter for it.",
      set: [[19,4]] },
    // 21
    { hint: "Only B fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[20,2]] },
    // 22
    { hint: "Only C fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[21,3]] },
    // 23
    { hint: "This cell must stay blank. Its row, its column and the edge letters leave no letter for it.",
      set: [[22,4]] },
    // 24
    { hint: "Only A fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[23,1]] },
    // 25
    { hint: "This cell must stay blank. Its row, its column and the edge letters leave no letter for it.",
      set: [[24,4]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
