// Light and Shadow, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('light-and-shadow', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibGlnaHQtYW5kLXNoYWRvdyIsImQiOnsiciI6NiwiYyI6NiwiZyI6Im0wMDUwaTEwMDAwMGkwNDAwMDFpMGkxMDAwMDEwMGoyMHEwMSJ9fQ',
  steps: [
    // 1
    { hint: "This clue fits in only one piece.",
      add: [[5]], remove: [] },
    // 2
    { hint: "This clue fits in only one piece.",
      add: [[6]], remove: [] },
    // 3
    { hint: "This clue fits in only one piece.",
      add: [[12]], remove: [] },
    // 4
    { hint: "This clue fits in only one piece.",
      add: [[18]], remove: [] },
    // 5
    { hint: "This clue fits in only one piece.",
      add: [[19]], remove: [] },
    // 6
    { hint: "This clue fits in only one piece.",
      add: [[21]], remove: [] },
    // 7
    { hint: "This clue fits in only one piece.",
      add: [[22]], remove: [] },
    // 8
    { hint: "This clue fits in only one piece.",
      add: [[27]], remove: [] },
    // 9
    { hint: "This clue fits in only one piece.",
      add: [[24,30]], remove: [] },
    // 10
    { hint: "This clue fits in only one piece.",
      add: [[35]], remove: [] },
    // 11
    { hint: "No simple step is left. Here is one piece.",
      add: [[0,1,7,8,9]], remove: [] },
    // 12
    { hint: "No simple step is left. Here is one piece.",
      add: [[2,3,4,10,11]], remove: [] },
    // 13
    { hint: "No simple step is left. Here is one piece.",
      add: [[13,14,15,20]], remove: [] },
    // 14
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[16,17,23,26,28,29,32,33,34]], remove: [] },
    // 15
    { hint: "This clue fits in only one piece.",
      add: [[25,31]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
