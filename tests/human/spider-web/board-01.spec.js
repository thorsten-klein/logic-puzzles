// Spider Web, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('spider-web', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoic3BpZGVyLXdlYiIsImQiOnsibSI6NCwibCI6IlJSTkFWTkRJSUFVRUVSRkUiLCJlIjoiNS02LDYtMiwyLTMsMy03LDctMTEsMTEtMTUsMTUtMTQsMTQtMTMsMTMtOSw5LTEwLDktOCw4LTEyLDgtNCw0LTAsMC0xLDQtNSw2LTEwLDYtNywyLTUsMTAtMTMiLCJuIjo1fX0',
  steps: [
    // 1
    { hint: "From every other circle no word of 5 letters can be traced, so the word starts with this F.",
      set: [[0,14]] },
    // 2
    { hint: "From the F, the other lines lead to no word of 5 letters, so the word goes on to this R.",
      set: [[1,13]] },
    // 3
    { hint: "From the R, the other lines lead to no word of 5 letters, so the word goes on to this A.",
      set: [[2,9]] },
    // 4
    { hint: "From the A, the other lines lead to no word of 5 letters, so the word goes on to this U.",
      set: [[3,10]] },
    // 5
    { hint: "From the U only one line is left: to this D.",
      set: [[4,6]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
