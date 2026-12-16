// Area Division, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('area-division', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiYXJlYS1kaXZpc2lvbiIsImQiOnsiciI6NywiYyI6NywiZyI6IjExMDAwMDAwMDAwMTAwMTAwMDAwMDAwMDAwMDAwMDAwMDAwMTAwMDAxMTAwMDAwMDAiLCJ4IjoiMTEyNDc2NTM3NjIxNzMxNjc1NDIyMzI1NjQzNzQyNTU3MjYxMzY2NDExNDc1MzU0MyJ9fQ',
  steps: [
    // 1
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[1,2,3,4,5,6,13]], remove: [] },
    // 2
    { hint: "This clue fits in only one piece.",
      add: [[0,7,8,9,10,17,18]], remove: [] },
    // 3
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[20,27,34,41,46,47,48]], remove: [] },
    // 4
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[14,15,16,21,22,23,28]], remove: [] },
    // 5
    { hint: "This clue fits in only one piece.",
      add: [[11,12,19,24,25,26,31]], remove: [] },
    // 6
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[29,30,35,36,37,42,43]], remove: [] },
    // 7
    { hint: "This clue fits in only one piece.",
      add: [[32,33,38,39,40,44,45]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
