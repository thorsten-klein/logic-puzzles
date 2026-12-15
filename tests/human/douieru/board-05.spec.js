// Douieru, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('douieru', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiZG91aWVydSIsImQiOnsiciI6OCwiYyI6OCwiZyI6IjAwMDAyMDAxMDAwMTAwMDAwMzAwMDAxMDEwMDAyMjAwMDMwMjAwMDIwMDAwMDAwMDEwMDAwMDMwMDAxMDAxMDAifX0',
  steps: [
    // 1
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[5,13,21,29,30,31]], remove: [] },
    // 2
    { hint: "This clue fits in only one piece.",
      add: [[6,7,15]], remove: [] },
    // 3
    { hint: "This clue fits in only one piece.",
      add: [[14,22,23]], remove: [] },
    // 4
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[42,50,56,57,58]], remove: [] },
    // 5
    { hint: "This clue fits in only one piece.",
      add: [[40,48,49]], remove: [] },
    // 6
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[32,33,41]], remove: [] },
    // 7
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[45,53,61,62,63]], remove: [] },
    // 8
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[34,35,43,51,59]], remove: [] },
    // 9
    { hint: "No simple step is left. Here is one piece.",
      add: [[0,1,2,3,4,12,20]], remove: [] },
    // 10
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[8,16,24,25,26]], remove: [] },
    // 11
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[27,28,36,44,52,60]], remove: [] },
    // 12
    { hint: "This clue fits in only one piece.",
      add: [[10,11,19]], remove: [] },
    // 13
    { hint: "This clue fits in only one piece.",
      add: [[9,17,18]], remove: [] },
    // 14
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[37,38,39,47]], remove: [] },
    // 15
    { hint: "This clue fits in only one piece.",
      add: [[46,54,55]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
