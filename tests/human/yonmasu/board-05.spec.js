// Yonmasu, board 05 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yonmasu', 5, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoieW9ubWFzdSIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjAwMDAwMDAwMTEwMDAwMDAxMDAwMDAwMDAxMTEwMTAwMDExMCJ9fQ',
  steps: [
    // 1
    { hint: "This clue fits in only one piece.",
      add: [[30,31,32,33]], remove: [] },
    // 2
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[0,6,7,8]], remove: [] },
    // 3
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[1,2,3,9]], remove: [] },
    // 4
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[4,5,10,16]], remove: [] },
    // 5
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[11,17,23,29]], remove: [] },
    // 6
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[12,18,24,25]], remove: [] },
    // 7
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[13,19,20,26]], remove: [] },
    // 8
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[14,15,21,27]], remove: [] },
    // 9
    { hint: "This clue fits in only one piece.",
      add: [[22,28,34,35]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
