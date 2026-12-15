// Easy as ABC, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('easy-as-abc', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZWFzeS1hcy1hYmMiLCJkIjp7Im4iOjYsIm0iOjQsImMiOiI0MDAzMTAwMDQwMDIzMDA0MDAwMDEwNDMifX0',
  steps: [
    // 1
    { hint: "This cell must stay blank. Its row, its column and the edge letters leave no letter for it.",
      set: [[0,5]] },
    // 2
    { hint: "Only C fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[1,3]] },
    // 3
    { hint: "Only B fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[2,2]] },
    // 4
    { hint: "This cell must stay blank. Its row, its column and the edge letters leave no letter for it.",
      set: [[3,5]] },
    // 5
    { hint: "Only A fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[4,1]] },
    // 6
    { hint: "Only D fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[5,4]] },
    // 7
    { hint: "Only D fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[6,4]] },
    // 8
    { hint: "Only A fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[7,1]] },
    // 9
    { hint: "This cell must stay blank. Its row, its column and the edge letters leave no letter for it.",
      set: [[8,5]] },
    // 10
    { hint: "This cell must stay blank. Its row, its column and the edge letters leave no letter for it.",
      set: [[9,5]] },
    // 11
    { hint: "Only B fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[10,2]] },
    // 12
    { hint: "Only C fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[11,3]] },
    // 13
    { hint: "Only B fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[12,2]] },
    // 14
    { hint: "This cell must stay blank. Its row, its column and the edge letters leave no letter for it.",
      set: [[13,5]] },
    // 15
    { hint: "This cell must stay blank. Its row, its column and the edge letters leave no letter for it.",
      set: [[14,5]] },
    // 16
    { hint: "Only C fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[15,3]] },
    // 17
    { hint: "Only D fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[16,4]] },
    // 18
    { hint: "Only A fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[17,1]] },
    // 19
    { hint: "This cell must stay blank. Its row, its column and the edge letters leave no letter for it.",
      set: [[18,5]] },
    // 20
    { hint: "Only D fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[19,4]] },
    // 21
    { hint: "Only C fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[20,3]] },
    // 22
    { hint: "Only A fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[21,1]] },
    // 23
    { hint: "This cell must stay blank. Its row, its column and the edge letters leave no letter for it.",
      set: [[22,5]] },
    // 24
    { hint: "Only B fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[23,2]] },
    // 25
    { hint: "Only C fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[24,3]] },
    // 26
    { hint: "Only B fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[25,2]] },
    // 27
    { hint: "Only A fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[26,1]] },
    // 28
    { hint: "Only D fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[27,4]] },
    // 29
    { hint: "This cell must stay blank. Its row, its column and the edge letters leave no letter for it.",
      set: [[28,5]] },
    // 30
    { hint: "This cell must stay blank. Its row, its column and the edge letters leave no letter for it.",
      set: [[29,5]] },
    // 31
    { hint: "Only A fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[30,1]] },
    // 32
    { hint: "This cell must stay blank. Its row, its column and the edge letters leave no letter for it.",
      set: [[31,5]] },
    // 33
    { hint: "Only D fits here. Its row, its column and the edge letters rule out the rest.",
      set: [[32,4]] },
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
