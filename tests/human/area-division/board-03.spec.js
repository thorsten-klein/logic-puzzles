// Area Division, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('area-division', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiYXJlYS1kaXZpc2lvbiIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjEwMDAxMDAwMDAwMDAxMTAwMDEwMDAwMDAwMDAwMTAxMTAwMSIsIngiOiIxMjM0MTI0MjM0NDQyMTEzMzMxNDIzMzI0MzI0NDEzMTEyMjEifX0',
  steps: [
    // 1
    { hint: "This clue fits in only one piece.",
      add: [[22,28,34,35]], remove: [] },
    // 2
    { hint: "This clue fits in only one piece.",
      add: [[11,17,23,29]], remove: [] },
    // 3
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[4,5,10,16]], remove: [] },
    // 4
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[0,1,2,3]], remove: [] },
    // 5
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[6,7,8,13]], remove: [] },
    // 6
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[9,14,15,20]], remove: [] },
    // 7
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[12,18,24,30]], remove: [] },
    // 8
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[19,25,26,31]], remove: [] },
    // 9
    { hint: "This clue fits in only one piece.",
      add: [[21,27,32,33]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
