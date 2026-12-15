// Area Division, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('area-division', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiYXJlYS1kaXZpc2lvbiIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjAwMDAxMDAxMDAwMDExMDAwMDAwMTAwMDAiLCJ4IjoiNTIzMzE0MjE0NTU1MTEyMzMyMjQxNDM0NSJ9fQ',
  steps: [
    // 1
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[5,6,10,15,20]], remove: [] },
    // 2
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[0,1,2,7,8]], remove: [] },
    // 3
    { hint: "This clue fits in only one piece.",
      add: [[3,4,9,14,19]], remove: [] },
    // 4
    { hint: "This clue fits in only one piece.",
      add: [[13,18,22,23,24]], remove: [] },
    // 5
    { hint: "This clue fits in only one piece.",
      add: [[11,12,16,17,21]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
