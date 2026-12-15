// Lighthouses, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('lighthouses', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibGlnaHRob3VzZXMiLCJkIjp7InIiOjYsImMiOjYsImciOiIuLi4uLjAuLi4uLi4uLi4uMC4uMi4uMC4uLi4uLi4uLi4uLi4ifX0',
  steps: [
    // 1
    { hint: "Ships never touch a lighthouse, not even at a corner.",
      set: [[4,2],[10,2],[11,2]] },
    // 2
    { hint: "This lighthouse sees no ships. Its row and column are empty.",
      set: [[0,2],[1,2],[2,2],[3,2],[17,2],[23,2],[29,2],[35,2]] },
    // 3
    { hint: "Ships never touch a lighthouse, not even at a corner.",
      set: [[9,2],[15,2],[21,2]] },
    // 4
    { hint: "This lighthouse sees no ships. Its row and column are empty.",
      set: [[12,2],[13,2],[14,2],[28,2],[34,2]] },
    // 5
    { hint: "Ships never touch a lighthouse, not even at a corner.",
      set: [[18,2],[20,2],[24,2],[25,2],[26,2]] },
    // 6
    { hint: "This lighthouse sees 2 ships, and only these cells are left.",
      set: [[7,1],[31,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
