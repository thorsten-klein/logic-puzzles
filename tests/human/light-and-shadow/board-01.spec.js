// Light and Shadow, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('light-and-shadow', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoibGlnaHQtYW5kLXNoYWRvdyIsImQiOnsiciI6NCwiYyI6NCwiZyI6ImkxbzExMDAwMDAxMDAyaTEifX0',
  steps: [
    // 1
    { hint: "This clue fits in only one piece.",
      add: [[0]], remove: [] },
    // 2
    { hint: "This clue fits in only one piece.",
      add: [[1]], remove: [] },
    // 3
    { hint: "This clue fits in only one piece.",
      add: [[3]], remove: [] },
    // 4
    { hint: "This clue fits in only one piece.",
      add: [[4]], remove: [] },
    // 5
    { hint: "This clue fits in only one piece.",
      add: [[10]], remove: [] },
    // 6
    { hint: "This clue fits in only one piece.",
      add: [[14]], remove: [] },
    // 7
    { hint: "This clue fits in only one piece.",
      add: [[15]], remove: [] },
    // 8
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[2,5,6,7,8,9,11]], remove: [] },
    // 9
    { hint: "This clue fits in only one piece.",
      add: [[12,13]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
