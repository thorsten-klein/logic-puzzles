// Lighthouses, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('lighthouses', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibGlnaHRob3VzZXMiLCJkIjp7InIiOjUsImMiOjUsImciOiIuLi4uLi4uMC4uLi4uMC4xLi4uLi4uLi4uIn19',
  steps: [
    // 1
    { hint: "Ships never touch a lighthouse, not even at a corner.",
      set: [[1,2],[2,2],[3,2],[6,2],[8,2],[11,2],[12,2]] },
    // 2
    { hint: "This lighthouse sees no ships. Its row and column are empty.",
      set: [[5,2],[9,2],[17,2],[22,2]] },
    // 3
    { hint: "Ships never touch a lighthouse, not even at a corner.",
      set: [[14,2],[18,2],[19,2]] },
    // 4
    { hint: "This lighthouse sees no ships. Its row and column are empty.",
      set: [[10,2],[23,2]] },
    // 5
    { hint: "Ships never touch a lighthouse, not even at a corner.",
      set: [[16,2],[20,2],[21,2]] },
    // 6
    { hint: "This lighthouse sees 1 ship, and only these cells are left.",
      set: [[0,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
