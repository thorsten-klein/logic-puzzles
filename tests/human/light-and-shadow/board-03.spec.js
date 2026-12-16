// Light and Shadow, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('light-and-shadow', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibGlnaHQtYW5kLXNoYWRvdyIsImQiOnsiciI6NiwiYyI6NiwiZyI6ImowMWkxaTMwajAwMmkwMDBqMDEwNjAwMDBrMDAwbDIwaTAwMyJ9fQ',
  steps: [
    // 1
    { hint: "This clue fits in only one piece.",
      add: [[0,1]], remove: [] },
    // 2
    { hint: "This clue fits in only one piece.",
      add: [[2]], remove: [] },
    // 3
    { hint: "This clue fits in only one piece.",
      add: [[3]], remove: [] },
    // 4
    { hint: "This clue fits in only one piece.",
      add: [[4]], remove: [] },
    // 5
    { hint: "This clue fits in only one piece.",
      add: [[5]], remove: [] },
    // 6
    { hint: "This clue fits in only one piece.",
      add: [[6,7,13]], remove: [] },
    // 7
    { hint: "This clue fits in only one piece.",
      add: [[12]], remove: [] },
    // 8
    { hint: "This clue fits in only one piece.",
      add: [[18]], remove: [] },
    // 9
    { hint: "This clue fits in only one piece.",
      add: [[32]], remove: [] },
    // 10
    { hint: "Suppose the piece of the clue at C2 is C2, D2. Then two pieces of one colour would touch. So it is not.\nThis clue fits in only one piece.",
      add: [[8,14]], remove: [] },
    // 11
    { hint: "Suppose the piece of the clue at F2 is E2, F2. Then two pieces of one colour would touch. So it is not.\nThis clue fits in only one piece.",
      add: [[11,17]], remove: [] },
    // 12
    { hint: "This clue fits in only one piece.",
      add: [[33,34,35]], remove: [] },
    // 13
    { hint: "Suppose the piece of the clue at E3 is E3, E4. Then two pieces of one colour would touch. So it is not.\nThis clue fits in only one piece.",
      add: [[10,16]], remove: [] },
    // 14
    { hint: "Suppose the piece of the clue at A6 is A5, A6. Then two pieces of one colour would touch. So it is not.\nThis clue fits in only one piece.",
      add: [[30,31]], remove: [] },
    // 15
    { hint: "Suppose the piece of the clue at B5 is A5, B5, C5. Then two pieces of one colour would touch. So it is not.\nThis clue fits in only one piece.",
      add: [[19,24,25]], remove: [] },
    // 16
    { hint: "Suppose the piece of the clue at C4 is D2, D3, C4, D4, C5, D5. Then two pieces of one colour would touch. So it is not.\nSuppose the piece of the clue at C4 is D2, D3, C4, D4, E4, F4. Then two pieces of one colour would touch. So it is not.\nThis clue fits in only one piece.",
      add: [[9,15,20,21,22,26]], remove: [] },
    // 17
    { hint: "This clue fits in only one piece.",
      add: [[23,27,28,29]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
