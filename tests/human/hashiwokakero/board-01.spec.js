// Hashiwokakero, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hashiwokakero', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiaGFzaGl3b2tha2VybyIsImQiOnsiciI6NSwiYyI6NSwiaSI6IjAuMywxMC40LDEzLjEsMjAuMSw0LjIsMjQuMSJ9fQ',
  steps: [
    // 1
    { hint: "This 3 can only reach its number if these bridges are built.",
      set: [[0,1],[1,1]] },
    // 2
    { hint: "This 1 can only reach its number if these bridges are built.",
      set: [[2,1]] },
    // 3
    { hint: "This 4 can only reach its number if these bridges are built.",
      set: [[3,1]] },
    // 4
    { hint: "This 4 needs every bridge it can still get.",
      set: [[1,2]] },
    // 5
    { hint: "This 2 can only reach its number if these bridges are built.",
      set: [[5,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
