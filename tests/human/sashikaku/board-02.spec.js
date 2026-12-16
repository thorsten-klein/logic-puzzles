// Sashikaku, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sashikaku', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic2FzaGlrYWt1IiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMjAwMDAwMDAwMDAxMDA0MjIwMjAxMTEwMSJ9fQ',
  steps: [
    // 1
    { hint: "This clue fits in only one rectangle.",
      add: [[0,4,3,4]], remove: [] },
    // 2
    { hint: "This clue fits in only one rectangle.",
      add: [[2,0,3,0]], remove: [] },
    // 3
    { hint: "This clue fits in only one rectangle.",
      add: [[3,1,3,2]], remove: [] },
    // 4
    { hint: "This clue fits in only one rectangle.",
      add: [[4,0,4,0]], remove: [] },
    // 5
    { hint: "This clue fits in only one rectangle.",
      add: [[4,1,4,1]], remove: [] },
    // 6
    { hint: "This clue fits in only one rectangle.",
      add: [[4,2,4,2]], remove: [] },
    // 7
    { hint: "This clue fits in only one rectangle.",
      add: [[4,4,4,4]], remove: [] },
    // 8
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,1,2,3]], remove: [] },
    // 9
    { hint: "This clue fits in only one rectangle.",
      add: [[0,0,1,0]], remove: [] },
    // 10
    { hint: "This clue fits in only one rectangle.",
      add: [[3,3,4,3]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
