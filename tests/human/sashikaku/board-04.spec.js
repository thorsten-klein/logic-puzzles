// Sashikaku, board 04 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sashikaku', 4, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoic2FzaGlrYWt1IiwiZCI6eyJyIjo4LCJjIjo4LCJnIjoiMTAwMDAwMDAwMTAzMzAwMDQzMDAwMDAwMDAwMzAwMTIwMDAwMDAwMDAwMDAxMjMwMjAxMjIwMDAxMjEwMDEwNCJ9fQ',
  steps: [
    // 1
    { hint: "This clue fits in only one rectangle.",
      add: [[0,0,0,0]], remove: [] },
    // 2
    { hint: "This clue fits in only one rectangle.",
      add: [[0,3,2,3]], remove: [] },
    // 3
    { hint: "This clue fits in only one rectangle.",
      add: [[7,0,7,0]], remove: [] },
    // 4
    { hint: "This clue fits in only one rectangle.",
      add: [[6,1,7,1]], remove: [] },
    // 5
    { hint: "This clue fits in only one rectangle.",
      add: [[5,0,6,0]], remove: [] },
    // 6
    { hint: "This clue fits in only one rectangle.",
      add: [[1,0,4,0]], remove: [] },
    // 7
    { hint: "This clue fits in only one rectangle.",
      add: [[6,2,6,2]], remove: [] },
    // 8
    { hint: "This clue fits in only one rectangle.",
      add: [[7,2,7,2]], remove: [] },
    // 9
    { hint: "This clue fits in only one rectangle.",
      add: [[4,7,7,7]], remove: [] },
    // 10
    { hint: "This clue fits in only one rectangle.",
      add: [[2,7,3,7]], remove: [] },
    // 11
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,1,1,2]], remove: [] },
    // 12
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,4,1,7]], remove: [] },
    // 13
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[2,1,5,2]], remove: [] },
    // 14
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[2,4,4,6]], remove: [] },
    // 15
    { hint: "This clue fits in only one rectangle.",
      add: [[3,3,5,3]], remove: [] },
    // 16
    { hint: "This clue fits in only one rectangle.",
      add: [[5,4,5,4]], remove: [] },
    // 17
    { hint: "This clue fits in only one rectangle.",
      add: [[5,5,6,5]], remove: [] },
    // 18
    { hint: "This clue fits in only one rectangle.",
      add: [[5,6,7,6]], remove: [] },
    // 19
    { hint: "This clue fits in only one rectangle.",
      add: [[6,3,7,3]], remove: [] },
    // 20
    { hint: "This clue fits in only one rectangle.",
      add: [[6,4,7,4]], remove: [] },
    // 21
    { hint: "This clue fits in only one rectangle.",
      add: [[7,5,7,5]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
