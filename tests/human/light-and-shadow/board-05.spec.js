// Light and Shadow, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('light-and-shadow', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibGlnaHQtYW5kLXNoYWRvdyIsImQiOnsiciI6NywiYyI6NywiZyI6IjAyaTIwMDAwbDAwMDAwMDAybTUwMDAwaTEwMGszMDAwMDA2MG4yajBrMDAwMDEwMDAifX0',
  steps: [
    // 1
    { hint: "This clue fits in only one piece.",
      add: [[0,1]], remove: [] },
    // 2
    { hint: "This clue fits in only one piece.",
      add: [[2]], remove: [] },
    // 3
    { hint: "This clue fits in only one piece.",
      add: [[23]], remove: [] },
    // 4
    { hint: "This clue fits in only one piece.",
      add: [[24]], remove: [] },
    // 5
    { hint: "This clue fits in only one piece.",
      add: [[45]], remove: [] },
    // 6
    { hint: "This clue fits in only one piece.",
      add: [[3,4]], remove: [] },
    // 7
    { hint: "This clue fits in only one piece.",
      add: [[6,13,18,19,20]], remove: [] },
    // 8
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[5,10,11,12,17]], remove: [] },
    // 9
    { hint: "Suppose the piece of the clue at C3 is B3, C3. Then two pieces of one colour would touch. So it is not.\nThis clue fits in only one piece.",
      add: [[9,16]], remove: [] },
    // 10
    { hint: "Suppose the piece of the clue at G4 is F4, G4, F5. Then the clue at F6 has no piece left. So it is not.\nThis clue fits in only one piece.",
      add: [[25,26,27]], remove: [] },
    // 11
    { hint: "Suppose the piece of the clue at C6 is C6, C7. Then two pieces of one colour would touch. So it is not.\nThis clue fits in only one piece.",
      add: [[30,37]], remove: [] },
    // 12
    { hint: "Suppose the piece of the clue at D6 is D6, E6. Then two pieces of one colour would touch. So it is not.\nThis clue fits in only one piece.",
      add: [[31,38]], remove: [] },
    // 13
    { hint: "Suppose the piece of the clue at B2 is A2, B2, B3, B4. Then two pieces of one colour would touch. So it is not.\nSuppose the piece of the clue at B2 is A2, B2, A3, A4. Then two pieces of one colour would touch. So it is not.\nThis clue fits in only one piece.",
      add: [[7,8,14,15]], remove: [] },
    // 14
    { hint: "Suppose the piece of the clue at A5 is A4, A5, A6. Then two pieces of one colour would touch. So it is not.\nSuppose the piece of the clue at A5 is A5, A6, A7. Then two pieces of one colour would touch. So it is not.\nThis clue fits in only one piece.",
      add: [[21,22,28]], remove: [] },
    // 15
    { hint: "This clue fits in only one piece.",
      add: [[29,35,36,42,43,44]], remove: [] },
    // 16
    { hint: "Suppose the piece of the clue at G5 is E5, F5, G5, E6, G6, E7. Then two pieces of one colour would touch. So it is not.\nSuppose the piece of the clue at G5 is G5, E6, G6, E7, F7, G7. Then two pieces of one colour would touch. So it is not.\nSuppose the piece of the clue at G5 is E5, F5, G5, E6, E7, F7. Then two pieces of one colour would touch. So it is not.\nThis clue fits in only one piece.",
      add: [[32,33,34,39,41,48]], remove: [] },
    // 17
    { hint: "This clue fits in only one piece.",
      add: [[40,46,47]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
