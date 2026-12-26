// Light and Shadow, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('light-and-shadow', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibGlnaHQtYW5kLXNoYWRvdyIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjFpMWk2aWkxaTAwMDFpMDBrMDAxbDA1MDBsMDAwMDEwMjAwMCIsInByZXNldCI6W1sxNiwxNywyM11dfX0',
  steps: [
    // 1
    { hint: "This clue fits in only one piece.",
      add: [[0]], remove: [] },
    // 2
    { hint: "This clue fits in only one piece.",
      add: [[1]], remove: [] },
    // 3
    { hint: "This clue fits in only one piece.",
      add: [[2]], remove: [] },
    // 4
    { hint: "This clue fits in only one piece.",
      add: [[3]], remove: [] },
    // 5
    { hint: "This clue fits in only one piece.",
      add: [[5]], remove: [] },
    // 6
    { hint: "This clue fits in only one piece.",
      add: [[6]], remove: [] },
    // 7
    { hint: "This clue fits in only one piece.",
      add: [[7]], remove: [] },
    // 8
    { hint: "This clue fits in only one piece.",
      add: [[8]], remove: [] },
    // 9
    { hint: "This clue fits in only one piece.",
      add: [[12]], remove: [] },
    // 10
    { hint: "This clue fits in only one piece.",
      add: [[13]], remove: [] },
    // 11
    { hint: "This clue fits in only one piece.",
      add: [[19]], remove: [] },
    // 12
    { hint: "This clue fits in only one piece.",
      add: [[30]], remove: [] },
    // 13
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[22,28,29,34,35]], remove: [] },
    // 14
    { hint: "Suppose the piece of the clue at E1 is E1, D2, E2, F2, D3, D4. Then two pieces of one colour would touch. So it is not.\nThis clue fits in only one piece.",
      add: [[4,9,10,11,14,15]], remove: [] },
    // 15
    { hint: "Suppose the piece of the clue at C4 is C4, D4, C5, D5. Then two pieces of one colour would touch. So it is not.\nThis clue fits in only one piece.",
      add: [[20,21,27,33]], remove: [] },
    // 16
    { hint: "Suppose the piece of the clue at B5 is A4, A5, B5, C5. Then two pieces of one colour would touch. So it is not.\nThis clue fits in only one piece.",
      add: [[18,24,25,31]], remove: [] },
    // 17
    { hint: "This clue fits in only one piece.",
      add: [[26,32]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
