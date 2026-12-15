// Area Division, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('area-division', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiYXJlYS1kaXZpc2lvbiIsImQiOnsiciI6NCwiYyI6NCwiZyI6IjAwMTExMDAwMDAxMDAwMDAiLCJ4IjoiNDMxMTEzMjIyMjEzMzQ0NCJ9fQ',
  steps: [
    // 1
    { hint: "This clue fits in only one piece.",
      add: [[0,1,2,6]], remove: [] },
    // 2
    { hint: "This clue fits in only one piece.",
      add: [[3,7,11,15]], remove: [] },
    // 3
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[4,8,12,13]], remove: [] },
    // 4
    { hint: "This clue fits in only one piece.",
      add: [[5,9,10,14]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
