// Rekuto, board 05 (size 12), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('rekuto', 5, {
  size: 12,
  id: 'eyJ2IjoxLCJnIjoicmVrdXRvIiwiZCI6eyJyIjoxMiwiYyI6MTIsImciOiIwMDA1MDAwNDAwMDAwNTAwMjAzMDAwNDAyMDAwNjAyMDA2MDAwNDQ1MDAwMzAwMDQzMDAwMDAwMDQyNTAwNTAwMDA0NTAwMDAwMDAwMDUyMDAzMjMwMDYwMDAwMDAwMDAwMDAwMDAzMDA1MDAwMDAwMDQwMzUwMDAwNTQwMDAwMDAwNjA1MDI0MDAzMzIwMDAifX0',
  steps: [
    // 1
    { hint: "This clue fits in only one rectangle.",
      add: [[1,4,1,4]], remove: [] },
    // 2
    { hint: "This clue fits in only one rectangle.",
      add: [[2,0,2,0]], remove: [] },
    // 3
    { hint: "This clue fits in only one rectangle.",
      add: [[2,6,2,6]], remove: [] },
    // 4
    { hint: "This clue fits in only one rectangle.",
      add: [[2,1,4,1]], remove: [] },
    // 5
    { hint: "This clue fits in only one rectangle.",
      add: [[4,9,4,9]], remove: [] },
    // 6
    { hint: "This clue fits in only one rectangle.",
      add: [[2,10,5,10]], remove: [] },
    // 7
    { hint: "This clue fits in only one rectangle.",
      add: [[0,8,3,9]], remove: [] },
    // 8
    { hint: "This clue fits in only one rectangle.",
      add: [[0,10,1,11]], remove: [] },
    // 9
    { hint: "This clue fits in only one rectangle.",
      add: [[6,6,6,6]], remove: [] },
    // 10
    { hint: "This clue fits in only one rectangle.",
      add: [[6,10,6,10]], remove: [] },
    // 11
    { hint: "This clue fits in only one rectangle.",
      add: [[8,0,11,0]], remove: [] },
    // 12
    { hint: "This clue fits in only one rectangle.",
      add: [[11,2,11,2]], remove: [] },
    // 13
    { hint: "This clue fits in only one rectangle.",
      add: [[10,7,11,7]], remove: [] },
    // 14
    { hint: "This clue fits in only one rectangle.",
      add: [[11,8,11,8]], remove: [] },
    // 15
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,0,1,2]], remove: [] },
    // 16
    { hint: "This clue fits in only one rectangle.",
      add: [[0,3,0,6]], remove: [] },
    // 17
    { hint: "This clue fits in only one rectangle.",
      add: [[0,7,2,7]], remove: [] },
    // 18
    { hint: "This clue fits in only one rectangle.",
      add: [[1,5,1,6]], remove: [] },
    // 19
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[1,3,4,3]], remove: [] },
    // 20
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[2,2,4,2]], remove: [] },
    // 21
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[2,4,5,5]], remove: [] },
    // 22
    { hint: "This clue fits in only one rectangle.",
      add: [[3,6,5,6]], remove: [] },
    // 23
    { hint: "This clue fits in only one rectangle.",
      add: [[3,7,4,7]], remove: [] },
    // 24
    { hint: "This clue fits in only one rectangle.",
      add: [[4,8,6,8]], remove: [] },
    // 25
    { hint: "This clue fits in only one rectangle.",
      add: [[5,7,8,7]], remove: [] },
    // 26
    { hint: "This clue fits in only one rectangle.",
      add: [[9,6,9,7]], remove: [] },
    // 27
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[2,11,4,11]], remove: [] },
    // 28
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[3,0,4,0]], remove: [] },
    // 29
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[5,9,6,9]], remove: [] },
    // 30
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[5,11,6,11]], remove: [] },
    // 31
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[5,2,8,3]], remove: [] },
    // 32
    { hint: "This clue fits in only one rectangle.",
      add: [[6,4,8,5]], remove: [] },
    // 33
    { hint: "This clue fits in only one rectangle.",
      add: [[7,6,8,6]], remove: [] },
    // 34
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[5,0,7,1]], remove: [] },
    // 35
    { hint: "This clue fits in only one rectangle.",
      add: [[8,1,11,1]], remove: [] },
    // 36
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[9,2,10,3]], remove: [] },
    // 37
    { hint: "This clue fits in only one rectangle.",
      add: [[11,3,11,5]], remove: [] },
    // 38
    { hint: "This clue fits in only one rectangle.",
      add: [[9,4,10,5]], remove: [] },
    // 39
    { hint: "This clue fits in only one rectangle.",
      add: [[10,6,11,6]], remove: [] },
    // 40
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[7,8,10,8]], remove: [] },
    // 41
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[9,9,11,11]], remove: [] },
    // 42
    { hint: "This clue fits in only one rectangle.",
      add: [[7,9,8,11]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
