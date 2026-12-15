// Yonmasu, board 01 (size 2), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yonmasu', 1, {
  size: 2,
  id: 'eyJ2IjoxLCJnIjoieW9ubWFzdSIsImQiOnsiciI6NCwiYyI6NCwiZyI6IjAwMDAwMDAwMTExMDEwMDAifX0',
  steps: [
    // 1
    { hint: "This clue fits in only one piece.",
      add: [[12,13,14,15]], remove: [] },
    // 2
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[3,7,10,11]], remove: [] },
    // 3
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[2,5,6,9]], remove: [] },
    // 4
    { hint: "This clue fits in only one piece.",
      add: [[0,1,4,8]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
