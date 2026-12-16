// Chocona, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('chocona', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiY2hvY29uYSIsImQiOnsiciI6NCwiYyI6NCwiZyI6IjAwMDAwMDAwMDEwMjAyMDIwMTAyMDIwMjAxMDIwMjAyIiwibiI6IjAsMCw5In19',
  steps: [
    // 1
    { hint: "This room already has its 0 shaded cells.",
      set: [[0,2],[1,2],[2,2],[3,2]] },
    // 2
    { hint: "This room already has its 0 shaded cells.",
      set: [[4,2],[8,2],[12,2]] },
    // 3
    { hint: "This room needs 9 shaded cells.",
      set: [[5,1],[6,1],[7,1],[9,1],[10,1],[11,1],[13,1],[14,1],[15,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
