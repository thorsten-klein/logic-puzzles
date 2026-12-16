// Spider Web, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('spider-web', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic3BpZGVyLXdlYiIsImQiOnsibSI6NSwibCI6IlBLVEVDSVVUUkxIUk5UTlVBWUxWU1BEVEIiLCJlIjoiMTEtMTYsMTYtMjEsMjEtMjIsMjItMjMsMjMtMTgsMTgtMTksMTktMTQsMTQtOSw5LTgsOC0zLDMtNCwzLTIsMi0xLDEtMCwwLTUsNS0xMCwxMC0xNSwxNS0yMCw1LTYsNi03LDctMTIsMTItMTMsMTItMTcsMTktMjQsMS02LDYtMTEsNy04LDExLTEyLDEzLTE0LDE3LTE4LDIwLTIxLDIzLTI0LDItNiw1LTExLDktMTMsMTUtMjEiLCJuIjo2fX0',
  steps: [
    // 1
    { hint: "From every other circle no word of 6 letters can be traced, so the word starts with this R.",
      set: [[0,8]] },
    // 2
    { hint: "From the R, the other lines lead to no word of 6 letters, so the word goes on to this E.",
      set: [[1,3]] },
    // 3
    { hint: "From the E, the other lines lead to no word of 6 letters, so the word goes on to this T.",
      set: [[2,2]] },
    // 4
    { hint: "From the T, the other lines lead to no word of 6 letters, so the word goes on to this U.",
      set: [[3,6]] },
    // 5
    { hint: "From the U, the other lines lead to no word of 6 letters, so the word goes on to this R.",
      set: [[4,11]] },
    // 6
    { hint: "From the R, the other lines lead to no word of 6 letters, so the word goes on to this N.",
      set: [[5,12]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
