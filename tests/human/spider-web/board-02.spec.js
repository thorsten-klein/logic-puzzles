// Spider Web, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('spider-web', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic3BpZGVyLXdlYiIsImQiOnsibSI6NSwibCI6IkVXVFRPSU5URU9HTkdMTFBFVEFJUk1BTkgiLCJlIjoiMS0wLDAtNSw1LTYsNi0xMSwxMS0xNiwxNi0yMSwyMS0yMCwyMC0xNSwxNS0xMCwyMS0yMiwyMi0xNywxNy0xOCwxOC0yMywyMy0yNCwyNC0xOSwxOS0xNCwxNC0xMywxMy0xMiwxMi03LDctOCw4LTksOS00LDQtMywzLTIsMS0yLDMtOCw4LTEzLDktMTQsMTAtMTEsMTMtMTgsMTYtMTcsMjItMjMsMS03LDUtMTEsNi0xMiw4LTEyLDEyLTE4LDE0LTE4IiwibiI6Nn19',
  steps: [
    // 1
    { hint: "From every other circle no word of 6 letters can be traced, so the word starts with this M.",
      set: [[0,21]] },
    // 2
    { hint: "From the M, the other lines lead to no word of 6 letters, so the word goes on to this A.",
      set: [[1,22]] },
    // 3
    { hint: "From the A, the other lines lead to no word of 6 letters, so the word goes on to this N.",
      set: [[2,23]] },
    // 4
    { hint: "From the N, the other lines lead to no word of 6 letters, so the word goes on to this A.",
      set: [[3,18]] },
    // 5
    { hint: "From the A, the other lines lead to no word of 6 letters, so the word goes on to this G.",
      set: [[4,12]] },
    // 6
    { hint: "From the G, the other lines lead to no word of 6 letters, so the word goes on to this E.",
      set: [[5,8]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
