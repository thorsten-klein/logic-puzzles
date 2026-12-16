// Light and Shadow, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('light-and-shadow', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibGlnaHQtYW5kLXNoYWRvdyIsImQiOnsiciI6NiwiYyI6NiwiZyI6ImkwNDBrMDAwaTQwMGswMWowMDAxaTAybTBpMDAwMDAwNjAwMSJ9fQ',
  steps: [
    // 1
    { hint: "This clue fits in only one piece.",
      add: [[0]], remove: [] },
    // 2
    { hint: "This clue fits in only one piece.",
      add: [[8]], remove: [] },
    // 3
    { hint: "This clue fits in only one piece.",
      add: [[14]], remove: [] },
    // 4
    { hint: "This clue fits in only one piece.",
      add: [[19]], remove: [] },
    // 5
    { hint: "This clue fits in only one piece.",
      add: [[20]], remove: [] },
    // 6
    { hint: "This clue fits in only one piece.",
      add: [[25]], remove: [] },
    // 7
    { hint: "This clue fits in only one piece.",
      add: [[35]], remove: [] },
    // 8
    { hint: "Suppose the piece of the clue at E1 is E1, F1, F2. Then the clue at F4 has no piece left. So it is not.\nThis clue fits in only one piece.",
      add: [[3,4,5]], remove: [] },
    // 9
    { hint: "Suppose the piece of the clue at C1 is B1, C1, B2, B3. Then two pieces of one colour would touch. So it is not.\nThis clue fits in only one piece.",
      add: [[1,2,6,7]], remove: [] },
    // 10
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[12,13,18]], remove: [] },
    // 11
    { hint: "Suppose the piece of the clue at D3 is D3, D4. Then two pieces of one colour would touch. So it is not.\nThis clue fits in only one piece.",
      add: [[15,16]], remove: [] },
    // 12
    { hint: "This clue fits in only one piece.",
      add: [[9,10,11,17]], remove: [] },
    // 13
    { hint: "This clue fits in only one piece.",
      add: [[21,22]], remove: [] },
    // 14
    { hint: "Suppose the piece of the clue at F4 is F4, E5, F5, D6, E6. Then two pieces of one colour would touch. So it is not.\nSuppose the piece of the clue at F4 is F4, C5, D5, E5, F5. Then two pieces of one colour would touch. So it is not.\nThis clue fits in only one piece.",
      add: [[23,27,28,29,34]], remove: [] },
    // 15
    { hint: "This clue fits in only one piece.",
      add: [[24,26,30,31,32,33]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
