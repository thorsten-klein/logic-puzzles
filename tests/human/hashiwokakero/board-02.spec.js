// Hashiwokakero, board 02 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hashiwokakero', 2, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiaGFzaGl3b2tha2VybyIsImQiOnsiciI6NywiYyI6NywiaSI6IjQ4LjQsNDQuMywxNi41LDE0LjQsNDIuMSwzNC4zLDIwLjQsMC4yLDQuMSwzMi4xLDYuMiJ9fQ',
  steps: [
    // 1
    { hint: "This 4 needs every bridge it can still get.",
      set: [[0,2],[6,2]] },
    // 2
    { hint: "This 3 can only reach its number if these bridges are built.",
      set: [[2,1]] },
    // 3
    { hint: "This 5 needs every bridge it can still get.",
      set: [[1,2],[3,2]] },
    // 4
    { hint: "This 1 can only reach its number if these bridges are built.",
      set: [[4,1]] },
    // 5
    { hint: "This 4 can only reach its number if these bridges are built.",
      set: [[9,1]] },
    // 6
    { hint: "This 4 can only reach its number if these bridges are built.",
      set: [[13,1]] },
    // 7
    { hint: "This 2 can only reach its number if these bridges are built.",
      set: [[8,1]] },
    // 8
    { hint: "This 3 can only reach its number if these bridges are built.",
      set: [[12,1]] },
    // 9
    { hint: "This 4 needs every bridge it can still get.",
      set: [[13,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
