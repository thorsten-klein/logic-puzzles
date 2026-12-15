// Light and Shadow, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('light-and-shadow', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoibGlnaHQtYW5kLXNoYWRvdyIsImQiOnsiciI6NCwiYyI6NCwiZyI6IjAwMDAwbTBpMDAwMDkwaTAifX0',
  steps: [
    // 1
    { hint: "This clue fits in only one piece.",
      add: [[7]], remove: [] },
    // 2
    { hint: "This clue fits in only one piece.",
      add: [[14]], remove: [] },
    // 3
    { hint: "No simple step is left. Here is one piece.",
      add: [[0,1,4,5,8]], remove: [] },
    // 4
    { hint: "This clue fits in only one piece.",
      add: [[2,3,6,9,10,11,12,13,15]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
