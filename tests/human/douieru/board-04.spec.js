// Douieru, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('douieru', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiZG91aWVydSIsImQiOnsiciI6NywiYyI6NywiZyI6IjAyMDAwMDIwMDIwMDAwMDAwMDAwMjAwMDAwMTAxMDAwMDAwMDAwMjAwMDIwMDAyMDAifX0',
  steps: [
    // 1
    { hint: "No simple step is left. Here is one piece.",
      add: [[0,1,8,15,22]], remove: [] },
    // 2
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[7,14,21,28,29,30,31]], remove: [] },
    // 3
    { hint: "No simple step is left. Here is one piece.",
      add: [[2,3,4,5,6,13]], remove: [] },
    // 4
    { hint: "No simple step is left. Here is one piece.",
      add: [[9,10,11,12,16,23]], remove: [] },
    // 5
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[24,25,26,33,40]], remove: [] },
    // 6
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[17,18,19,20,27,34,41,48]], remove: [] },
    // 7
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[32,39,46,47]], remove: [] },
    // 8
    { hint: "No simple step is left. Here is one piece.",
      add: [[36,37,38,45]], remove: [] },
    // 9
    { hint: "This clue fits in only one piece.",
      add: [[35,42,43,44]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
