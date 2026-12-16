// Korekutokonekuto, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('korekutokonekuto', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoia29yZWt1dG9rb25la3V0byIsImQiOnsiciI6OSwiYyI6OSwiaSI6IjE1LjMsMTAuLTEsNDYuMyw2MC40LDczLi0xLDQ4LjMsNTAuLTEsMTcuLTEsNzguMywzNS4yLDU2Li0xLDIzLjIsMjEuLTEsODAuMiw2Mi4tMSIsImIiOiIifX0',
  steps: [
    // 1
    { hint: "This 3 needs every line it can still get.",
      set: [[0,1],[1,1],[2,1]] },
    // 2
    { hint: "This 3 needs every line it can still get.",
      set: [[3,1],[4,1],[5,1]] },
    // 3
    { hint: "This 4 needs every line it can still get.",
      set: [[6,1],[7,1],[13,1]] },
    // 4
    { hint: "This 3 needs every line it can still get.",
      set: [[9,1],[16,1]] },
    // 5
    { hint: "This 3 needs every line it can still get.",
      set: [[8,1],[11,1]] },
    // 6
    { hint: "This 2 needs every line it can still get.",
      set: [[10,1],[12,1]] },
    // 7
    { hint: "This 2 needs every line it can still get.",
      set: [[14,1],[15,1]] },
    // 8
    { hint: "This 2 needs every line it can still get.",
      set: [[17,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
