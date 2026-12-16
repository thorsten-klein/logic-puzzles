// Spider Web, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('spider-web', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic3BpZGVyLXdlYiIsImQiOnsibSI6NiwibCI6IlBTU0VTU09BQ05ITklOU0xVVElUQk9NTURFUFNST0VMRExEUyIsImUiOiIyNC0zMCwzMC0zMSwzMS0zMiwzMi0yNiwyNi0yNywyNy0zMywzMy0zNCwzNC0yOCwyOC0yMiwyMi0yMywyMy0xNywxNy0xNiwxNi0xMCwxMC05LDktMywzLTIsMi0xLDEtNyw3LTgsOC0xNCwxNC0xNSwxNS0yMSwyMS0yMCwyMC0xOSwxOS0yNSwxOS0xMywxMy0xMiwxMi02LDYtMCwxMi0xOCwzLTQsNC01LDUtMTEsMjMtMjksMjktMzUsMC0xLDQtMTAsMTEtMTcsMTYtMjIsMjAtMjYsMjQtMjUsMjUtMjYsMjgtMjksMS04LDMtOCwxMC0xNSwxMi0xOSwxNC0yMSwxNi0yMSwxNi0yMywyMC0yNywyMS0yOCwyNi0zMywyNy0zNCIsIm4iOjd9fQ',
  steps: [
    // 1
    { hint: "From every other circle no word of 7 letters can be traced, so the word starts with this P.",
      set: [[0,0]] },
    // 2
    { hint: "From the P, the other lines lead to no word of 7 letters, so the word goes on to this O.",
      set: [[1,6]] },
    // 3
    { hint: "From the O only one line is left: to this I.",
      set: [[2,12]] },
    // 4
    { hint: "From the I, the other lines lead to no word of 7 letters, so the word goes on to this N.",
      set: [[3,13]] },
    // 5
    { hint: "From the N only one line is left: to this T.",
      set: [[4,19]] },
    // 6
    { hint: "From the T, the other lines lead to no word of 7 letters, so the word goes on to this E.",
      set: [[5,25]] },
    // 7
    { hint: "From the E, the other lines lead to no word of 7 letters, so the word goes on to this D.",
      set: [[6,24]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
