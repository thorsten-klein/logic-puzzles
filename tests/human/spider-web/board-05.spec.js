// Spider Web, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('spider-web', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic3BpZGVyLXdlYiIsImQiOnsibSI6NiwibCI6IkVJRUlPVUxITkZSVFRFU09OSUVPTkhFRU5NRFlJSU9TUkFDQyIsImUiOiIyMC0xNCwxNC0xNSwxNS05LDktMTAsMTAtNCw0LTUsNS0xMSwxMS0xNywxNy0xNiwxNi0yMiwyMi0yMywyMy0yOSwyOS0yOCwyOC0yNywyNy0zMywzMy0zMiwzMi0zMSwzMS0yNSwyNS0xOSwxOS0xOCwxOC0yNCwyNC0zMCwxOC0xMiwxMi02LDYtNyw3LTEzLDctOCw4LTIsMi0zLDItMSwxLTAsMjUtMjYsMzMtMzQsMzQtMzUsMjctMjEsMC02LDMtOSw4LTksMTAtMTYsMTAtMTEsMTItMTMsMTMtMTksMTMtMTQsMjAtMjYsMjItMjgsMjgtMzQsNi0xMywxMC0xNywxMy0xOCwxMy0yMCwxNS0yMiwyNS0zMiwyOS0zNCIsIm4iOjd9fQ',
  steps: [
    // 1
    { hint: "No simple step is left. The word starts here, with R.",
      set: [[0,10]] },
    // 2
    { hint: "No simple step is left. The next letter is O.",
      set: [[1,4]] },
    // 3
    { hint: "No simple step is left. The next letter is U.",
      set: [[2,5]] },
    // 4
    { hint: "No simple step is left. The next letter is T.",
      set: [[3,11]] },
    // 5
    { hint: "No simple step is left. The next letter is I.",
      set: [[4,17]] },
    // 6
    { hint: "No simple step is left. The next letter is N.",
      set: [[5,16]] },
    // 7
    { hint: "No simple step is left. The next letter is E.",
      set: [[6,22]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
