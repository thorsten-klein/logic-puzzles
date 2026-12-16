// Hashiwokakero, board 02 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hashiwokakero', 2, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiaGFzaGl3b2tha2VybyIsImQiOnsiciI6NywiYyI6NywiaSI6IjMzLjUsNS4zLDQ3LjQsNDIuMywyOC4zLDEuMyw3LjIsMzYuNCwzMS4zLDE3LjIsMzkuMiJ9fQ',
  steps: [
    // 1
    { hint: "This 5 can only reach its number if these bridges are built.",
      set: [[0,1],[1,1],[9,1]] },
    // 2
    { hint: "This 3 can only reach its number if these bridges are built.",
      set: [[5,1]] },
    // 3
    { hint: "This 4 needs every bridge it can still get.",
      set: [[0,2],[2,2]] },
    // 4
    { hint: "This 3 can only reach its number if these bridges are built.",
      set: [[4,1]] },
    // 5
    { hint: "This 3 can only reach its number if these bridges are built.",
      set: [[6,1]] },
    // 6
    { hint: "This 2 needs every bridge it can still get.",
      set: [[7,2]] },
    // 7
    { hint: "This 4 needs every bridge it can still get.",
      set: [[6,2],[8,2]] },
    // 8
    { hint: "This 3 needs every bridge it can still get.",
      set: [[1,2]] },
    // 9
    { hint: "This 3 needs every bridge it can still get.",
      set: [[10,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
