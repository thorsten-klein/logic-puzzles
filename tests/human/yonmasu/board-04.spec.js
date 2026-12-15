// Yonmasu, board 04 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yonmasu', 4, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoieW9ubWFzdSIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjAwMTAxMDAwMDAwMTAwMDAwMTAwMTAxMDAxMDAxMDAwMDEwMCJ9fQ',
  steps: [
    // 1
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[0,1,2,6]], remove: [] },
    // 2
    { hint: "No simple step is left. Here is one piece.",
      add: [[3,4,8,9]], remove: [] },
    // 3
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[5,10,11,16]], remove: [] },
    // 4
    { hint: "This clue fits in only one piece.",
      add: [[17,23,29,35]], remove: [] },
    // 5
    { hint: "No simple step is left. Here is one piece.",
      add: [[7,13,19,20]], remove: [] },
    // 6
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[12,18,24,25]], remove: [] },
    // 7
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[14,15,21,22]], remove: [] },
    // 8
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[30,31,32,33]], remove: [] },
    // 9
    { hint: "This clue fits in only one piece.",
      add: [[26,27,28,34]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
