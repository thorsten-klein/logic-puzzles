// Rekuto, board 04 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('rekuto', 4, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoicmVrdXRvIiwiZCI6eyJyIjoxMCwiYyI6MTAsImciOiI0MjAwMDQ1MDAwMDAzNDAwMDAwMDA1MDAwNjMyMDAwMDMwMDAwMDM1NTAwMDAwNTUyNTAzMDAwMDAwMDAwMDA3MDAwMDMwMDA1MDAwMDAzMDAwMjAwMDAwNDAwNTMwMjIzMDMyIn19',
  steps: [
    // 1
    { hint: "This clue fits in only one rectangle.",
      add: [[0,0,2,0]], remove: [] },
    // 2
    { hint: "This clue fits in only one rectangle.",
      add: [[0,1,0,1]], remove: [] },
    // 3
    { hint: "This clue fits in only one rectangle.",
      add: [[2,7,2,7]], remove: [] },
    // 4
    { hint: "This clue fits in only one rectangle.",
      add: [[0,9,3,9]], remove: [] },
    // 5
    { hint: "This clue fits in only one rectangle.",
      add: [[0,6,1,8]], remove: [] },
    // 6
    { hint: "This clue fits in only one rectangle.",
      add: [[2,6,3,6]], remove: [] },
    // 7
    { hint: "This clue fits in only one rectangle.",
      add: [[4,8,4,8]], remove: [] },
    // 8
    { hint: "This clue fits in only one rectangle.",
      add: [[4,9,7,9]], remove: [] },
    // 9
    { hint: "This clue fits in only one rectangle.",
      add: [[7,7,7,8]], remove: [] },
    // 10
    { hint: "This clue fits in only one rectangle.",
      add: [[3,7,6,7]], remove: [] },
    // 11
    { hint: "This clue fits in only one rectangle.",
      add: [[2,8,3,8]], remove: [] },
    // 12
    { hint: "This clue fits in only one rectangle.",
      add: [[5,8,6,8]], remove: [] },
    // 13
    { hint: "This clue fits in only one rectangle.",
      add: [[8,2,8,2]], remove: [] },
    // 14
    { hint: "This clue fits in only one rectangle.",
      add: [[9,2,9,3]], remove: [] },
    // 15
    { hint: "This clue fits in only one rectangle.",
      add: [[9,4,9,4]], remove: [] },
    // 16
    { hint: "This clue fits in only one rectangle.",
      add: [[9,5,9,5]], remove: [] },
    // 17
    { hint: "This clue fits in only one rectangle.",
      add: [[9,7,9,8]], remove: [] },
    // 18
    { hint: "This clue fits in only one rectangle.",
      add: [[8,6,9,6]], remove: [] },
    // 19
    { hint: "This clue fits in only one rectangle.",
      add: [[8,7,8,9]], remove: [] },
    // 20
    { hint: "This clue fits in only one rectangle.",
      add: [[9,9,9,9]], remove: [] },
    // 21
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,2,1,2]], remove: [] },
    // 22
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[1,1,4,1]], remove: [] },
    // 23
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[2,2,3,2]], remove: [] },
    // 24
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[3,0,6,0]], remove: [] },
    // 25
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[7,0,9,1]], remove: [] },
    // 26
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[5,1,6,1]], remove: [] },
    // 27
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[4,2,7,2]], remove: [] },
    // 28
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[5,3,8,5]], remove: [] },
    // 29
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[4,6,7,6]], remove: [] },
    // 30
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[2,3,4,5]], remove: [] },
    // 31
    { hint: "No simple step is left. Here is one rectangle.",
      add: [[0,3,0,5]], remove: [] },
    // 32
    { hint: "This clue fits in only one rectangle.",
      add: [[1,3,1,5]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
