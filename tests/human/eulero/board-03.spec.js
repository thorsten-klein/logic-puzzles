// Eulero, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('eulero', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZXVsZXJvIiwiZCI6eyJuIjo1LCJnIjoiLi4uLm8uLi5qLi4uMzUuaW0uLi40Li4uLiJ9fQ',
  steps: [
    // 1
    { hint: "Only C1 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[0,10]] },
    // 2
    { hint: "Only B4 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[1,8]] },
    // 3
    { hint: "Only D2 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[2,16]] },
    // 4
    { hint: "Only A3 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[3,2]] },
    // 5
    { hint: "Only B3 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[5,7]] },
    // 6
    { hint: "Only A2 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[6,1]] },
    // 7
    { hint: "Only E1 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[7,20]] },
    // 8
    { hint: "Only C4 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[9,13]] },
    // 9
    { hint: "Only E2 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[10,21]] },
    // 10
    { hint: "Only C5 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[11,14]] },
    // 11
    { hint: "Only D3 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[14,17]] },
    // 12
    { hint: "Only B5 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[17,9]] },
    // 13
    { hint: "Only C2 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[18,11]] },
    // 14
    { hint: "Only A1 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[19,0]] },
    // 15
    { hint: "Only D1 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[21,15]] },
    // 16
    { hint: "Only C3 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[22,12]] },
    // 17
    { hint: "Only E4 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[23,23]] },
    // 18
    { hint: "Only B2 fits here: its letter and digit must be new in its row and column, and every pair is used once.",
      set: [[24,6]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
