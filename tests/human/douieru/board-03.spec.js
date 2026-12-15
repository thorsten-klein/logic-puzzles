// Douieru, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('douieru', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZG91aWVydSIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjAwMDAyMDIwMDAwMDEwMDAwMDAwMDEwMDAwMDAwMjAyMjAwMCJ9fQ',
  steps: [
    // 1
    { hint: "No simple step is left. Here is one piece.",
      add: [[1,2,3,4,10,16]], remove: [] },
    // 2
    { hint: "No simple step is left. Here is one piece.",
      add: [[0,6,7,8,9]], remove: [] },
    // 3
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[20,26,32,33,34,35]], remove: [] },
    // 4
    { hint: "No simple step is left. Here is one piece.",
      add: [[12,13,14,18,24]], remove: [] },
    // 5
    { hint: "This clue fits in only one piece.",
      add: [[19,25,30,31]], remove: [] },
    // 6
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[15,21,22]], remove: [] },
    // 7
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[5,11,17,23,27,28,29]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
