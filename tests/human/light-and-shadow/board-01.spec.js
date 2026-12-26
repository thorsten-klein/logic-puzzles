// Light and Shadow, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('light-and-shadow', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoibGlnaHQtYW5kLXNoYWRvdyIsImQiOnsiciI6NCwiYyI6NCwiZyI6ImkwMDIwMDAwaTQwMDEwMG8ifX0',
  steps: [
    // 1
    { hint: "This clue fits in only one piece.",
      add: [[0]], remove: [] },
    // 2
    { hint: "This clue fits in only one piece.",
      add: [[8]], remove: [] },
    // 3
    { hint: "This clue fits in only one piece.",
      add: [[12]], remove: [] },
    // 4
    { hint: "Suppose A2 belongs to the clue at D4. Then two pieces of one colour would touch. So it does not.\nSuppose the piece of the clue at D1 is C1, D1. Then two pieces of one colour would touch. So it is not.\nThis clue fits in only one piece.",
      add: [[3,7]], remove: [] },
    // 5
    { hint: "Suppose the piece of the clue at B3 is A2, B2, B3, B4. Then two pieces of one colour would touch. So it is not.\nThis clue fits in only one piece.",
      add: [[1,4,5,9]], remove: [] },
    // 6
    { hint: "This clue fits in only one piece.",
      add: [[2,6,10,11,13,14,15]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
