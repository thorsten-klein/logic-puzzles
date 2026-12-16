// Korekutokonekuto, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('korekutokonekuto', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoia29yZWt1dG9rb25la3V0byIsImQiOnsiciI6MTAsImMiOjEwLCJpIjoiNTcuNCw5Ny4tMSwzNy4yLDk5Li0xLDUyLi0xLDkyLjMsNzIuNCwxMi4yLDE3Li0xLDU5LjMsMzUuLTEsNzQuLTEsNzkuMSw1MC4zLDkuLTEsMTAuMSw5MC4tMSw3MC4zLDUuMiwzMy4tMSwzLi0xLDc2Li0xIiwiYiI6IjI3In19',
  steps: [
    // 1
    { hint: "This 4 needs every line it can still get.",
      set: [[0,1],[1,1],[3,1],[4,1]] },
    // 2
    { hint: "This 2 needs every line it can still get.",
      set: [[12,1]] },
    // 3
    { hint: "This 3 needs every line it can still get.",
      set: [[6,1],[8,1],[20,1]] },
    // 4
    { hint: "This 4 needs every line it can still get.",
      set: [[5,1],[7,1],[21,1]] },
    // 5
    { hint: "This circle needs at least one line, and only this one is left.",
      set: [[9,1]] },
    // 6
    { hint: "This 3 needs every line it can still get.",
      set: [[11,1],[17,1]] },
    // 7
    { hint: "This circle needs at least one line, and only this one is left.",
      set: [[2,1]] },
    // 8
    { hint: "This 3 needs every line it can still get.",
      set: [[15,1],[16,1],[19,1]] },
    // 9
    { hint: "This 2 needs every line it can still get.",
      set: [[10,1]] },
    // 10
    { hint: "This 3 needs every line it can still get.",
      set: [[22,1]] },
    // 11
    { hint: "This circle needs at least one line, and only this one is left.",
      set: [[13,1]] },
    // 12
    { hint: "This 2 needs every line it can still get.",
      set: [[23,1],[26,1]] },
    // 13
    { hint: "This circle needs at least one line, and only this one is left.",
      set: [[25,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
