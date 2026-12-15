// Easy as ABC, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('easy-as-abc', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZWFzeS1hcy1hYmMiLCJkIjp7Im4iOjUsIm0iOjMsImMiOiIyMDAxMDAzMjAwMDAwMDAyMTAxMCJ9fQ',
  steps: [
    // 1
    { hint: "This cell must stay blank. Its row, its column and the edge letters leave no letter for it.",
      set: [[0,4]] },
    // 2
    { hint: "This cell must stay blank. Its row, its column and the edge letters leave no letter for it.",
      set: [[1,4]] },
    // 3
    { hint: "Only C fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[2,3]] },
    // 4
    { hint: "Only A fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[3,1]] },
    // 5
    { hint: "Only B fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[4,2]] },
    // 6
    { hint: "Only B fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[5,2]] },
    // 7
    { hint: "This cell must stay blank. Its row, its column and the edge letters leave no letter for it.",
      set: [[6,4]] },
    // 8
    { hint: "This cell must stay blank. Its row, its column and the edge letters leave no letter for it.",
      set: [[7,4]] },
    // 9
    { hint: "Only C fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[8,3]] },
    // 10
    { hint: "Only A fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[9,1]] },
    // 11
    { hint: "This cell must stay blank. Its row, its column and the edge letters leave no letter for it.",
      set: [[10,4]] },
    // 12
    { hint: "Only A fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[11,1]] },
    // 13
    { hint: "This cell must stay blank. Its row, its column and the edge letters leave no letter for it.",
      set: [[12,4]] },
    // 14
    { hint: "Only B fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[13,2]] },
    // 15
    { hint: "Only C fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[14,3]] },
    // 16
    { hint: "Only C fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[15,3]] },
    // 17
    { hint: "Only B fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[16,2]] },
    // 18
    { hint: "Only A fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[17,1]] },
    // 19
    { hint: "This cell must stay blank. Its row, its column and the edge letters leave no letter for it.",
      set: [[18,4]] },
    // 20
    { hint: "This cell must stay blank. Its row, its column and the edge letters leave no letter for it.",
      set: [[19,4]] },
    // 21
    { hint: "Only A fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[20,1]] },
    // 22
    { hint: "Only C fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[21,3]] },
    // 23
    { hint: "Only B fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[22,2]] },
    // 24
    { hint: "This cell must stay blank. Its row, its column and the edge letters leave no letter for it.",
      set: [[23,4]] },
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
