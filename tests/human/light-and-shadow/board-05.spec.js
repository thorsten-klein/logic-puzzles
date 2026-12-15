// Light and Shadow, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('light-and-shadow', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibGlnaHQtYW5kLXNoYWRvdyIsImQiOnsiciI6NywiYyI6NywiZyI6IjAwMDAwMWkwNjAwMG4xMDAwMDMwaTAwMHAwaTAyMDAwaTAwcDUwMDAwMDAwMDAwMDUifX0',
  steps: [
    // 1
    { hint: "This clue fits in only one piece.",
      add: [[5]], remove: [] },
    // 2
    { hint: "This clue fits in only one piece.",
      add: [[6]], remove: [] },
    // 3
    { hint: "This clue fits in only one piece.",
      add: [[13]], remove: [] },
    // 4
    { hint: "This clue fits in only one piece.",
      add: [[20]], remove: [] },
    // 5
    { hint: "This clue fits in only one piece.",
      add: [[26]], remove: [] },
    // 6
    { hint: "This clue fits in only one piece.",
      add: [[32]], remove: [] },
    // 7
    { hint: "No simple step is left. Here is one piece.",
      add: [[0,7,8,9,10,16]], remove: [] },
    // 8
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[1,2,3,4,11,12]], remove: [] },
    // 9
    { hint: "No simple step is left. Here is one piece.",
      add: [[18,19,25]], remove: [] },
    // 10
    { hint: "No simple step is left. Here is one piece.",
      add: [[14,15,17,22,23,24,29,30]], remove: [] },
    // 11
    { hint: "This clue fits in only one piece.",
      add: [[21,28]], remove: [] },
    // 12
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[27,33,34,41,48]], remove: [] },
    // 13
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[35,40,42,43,44,45,46,47]], remove: [] },
    // 14
    { hint: "This clue fits in only one piece.",
      add: [[31,36,37,38,39]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
