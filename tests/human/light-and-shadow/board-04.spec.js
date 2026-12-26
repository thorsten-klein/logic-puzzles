// Light and Shadow, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('light-and-shadow', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibGlnaHQtYW5kLXNoYWRvdyIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjFrMDBpMTAxMDA2aWswMDAwMDQwMGowaTBsMDEwMTEwMWwwMCJ9fQ',
  steps: [
    // 1
    { hint: "This clue fits in only one piece.",
      add: [[0]], remove: [] },
    // 2
    { hint: "This clue fits in only one piece.",
      add: [[4]], remove: [] },
    // 3
    { hint: "This clue fits in only one piece.",
      add: [[5]], remove: [] },
    // 4
    { hint: "This clue fits in only one piece.",
      add: [[7]], remove: [] },
    // 5
    { hint: "This clue fits in only one piece.",
      add: [[11]], remove: [] },
    // 6
    { hint: "This clue fits in only one piece.",
      add: [[23]], remove: [] },
    // 7
    { hint: "This clue fits in only one piece.",
      add: [[27]], remove: [] },
    // 8
    { hint: "This clue fits in only one piece.",
      add: [[29]], remove: [] },
    // 9
    { hint: "This clue fits in only one piece.",
      add: [[30]], remove: [] },
    // 10
    { hint: "This clue fits in only one piece.",
      add: [[32]], remove: [] },
    // 11
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[6,12,13]], remove: [] },
    // 12
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[28,33,34,35]], remove: [] },
    // 13
    { hint: "This clue fits in only one piece.",
      add: [[24,25,26,31]], remove: [] },
    // 14
    { hint: "This clue fits in only one piece.",
      add: [[14,18,19,20]], remove: [] },
    // 15
    { hint: "Suppose the piece of the clue at B1 is B1, C1, D1. Then two pieces of one colour would touch. So it is not.\nThis clue fits in only one piece.",
      add: [[1,2,8]], remove: [] },
    // 16
    { hint: "Suppose the piece of the clue at E2 is D1, D2, E2, D3, E3, F3. Then two pieces of one colour would touch. So it is not.\nThis clue fits in only one piece.",
      add: [[3,9,10,16,17,22]], remove: [] },
    // 17
    { hint: "This clue fits in only one piece.",
      add: [[15,21]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
