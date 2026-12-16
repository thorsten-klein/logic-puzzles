// Nawabari, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nawabari', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoibmF3YWJhcmkiLCJkIjp7InIiOjEwLCJjIjoxMCwiZyI6IjA0MDMwMDMwNTAwMDAwMDAwMDA0MDAwMDM0MDA0MDIwNDAwMDAwNDAwMDAwMDUzMDMwNTAzNTA1MDAwNDUwMDU0NTAwMDUwMDQwMDAwMTAwMDQ0NTQ0MDAwMDQ1MDUwNTAwMDQifX0',
  steps: [
    // 1
    { hint: "This clue fits in only one rectangle.",
      add: [[0,8,0,8]], remove: [] },
    // 2
    { hint: "This clue fits in only one rectangle.",
      add: [[4,5,4,5]], remove: [] },
    // 3
    { hint: "This clue fits in only one rectangle.",
      add: [[5,0,5,0]], remove: [] },
    // 4
    { hint: "This clue fits in only one rectangle.",
      add: [[5,3,5,3]], remove: [] },
    // 5
    { hint: "This clue fits in only one rectangle.",
      add: [[5,5,5,5]], remove: [] },
    // 6
    { hint: "This clue fits in only one rectangle.",
      add: [[6,0,6,0]], remove: [] },
    // 7
    { hint: "This clue fits in only one rectangle.",
      add: [[6,3,6,3]], remove: [] },
    // 8
    { hint: "This clue fits in only one rectangle.",
      add: [[6,5,6,5]], remove: [] },
    // 9
    { hint: "This clue fits in only one rectangle.",
      add: [[6,9,6,9]], remove: [] },
    // 10
    { hint: "This clue fits in only one rectangle.",
      add: [[8,2,9,2]], remove: [] },
    // 11
    { hint: "This clue fits in only one rectangle.",
      add: [[8,3,8,3]], remove: [] },
    // 12
    { hint: "This clue fits in only one rectangle.",
      add: [[9,1,9,1]], remove: [] },
    // 13
    { hint: "This clue fits in only one rectangle.",
      add: [[9,3,9,3]], remove: [] },
    // 14
    { hint: "This clue fits in only one rectangle.",
      add: [[9,5,9,5]], remove: [] },
    // 15
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,0,0,1]], remove: [] },
    // 16
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,9,1,9]], remove: [] },
    // 17
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[1,8,2,8]], remove: [] },
    // 18
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[2,9,5,9]], remove: [] },
    // 19
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[2,3,4,4]], remove: [] },
    // 20
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[1,0,4,1]], remove: [] },
    // 21
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[0,2,3,2]], remove: [] },
    // 22
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[4,2,6,2]], remove: [] },
    // 23
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[5,1,8,1]], remove: [] },
    // 24
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[5,4,6,4]], remove: [] },
    // 25
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[7,0,9,0]], remove: [] },
    // 26
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[7,9,9,9]], remove: [] },
    // 27
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[8,4,9,4]], remove: [] },
    // 28
    { hint: "Suppose the clue at I5 uses H5–I7. Then the clue at H8 has no rectangle left. So it does not.\nThis clue fits in only one rectangle.",
      add: [[4,7,5,8]], remove: [] },
    // 29
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[6,6,9,8]], remove: [] },
    // 30
    { hint: "This clue fits in only one rectangle.",
      add: [[7,5,8,5]], remove: [] },
    // 31
    { hint: "Only one clue can cover the marked cell, and only with this rectangle.",
      add: [[7,2,7,4]], remove: [] },
    // 32
    { hint: "Suppose the clue at D1 uses D1–E2. Then the clue at G5 has no rectangle left. So it does not.\nThis clue fits in only one rectangle.",
      add: [[0,3,1,5]], remove: [] },
    // 33
    { hint: "Suppose the clue at G1 uses G1–H2. Then no rectangle can cover F4. So it does not.\nSuppose the clue at G1 uses G1–H4. Then the clue at I4 has no rectangle left. So it does not.\nThis clue fits in only one rectangle.",
      add: [[0,6,2,7]], remove: [] },
    // 34
    { hint: "This clue fits in only one rectangle.",
      add: [[2,5,3,5]], remove: [] },
    // 35
    { hint: "This clue fits in only one rectangle.",
      add: [[3,6,5,6]], remove: [] },
    // 36
    { hint: "This clue fits in only one rectangle.",
      add: [[3,7,3,8]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
