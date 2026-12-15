// Spider Web, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('spider-web', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic3BpZGVyLXdlYiIsImQiOnsibSI6NSwibCI6Ik5PTlRBRUVFT1BLV05GUExZTk5HQUxWSUkiLCJlIjoiMTAtMTUsMTUtMjAsMjAtMjEsMjEtMjIsMjItMTcsMTctMTIsMTItNyw3LTgsOC05LDktMTQsMTQtMTMsMTMtMTgsMTgtMjMsMjMtMjQsMjQtMTksOS00LDQtMywzLTIsMi0xLDEtMCwwLTUsNS02LDYtMTEsMTEtMTYsMi03LDMtOCw1LTEwLDEyLTEzLDE1LTE2LDE2LTE3LDItOCwzLTksNy0xMywxMi0xNiwxNS0yMSwxNi0yMiwxNy0yMywxOS0yMyIsIm4iOjZ9fQ',
  steps: [
    // 1
    { hint: "No simple step is left. The word starts here, with W.",
      set: [[0,11]] },
    // 2
    { hint: "No simple step is left. The next letter is E.",
      set: [[1,6]] },
    // 3
    { hint: "No simple step is left. The next letter is E.",
      set: [[2,5]] },
    // 4
    { hint: "No simple step is left. The next letter is K.",
      set: [[3,10]] },
    // 5
    { hint: "No simple step is left. The next letter is L.",
      set: [[4,15]] },
    // 6
    { hint: "No simple step is left. The next letter is Y.",
      set: [[5,16]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
