// Yonmasu, board 03 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yonmasu', 3, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoieW9ubWFzdSIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjEwMTAwMTEwMDAwMTAwMDAwMTAwMDAxMDEwMDAwMDAwMDAwMSJ9fQ',
  steps: [
    // 1
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[24,25,30,31]], remove: [] },
    // 2
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[6,12,18,19]], remove: [] },
    // 3
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[32,33,34,35]], remove: [] },
    // 4
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[21,22,26,27]], remove: [] },
    // 5
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[2,8,14,20]], remove: [] },
    // 6
    { hint: "This clue fits in only one piece.",
      add: [[0,1,7,13]], remove: [] },
    // 7
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[17,23,28,29]], remove: [] },
    // 8
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[10,11,15,16]], remove: [] },
    // 9
    { hint: "This clue fits in only one piece.",
      add: [[3,4,5,9]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
