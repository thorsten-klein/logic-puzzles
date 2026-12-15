// Sashikaku, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sashikaku', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoic2FzaGlrYWt1IiwiZCI6eyJyIjo5LCJjIjo5LCJnIjoiMDAxMzAyNDExMDAwMDAwMDIwMDAwMDAwMDAwMDAwMDEwMDIyMzMwMjAwMjEwMDAwMDMzMDEzMTAyMzAxMDIwMTMwMDAwMzAxMTAxMDEwMDIwIn19',
  steps: [
    // 1
    { hint: "This clue fits in only one rectangle.",
      add: [[0,3,2,3]], remove: [] },
    // 2
    { hint: "This clue fits in only one rectangle.",
      add: [[0,6,3,6]], remove: [] },
    // 3
    { hint: "This clue fits in only one rectangle.",
      add: [[0,7,0,7]], remove: [] },
    // 4
    { hint: "This clue fits in only one rectangle.",
      add: [[0,8,0,8]], remove: [] },
    // 5
    { hint: "This clue fits in only one rectangle.",
      add: [[2,7,3,7]], remove: [] },
    // 6
    { hint: "This clue fits in only one rectangle.",
      add: [[1,7,1,8]], remove: [] },
    // 7
    { hint: "This clue fits in only one rectangle.",
      add: [[4,7,4,7]], remove: [] },
    // 8
    { hint: "This clue fits in only one rectangle.",
      add: [[3,5,5,5]], remove: [] },
    // 9
    { hint: "This clue fits in only one rectangle.",
      add: [[3,4,3,4]], remove: [] },
    // 10
    { hint: "This clue fits in only one rectangle.",
      add: [[4,6,5,6]], remove: [] },
    // 11
    { hint: "This clue fits in only one rectangle.",
      add: [[5,7,5,7]], remove: [] },
    // 12
    { hint: "This clue fits in only one rectangle.",
      add: [[4,8,6,8]], remove: [] },
    // 13
    { hint: "This clue fits in only one rectangle.",
      add: [[2,8,3,8]], remove: [] },
    // 14
    { hint: "This clue fits in only one rectangle.",
      add: [[7,0,7,0]], remove: [] },
    // 15
    { hint: "This clue fits in only one rectangle.",
      add: [[7,8,7,8]], remove: [] },
    // 16
    { hint: "This clue fits in only one rectangle.",
      add: [[8,0,8,0]], remove: [] },
    // 17
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,0,2,2]], remove: [] },
    // 18
    { hint: "This clue fits in only one rectangle.",
      add: [[3,0,5,0]], remove: [] },
    // 19
    { hint: "This clue fits in only one rectangle.",
      add: [[6,0,6,0]], remove: [] },
    // 20
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,4,2,5]], remove: [] },
    // 21
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[3,1,5,1]], remove: [] },
    // 22
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[3,2,5,3]], remove: [] },
    // 23
    { hint: "This clue fits in only one rectangle.",
      add: [[6,3,8,3]], remove: [] },
    // 24
    { hint: "This clue fits in only one rectangle.",
      add: [[6,1,8,1]], remove: [] },
    // 25
    { hint: "This clue fits in only one rectangle.",
      add: [[6,2,7,2]], remove: [] },
    // 26
    { hint: "This clue fits in only one rectangle.",
      add: [[8,2,8,2]], remove: [] },
    // 27
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[4,4,6,4]], remove: [] },
    // 28
    { hint: "This clue fits in only one rectangle.",
      add: [[6,5,6,5]], remove: [] },
    // 29
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[7,4,8,5]], remove: [] },
    // 30
    { hint: "This clue fits in only one rectangle.",
      add: [[6,6,8,6]], remove: [] },
    // 31
    { hint: "This clue fits in only one rectangle.",
      add: [[6,7,7,7]], remove: [] },
    // 32
    { hint: "This clue fits in only one rectangle.",
      add: [[8,7,8,8]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
