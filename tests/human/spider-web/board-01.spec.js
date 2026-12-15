// Spider Web, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('spider-web', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoic3BpZGVyLXdlYiIsImQiOnsibSI6NCwibCI6IlVSVEdDVEFFS1ZITUxJTkUiLCJlIjoiNS0xLDEtMCwwLTQsNC04LDgtMTIsMTItMTMsMTMtOSw5LTEwLDEwLTE0LDE0LTE1LDE1LTExLDExLTcsNy02LDYtMiwyLTMsMy03LDEtNCwxLTYsMTAtMTUiLCJuIjo1fX0',
  steps: [
    // 1
    { hint: "No simple step is left. The word starts here, with T.",
      set: [[0,5]] },
    // 2
    { hint: "No simple step is left. The next letter is R.",
      set: [[1,1]] },
    // 3
    { hint: "No simple step is left. The next letter is U.",
      set: [[2,0]] },
    // 4
    { hint: "No simple step is left. The next letter is C.",
      set: [[3,4]] },
    // 5
    { hint: "No simple step is left. The next letter is K.",
      set: [[4,8]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
