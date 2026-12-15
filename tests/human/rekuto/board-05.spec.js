// Rekuto, board 05 (size 12), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('rekuto', 5, {
  size: 12,
  id: 'eyJ2IjoxLCJnIjoicmVrdXRvIiwiZCI6eyJyIjoxMiwiYyI6MTIsImciOiIwMDQwMDAwMDA4MDA2MDAwMDA3MDAwMDAwMDAwMDAwMDAwMDQwMDAwMDA2MDAwMDAwMDQwMDAwMDAwNDAwMDA1MDAwNDA0MDQwNDUyMzAwMDMwMzIwNTAzMDAwMDAwMDAwMDAwMzUwMDAyNjAwMDIwMDAzNDUwMDAzMDIzMjQwMDAzMDA0MDAwMzAyMDIzMDIifX0',
  steps: [
    // 1
    { hint: "This clue fits in only one rectangle.",
      add: [[3,11,5,11]], remove: [] },
    // 2
    { hint: "This clue fits in only one rectangle.",
      add: [[5,2,8,2]], remove: [] },
    // 3
    { hint: "This clue fits in only one rectangle.",
      add: [[6,3,6,3]], remove: [] },
    // 4
    { hint: "This clue fits in only one rectangle.",
      add: [[6,11,6,11]], remove: [] },
    // 5
    { hint: "This clue fits in only one rectangle.",
      add: [[8,9,8,9]], remove: [] },
    // 6
    { hint: "This clue fits in only one rectangle.",
      add: [[9,2,9,2]], remove: [] },
    // 7
    { hint: "This clue fits in only one rectangle.",
      add: [[10,2,10,2]], remove: [] },
    // 8
    { hint: "This clue fits in only one rectangle.",
      add: [[10,4,10,4]], remove: [] },
    // 9
    { hint: "This clue fits in only one rectangle.",
      add: [[11,0,11,2]], remove: [] },
    // 10
    { hint: "This clue fits in only one rectangle.",
      add: [[11,6,11,6]], remove: [] },
    // 11
    { hint: "This clue fits in only one rectangle.",
      add: [[11,8,11,8]], remove: [] },
    // 12
    { hint: "This clue fits in only one rectangle.",
      add: [[11,9,11,10]], remove: [] },
    // 13
    { hint: "This clue fits in only one rectangle.",
      add: [[7,10,10,11]], remove: [] },
    // 14
    { hint: "This clue fits in only one rectangle.",
      add: [[7,8,10,8]], remove: [] },
    // 15
    { hint: "This clue fits in only one rectangle.",
      add: [[9,9,10,9]], remove: [] },
    // 16
    { hint: "This clue fits in only one rectangle.",
      add: [[11,11,11,11]], remove: [] },
    // 17
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,7,3,10]], remove: [] },
    // 18
    { hint: "This clue fits in only one rectangle.",
      add: [[0,11,2,11]], remove: [] },
    // 19
    { hint: "This clue fits in only one rectangle.",
      add: [[4,8,4,10]], remove: [] },
    // 20
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,3,2,6]], remove: [] },
    // 21
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[5,0,6,1]], remove: [] },
    // 22
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[7,0,9,1]], remove: [] },
    // 23
    { hint: "This clue fits in only one rectangle.",
      add: [[10,0,10,1]], remove: [] },
    // 24
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[5,9,7,9]], remove: [] },
    // 25
    { hint: "This clue fits in only one rectangle.",
      add: [[5,10,6,10]], remove: [] },
    // 26
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[5,8,6,8]], remove: [] },
    // 27
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[4,7,6,7]], remove: [] },
    // 28
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[9,3,10,3]], remove: [] },
    // 29
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[8,4,9,4]], remove: [] },
    // 30
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[7,3,8,3]], remove: [] },
    // 31
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[6,4,7,4]], remove: [] },
    // 32
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[11,3,11,4]], remove: [] },
    // 33
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[9,5,11,5]], remove: [] },
    // 34
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[9,6,10,6]], remove: [] },
    // 35
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[7,5,8,7]], remove: [] },
    // 36
    { hint: "This clue fits in only one rectangle.",
      add: [[9,7,11,7]], remove: [] },
    // 37
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[3,5,6,6]], remove: [] },
    // 38
    { hint: "This clue fits in only one rectangle.",
      add: [[3,3,5,4]], remove: [] },
    // 39
    { hint: "No simple step is left. Here is one rectangle.",
      add: [[0,0,0,2]], remove: [] },
    // 40
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[1,0,3,2]], remove: [] },
    // 41
    { hint: "This clue fits in only one rectangle.",
      add: [[4,0,4,2]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
