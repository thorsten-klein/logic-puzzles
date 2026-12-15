// Light and Shadow, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('light-and-shadow', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibGlnaHQtYW5kLXNoYWRvdyIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjBrMDAwMjAwMDVpMG4wMDAwMDAwNzAwMDEifX0',
  steps: [
    // 1
    { hint: "This clue fits in only one piece.",
      add: [[10]], remove: [] },
    // 2
    { hint: "This clue fits in only one piece.",
      add: [[24]], remove: [] },
    // 3
    { hint: "No simple step is left. Here is one piece.",
      add: [[1,2,6]], remove: [] },
    // 4
    { hint: "This clue fits in only one piece.",
      add: [[0,5]], remove: [] },
    // 5
    { hint: "No simple step is left. Here is one piece.",
      add: [[3,4,7,8,9]], remove: [] },
    // 6
    { hint: "No simple step is left. Here is one piece.",
      add: [[12,13,14,18,19,23]], remove: [] },
    // 7
    { hint: "This clue fits in only one piece.",
      add: [[11,15,16,17,20,21,22]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
