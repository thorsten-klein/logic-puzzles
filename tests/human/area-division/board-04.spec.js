// Area Division, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('area-division', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiYXJlYS1kaXZpc2lvbiIsImQiOnsiciI6NywiYyI6NywiZyI6IjAwMDAwMDAwMTAwMDAwMDAwMDAwMDEwMDAwMTAwMTAwMDEwMDAwMDAwMDEwMDAxMDAiLCJ4IjoiNzYyMzI1MzcxNDU0MzI1MjM2NTY3MTYyNDcxNDIxNzM2MTU1MzQ1NzM2MTc0NjEyNCJ9fQ',
  steps: [
    // 1
    { hint: "No simple step is left. Here is one piece.",
      add: [[0,1,2,3,8,9,10]], remove: [] },
    // 2
    { hint: "No simple step is left. Here is one piece.",
      add: [[7,14,15,16,17,21,24]], remove: [] },
    // 3
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[5,6,13,19,20,26,27]], remove: [] },
    // 4
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[4,11,12,18,25,32,33]], remove: [] },
    // 5
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[34,39,40,41,46,47,48]], remove: [] },
    // 6
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[28,35,36,42,43,44,45]], remove: [] },
    // 7
    { hint: "This clue fits in only one piece.",
      add: [[22,23,29,30,31,37,38]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
