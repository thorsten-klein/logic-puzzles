// Spider Web, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('spider-web', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic3BpZGVyLXdlYiIsImQiOnsibSI6NiwibCI6Ik5MR1NUUklBSEdXVFRTVFlPTlNVQUVMTlNJT0xFQU9PS0ZFUyIsImUiOiIxMy0xOSwxOS0yMCwyMC0xNCwxNC04LDgtNyw3LTYsNi0wLDAtMSwxLTIsMi0zLDMtOSw5LTE1LDE1LTE2LDE2LTE3LDE3LTIzLDIzLTIyLDIyLTI4LDI4LTM0LDM0LTM1LDM1LTI5LDM0LTMzLDMzLTI3LDI3LTI2LDI2LTI1LDI1LTMxLDMxLTMwLDMwLTI0LDI0LTE4LDE4LTEyLDMxLTMyLDI3LTIxLDE3LTExLDExLTEwLDEwLTQsNC01LDMtNCw5LTEwLDEzLTE0LDE0LTE1LDE4LTE5LDE5LTI1LDIwLTI2LDI3LTI4LDMyLTMzLDQtMTEsNy0xNCw5LTE2LDE0LTE5LDE1LTIyLDE2LTIzIiwibiI6N319',
  steps: [
    // 1
    { hint: "No simple step is left. The word starts here, with S.",
      set: [[0,18]] },
    // 2
    { hint: "No simple step is left. The next letter is U.",
      set: [[1,19]] },
    // 3
    { hint: "No simple step is left. The next letter is S.",
      set: [[2,13]] },
    // 4
    { hint: "No simple step is left. The next letter is T.",
      set: [[3,14]] },
    // 5
    { hint: "No simple step is left. The next letter is A.",
      set: [[4,7]] },
    // 6
    { hint: "No simple step is left. The next letter is I.",
      set: [[5,6]] },
    // 7
    { hint: "No simple step is left. The next letter is N.",
      set: [[6,0]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
