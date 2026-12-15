// Spider Web, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('spider-web', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic3BpZGVyLXdlYiIsImQiOnsibSI6NSwibCI6IkRSRVRHVklUTkdFUkVBRVdJRU5ZVUVSRUsiLCJlIjoiMjItMjEsMjEtMjAsMjAtMTUsMTUtMTAsMTAtNSw1LTYsNi0xLDEtMCwxLTIsMi03LDctMTIsMTItMTEsMTEtMTYsMTYtMTcsMTctMTgsMTgtMjMsMjMtMjQsMjQtMTksMTktMTQsMTQtMTMsMTMtOCw4LTMsMy00LDQtOSwwLTUsMi0zLDYtMTEsNy04LDgtOSw5LTE0LDEwLTExLDE2LTIxLDItNiwyLTgsNy0xMSwxNC0xOCwxNy0yMSIsIm4iOjZ9fQ',
  steps: [
    // 1
    { hint: "No simple step is left. The word starts here, with D.",
      set: [[0,0]] },
    // 2
    { hint: "No simple step is left. The next letter is R.",
      set: [[1,1]] },
    // 3
    { hint: "No simple step is left. The next letter is I.",
      set: [[2,6]] },
    // 4
    { hint: "No simple step is left. The next letter is V.",
      set: [[3,5]] },
    // 5
    { hint: "No simple step is left. The next letter is E.",
      set: [[4,10]] },
    // 6
    { hint: "No simple step is left. The next letter is R.",
      set: [[5,11]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
