// Light and Shadow, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('light-and-shadow', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibGlnaHQtYW5kLXNoYWRvdyIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjEwMTAwMDAwMWs0bTFpMTAwMDNpaTBqMDAifX0',
  steps: [
    // 1
    { hint: "This clue fits in only one piece.",
      add: [[0]], remove: [] },
    // 2
    { hint: "This clue fits in only one piece.",
      add: [[2]], remove: [] },
    // 3
    { hint: "This clue fits in only one piece.",
      add: [[8]], remove: [] },
    // 4
    { hint: "This clue fits in only one piece.",
      add: [[3,4,9]], remove: [] },
    // 5
    { hint: "This clue fits in only one piece.",
      add: [[12]], remove: [] },
    // 6
    { hint: "This clue fits in only one piece.",
      add: [[13]], remove: [] },
    // 7
    { hint: "This clue fits in only one piece.",
      add: [[14]], remove: [] },
    // 8
    { hint: "This clue fits in only one piece.",
      add: [[19]], remove: [] },
    // 9
    { hint: "This clue fits in only one piece.",
      add: [[20]], remove: [] },
    // 10
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[18,23,24]], remove: [] },
    // 11
    { hint: "Suppose the piece of the clue at C5 is B5, C5. Then two pieces of one colour would touch. So it is not.\nThis clue fits in only one piece.",
      add: [[17,22]], remove: [] },
    // 12
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[10,15,16,21]], remove: [] },
    // 13
    { hint: "This clue fits in only one piece.",
      add: [[1,5,6,7,11]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
