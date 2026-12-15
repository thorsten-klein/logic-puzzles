// Meadows, board 05 (size 12), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('meadows', 5, {
  size: 12,
  id: 'eyJ2IjoxLCJnIjoibWVhZG93cyIsImQiOnsiciI6MTIsImMiOjEyLCJnIjoiMDAwMDExMDExMTExMTAwMTEwMDExMDExMDAwMTAwMTEwMDEwMDAwMTAxMDAxMTAwMTAwMDExMDExMTExMDAxMDAwMDExMDAwMTAxMTExMDAwMDEwMDEwMDEwMTAxMDAwMDAwMDAwMTEwMTExMDAwMDAwMTEwMDExMDEwMDExMDAxMDAxMDAxMDExMTAxMDExIn19',
  steps: [
    // 1
    { hint: "This clue fits in only one rectangle.",
      add: [[0,4,0,4]], remove: [] },
    // 2
    { hint: "This clue fits in only one rectangle.",
      add: [[0,7,0,7]], remove: [] },
    // 3
    { hint: "This clue fits in only one rectangle.",
      add: [[0,8,0,8]], remove: [] },
    // 4
    { hint: "This clue fits in only one rectangle.",
      add: [[0,9,0,9]], remove: [] },
    // 5
    { hint: "This clue fits in only one rectangle.",
      add: [[0,10,0,10]], remove: [] },
    // 6
    { hint: "This clue fits in only one rectangle.",
      add: [[0,11,0,11]], remove: [] },
    // 7
    { hint: "This clue fits in only one rectangle.",
      add: [[1,7,1,7]], remove: [] },
    // 8
    { hint: "This clue fits in only one rectangle.",
      add: [[1,10,1,10]], remove: [] },
    // 9
    { hint: "This clue fits in only one rectangle.",
      add: [[1,11,1,11]], remove: [] },
    // 10
    { hint: "This clue fits in only one rectangle.",
      add: [[2,3,2,3]], remove: [] },
    // 11
    { hint: "This clue fits in only one rectangle.",
      add: [[2,7,2,7]], remove: [] },
    // 12
    { hint: "This clue fits in only one rectangle.",
      add: [[3,8,3,8]], remove: [] },
    // 13
    { hint: "This clue fits in only one rectangle.",
      add: [[3,9,3,9]], remove: [] },
    // 14
    { hint: "This clue fits in only one rectangle.",
      add: [[4,8,4,8]], remove: [] },
    // 15
    { hint: "This clue fits in only one rectangle.",
      add: [[4,9,4,9]], remove: [] },
    // 16
    { hint: "This clue fits in only one rectangle.",
      add: [[4,10,4,10]], remove: [] },
    // 17
    { hint: "This clue fits in only one rectangle.",
      add: [[4,11,4,11]], remove: [] },
    // 18
    { hint: "This clue fits in only one rectangle.",
      add: [[6,2,6,2]], remove: [] },
    // 19
    { hint: "This clue fits in only one rectangle.",
      add: [[6,3,6,3]], remove: [] },
    // 20
    { hint: "This clue fits in only one rectangle.",
      add: [[6,4,6,4]], remove: [] },
    // 21
    { hint: "This clue fits in only one rectangle.",
      add: [[8,6,8,6]], remove: [] },
    // 22
    { hint: "This clue fits in only one rectangle.",
      add: [[8,7,8,7]], remove: [] },
    // 23
    { hint: "This clue fits in only one rectangle.",
      add: [[8,10,8,10]], remove: [] },
    // 24
    { hint: "This clue fits in only one rectangle.",
      add: [[8,11,8,11]], remove: [] },
    // 25
    { hint: "This clue fits in only one rectangle.",
      add: [[9,6,9,6]], remove: [] },
    // 26
    { hint: "This clue fits in only one rectangle.",
      add: [[9,7,9,7]], remove: [] },
    // 27
    { hint: "This clue fits in only one rectangle.",
      add: [[9,11,9,11]], remove: [] },
    // 28
    { hint: "This clue fits in only one rectangle.",
      add: [[10,5,10,5]], remove: [] },
    // 29
    { hint: "This clue fits in only one rectangle.",
      add: [[10,11,10,11]], remove: [] },
    // 30
    { hint: "This clue fits in only one rectangle.",
      add: [[11,4,11,4]], remove: [] },
    // 31
    { hint: "This clue fits in only one rectangle.",
      add: [[11,5,11,5]], remove: [] },
    // 32
    { hint: "This clue fits in only one rectangle.",
      add: [[11,8,11,8]], remove: [] },
    // 33
    { hint: "This clue fits in only one rectangle.",
      add: [[11,11,11,11]], remove: [] },
    // 34
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,2,1,3]], remove: [] },
    // 35
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,0,1,1]], remove: [] },
    // 36
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,5,1,6]], remove: [] },
    // 37
    { hint: "This clue fits in only one rectangle.",
      add: [[1,4,1,4]], remove: [] },
    // 38
    { hint: "This clue fits in only one rectangle.",
      add: [[2,6,2,6]], remove: [] },
    // 39
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[1,8,2,9]], remove: [] },
    // 40
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[2,0,4,2]], remove: [] },
    // 41
    { hint: "This clue fits in only one rectangle.",
      add: [[3,3,3,3]], remove: [] },
    // 42
    { hint: "This clue fits in only one rectangle.",
      add: [[5,2,5,2]], remove: [] },
    // 43
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[2,4,3,5]], remove: [] },
    // 44
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[2,10,3,11]], remove: [] },
    // 45
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[3,6,4,7]], remove: [] },
    // 46
    { hint: "This clue fits in only one rectangle.",
      add: [[4,5,4,5]], remove: [] },
    // 47
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[4,3,5,4]], remove: [] },
    // 48
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[5,0,6,1]], remove: [] },
    // 49
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[5,5,6,6]], remove: [] },
    // 50
    { hint: "This clue fits in only one rectangle.",
      add: [[5,7,5,7]], remove: [] },
    // 51
    { hint: "This clue fits in only one rectangle.",
      add: [[7,6,7,6]], remove: [] },
    // 52
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[6,7,7,8]], remove: [] },
    // 53
    { hint: "This clue fits in only one rectangle.",
      add: [[5,8,5,8]], remove: [] },
    // 54
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[5,9,7,11]], remove: [] },
    // 55
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[7,3,9,5]], remove: [] },
    // 56
    { hint: "This clue fits in only one rectangle.",
      add: [[10,4,10,4]], remove: [] },
    // 57
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[7,0,9,2]], remove: [] },
    // 58
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[8,8,9,9]], remove: [] },
    // 59
    { hint: "This clue fits in only one rectangle.",
      add: [[9,10,9,10]], remove: [] },
    // 60
    { hint: "This clue fits in only one rectangle.",
      add: [[10,8,10,8]], remove: [] },
    // 61
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[10,0,11,1]], remove: [] },
    // 62
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[10,2,11,3]], remove: [] },
    // 63
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[10,6,11,7]], remove: [] },
    // 64
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[10,9,11,10]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
