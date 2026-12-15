// Area Division, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('area-division', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiYXJlYS1kaXZpc2lvbiIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjEwMDAwMDAwMDAwMDAwMTEwMTAwMDEwMDAiLCJ4IjoiMTIzNTIyMzQ1MzQ0MjMxMTUxNDQzMTUyNSJ9fQ',
  steps: [
    // 1
    { hint: "No simple step is left. Here is one piece.",
      add: [[0,1,2,3,7]], remove: [] },
    // 2
    { hint: "No simple step is left. Here is one piece.",
      add: [[4,9,14,19,24]], remove: [] },
    // 3
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[5,6,10,15,16]], remove: [] },
    // 4
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[8,11,12,13,17]], remove: [] },
    // 5
    { hint: "This clue fits in only one piece.",
      add: [[18,20,21,22,23]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
