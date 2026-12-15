// Easy as ABC, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('easy-as-abc', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZWFzeS1hcy1hYmMiLCJkIjp7Im4iOjYsIm0iOjQsImMiOiIwMTMwMjM0MjAyMDIwMDEwNDAwMjAwMDAifX0',
  steps: [
    // 1
    { hint: "Only B fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[0,2]] },
    // 2
    { hint: "Only A fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[1,1]] },
    // 3
    { hint: "This cell must stay blank. Its row, its column and the edge letters leave no letter for it.",
      set: [[2,5]] },
    // 4
    { hint: "Only D fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[3,4]] },
    // 5
    { hint: "This cell must stay blank. Its row, its column and the edge letters leave no letter for it.",
      set: [[4,5]] },
    // 6
    { hint: "Only C fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[5,3]] },
    // 7
    { hint: "This cell must stay blank. Its row, its column and the edge letters leave no letter for it.",
      set: [[6,5]] },
    // 8
    { hint: "Only D fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[7,4]] },
    // 9
    { hint: "Only C fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[8,3]] },
    // 10
    { hint: "Only A fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[9,1]] },
    // 11
    { hint: "Only B fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[10,2]] },
    // 12
    { hint: "This cell must stay blank. Its row, its column and the edge letters leave no letter for it.",
      set: [[11,5]] },
    // 13
    { hint: "Only A fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[12,1]] },
    // 14
    { hint: "Only C fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[13,3]] },
    // 15
    { hint: "Only B fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[14,2]] },
    // 16
    { hint: "This cell must stay blank. Its row, its column and the edge letters leave no letter for it.",
      set: [[15,5]] },
    // 17
    { hint: "This cell must stay blank. Its row, its column and the edge letters leave no letter for it.",
      set: [[16,5]] },
    // 18
    { hint: "Only D fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[17,4]] },
    // 19
    { hint: "Only C fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[18,3]] },
    // 20
    { hint: "Only B fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[19,2]] },
    // 21
    { hint: "This cell must stay blank. Its row, its column and the edge letters leave no letter for it.",
      set: [[20,5]] },
    // 22
    { hint: "This cell must stay blank. Its row, its column and the edge letters leave no letter for it.",
      set: [[21,5]] },
    // 23
    { hint: "Only D fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[22,4]] },
    // 24
    { hint: "Only A fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[23,1]] },
    // 25
    { hint: "This cell must stay blank. Its row, its column and the edge letters leave no letter for it.",
      set: [[24,5]] },
    // 26
    { hint: "This cell must stay blank. Its row, its column and the edge letters leave no letter for it.",
      set: [[25,5]] },
    // 27
    { hint: "Only D fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[26,4]] },
    // 28
    { hint: "Only C fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[27,3]] },
    // 29
    { hint: "Only A fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[28,1]] },
    // 30
    { hint: "Only B fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[29,2]] },
    // 31
    { hint: "Only D fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[30,4]] },
    // 32
    { hint: "This cell must stay blank. Its row, its column and the edge letters leave no letter for it.",
      set: [[31,5]] },
    // 33
    { hint: "Only A fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[32,1]] },
    // 34
    { hint: "Only B fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[33,2]] },
    // 35
    { hint: "Only C fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[34,3]] },
    // 36
    { hint: "This cell must stay blank. Its row, its column and the edge letters leave no letter for it.",
      set: [[35,5]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
