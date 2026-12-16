// Spider Web, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('spider-web', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic3BpZGVyLXdlYiIsImQiOnsibSI6NiwibCI6IlROUkhJQUxVTkFPUEFDSERBVExXTlJFSVRPUllUSUZJRE9TTiIsImUiOiIyMi0xNiwxNi0xNywxNy0xMSwxMS0xMCwxMC05LDktMTUsMTUtMTQsMTQtMjAsMjAtMTksMTktMjUsMjUtMzEsMzEtMzIsMzItMzMsMzMtMjcsMjctMjgsMjgtMjksMjktMjMsMjktMzUsMzUtMzQsMjctMjEsMjctMjYsMzEtMzAsMzAtMjQsMjQtMTgsMTgtMTIsMTItMTMsMTMtNyw3LTYsNi0wLDAtMSwxLTIsMi04LDItMywzLTQsNC01LDEtNyw2LTEyLDctOCwxMy0xNCwxNS0xNiwyMC0yNiwyMi0yOCwyMi0yMywyNi0zMiwyOC0zNCwxLTYsMi03LDMtOCwzLTEwLDYtMTMsOS0xNiwxNi0yMywyMi0yNywyNS0zMCIsIm4iOjd9fQ',
  steps: [
    // 1
    { hint: "From every other circle no word of 7 letters can be traced, so the word starts with this I.",
      set: [[0,29]] },
    // 2
    { hint: "From the I, the other lines lead to no word of 7 letters, so the word goes on to this N.",
      set: [[1,35]] },
    // 3
    { hint: "From the N only one line is left: to this S.",
      set: [[2,34]] },
    // 4
    { hint: "From the S only one line is left: to this T.",
      set: [[3,28]] },
    // 5
    { hint: "From the T, the other lines lead to no word of 7 letters, so the word goes on to this E.",
      set: [[4,22]] },
    // 6
    { hint: "From the E, the other lines lead to no word of 7 letters, so the word goes on to this A.",
      set: [[5,16]] },
    // 7
    { hint: "From the A, the other lines lead to no word of 7 letters, so the word goes on to this D.",
      set: [[6,15]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
