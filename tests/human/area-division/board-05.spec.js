// Area Division, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('area-division', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiYXJlYS1kaXZpc2lvbiIsImQiOnsiciI6OCwiYyI6OCwiZyI6IjEwMDAwMDAxMDAwMDAwMDAxMDAxMDEwMTAxMTAwMDEwMDAwMTAxMDAxMDAwMDEwMDAwMDAxMDAwMDAxMDEwMDAiLCJ4IjoiMTQzMjI0MzE0MzQ0MzMyNDEyMzEyMTQxMzExMjMyMTMyNDQxNDE0NDEzMjIzMTMyMzQyMzEyMjQzMjE0MTI0MyJ9fQ',
  steps: [
    // 1
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[40,48,49,50]], remove: [] },
    // 2
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[56,57,58,59]], remove: [] },
    // 3
    { hint: "This clue fits in only one piece.",
      add: [[60,61,62,63]], remove: [] },
    // 4
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[36,44,52,53]], remove: [] },
    // 5
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[34,35,43,51]], remove: [] },
    // 6
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[0,1,9,17]], remove: [] },
    // 7
    { hint: "This clue fits in only one piece.",
      add: [[10,18,26,27]], remove: [] },
    // 8
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[2,3,11,19]], remove: [] },
    // 9
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[8,16,24,32]], remove: [] },
    // 10
    { hint: "This clue fits in only one piece.",
      add: [[25,33,41,42]], remove: [] },
    // 11
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[12,20,21,22]], remove: [] },
    // 12
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[4,5,6,7]], remove: [] },
    // 13
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[13,14,15,23]], remove: [] },
    // 14
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[28,29,37,38]], remove: [] },
    // 15
    { hint: "This clue fits in only one piece.",
      add: [[30,31,39,47]], remove: [] },
    // 16
    { hint: "This clue fits in only one piece.",
      add: [[45,46,54,55]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
