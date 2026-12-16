// Korekutokonekuto, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('korekutokonekuto', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoia29yZWt1dG9rb25la3V0byIsImQiOnsiciI6OCwiYyI6OCwiaSI6IjMzLjMsNDkuLTEsMzUuNCwzOC4tMSw2Mi4yLDUxLjMsMTEuLTEsOS4yLDEzLjIsNjAuLTEsNTMuLTEsNTYuMiw0MC4tMSwxNS4tMSIsImIiOiIifX0',
  steps: [
    // 1
    { hint: "This 3 needs every line it can still get.",
      set: [[0,1],[1,1],[10,1]] },
    // 2
    { hint: "This 4 needs every line it can still get.",
      set: [[3,1],[4,1],[8,1]] },
    // 3
    { hint: "This 2 needs every line it can still get.",
      set: [[5,1],[13,1]] },
    // 4
    { hint: "This 3 needs every line it can still get.",
      set: [[2,1],[6,1]] },
    // 5
    { hint: "This 2 needs every line it can still get.",
      set: [[9,1]] },
    // 6
    { hint: "This 2 needs every line it can still get.",
      set: [[14,1],[15,1]] },
    // 7
    { hint: "This circle needs at least one line, and only this one is left.",
      set: [[11,1]] },
    // 8
    { hint: "This 2 needs every line it can still get.",
      set: [[7,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
