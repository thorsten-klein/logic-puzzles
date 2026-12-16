// Douieru, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('douieru', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiZG91aWVydSIsImQiOnsiciI6NywiYyI6NywiZyI6IjAwMjAwMDEwMDAwMDIwMDIwMDAwMDAyMDAwMDAwMDAwMjEwMjAwMDAwMDAwMDIwMDIifX0',
  steps: [
    // 1
    { hint: "This clue fits in only one piece.",
      add: [[38,42,43,44,45]], remove: [] },
    // 2
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[33,34,40]], remove: [] },
    // 3
    { hint: "This clue fits in only one piece.",
      add: [[41,46,47,48]], remove: [] },
    // 4
    { hint: "This clue fits in only one piece.",
      add: [[10,11,12,19]], remove: [] },
    // 5
    { hint: "This clue fits in only one piece.",
      add: [[0,1,2,9]], remove: [] },
    // 6
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[3,4,5,6,13,20,27]], remove: [] },
    // 7
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[7,14,21,28,35,36,37]], remove: [] },
    // 8
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[22,23,24,25,26,29]], remove: [] },
    // 9
    { hint: "This clue fits in only one piece.",
      add: [[30,31,32,39]], remove: [] },
    // 10
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[8,15,16,17,18]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
