// Light and Shadow, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('light-and-shadow', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibGlnaHQtYW5kLXNoYWRvdyIsImQiOnsiciI6NiwiYyI6NiwiZyI6ImkwaTEwMDAwMDAwMDBtMDA2MDIwNjBwMDAwMDAwMGkyMDAwayJ9fQ',
  steps: [
    // 1
    { hint: "This clue fits in only one piece.",
      add: [[0]], remove: [] },
    // 2
    { hint: "This clue fits in only one piece.",
      add: [[2]], remove: [] },
    // 3
    { hint: "This clue fits in only one piece.",
      add: [[3]], remove: [] },
    // 4
    { hint: "This clue fits in only one piece.",
      add: [[30]], remove: [] },
    // 5
    { hint: "No simple step is left. Here is one piece.",
      add: [[12,13,19,25,26]], remove: [] },
    // 6
    { hint: "This clue fits in only one piece.",
      add: [[18,24]], remove: [] },
    // 7
    { hint: "This clue fits in only one piece.",
      add: [[31,32]], remove: [] },
    // 8
    { hint: "No simple step is left. Here is one piece.",
      add: [[16,17,23,27,28,29]], remove: [] },
    // 9
    { hint: "This clue fits in only one piece.",
      add: [[33,34,35]], remove: [] },
    // 10
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[1,6,7,8,14,20]], remove: [] },
    // 11
    { hint: "This clue fits in only one piece.",
      add: [[4,5,9,10,11,15,21,22]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
