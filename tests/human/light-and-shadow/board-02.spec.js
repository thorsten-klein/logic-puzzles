// Light and Shadow, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('light-and-shadow', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibGlnaHQtYW5kLXNoYWRvdyIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjAxMGwwMDAzMDBtMDBpNjIwaTAwajAwMDAifX0',
  steps: [
    // 1
    { hint: "This clue fits in only one piece.",
      add: [[1]], remove: [] },
    // 2
    { hint: "This clue fits in only one piece.",
      add: [[13]], remove: [] },
    // 3
    { hint: "This clue fits in only one piece.",
      add: [[15,16]], remove: [] },
    // 4
    { hint: "This clue fits in only one piece.",
      add: [[17]], remove: [] },
    // 5
    { hint: "This clue fits in only one piece.",
      add: [[20,21]], remove: [] },
    // 6
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[14,18,19,22,23,24]], remove: [] },
    // 7
    { hint: "Suppose the piece of the clue at A3 is A1, A2, A3, B3, C3. Then two pieces of one colour would touch. So it is not.\nThis clue fits in only one piece.",
      add: [[0,5,6,10,11]], remove: [] },
    // 8
    { hint: "Suppose the piece of the clue at D1 is D1, E1, D2, E2. Then two pieces of one colour would touch. So it is not.\nThis clue fits in only one piece.",
      add: [[2,3,4,9]], remove: [] },
    // 9
    { hint: "This clue fits in only one piece.",
      add: [[7,8,12]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
