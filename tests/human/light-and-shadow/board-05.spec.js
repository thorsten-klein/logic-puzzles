// Light and Shadow, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('light-and-shadow', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibGlnaHQtYW5kLXNoYWRvdyIsImQiOnsiciI6NywiYyI6NywiZyI6IjBpMTAwMDMwMG0wMTAwaTAwMTAwMDAwN2kxbTBrMDAxaTAzMDAwMDAwazA1azAyMDEifX0',
  steps: [
    // 1
    { hint: "This clue fits in only one piece.",
      add: [[1]], remove: [] },
    // 2
    { hint: "This clue fits in only one piece.",
      add: [[2]], remove: [] },
    // 3
    { hint: "This clue fits in only one piece.",
      add: [[11]], remove: [] },
    // 4
    { hint: "This clue fits in only one piece.",
      add: [[14]], remove: [] },
    // 5
    { hint: "This clue fits in only one piece.",
      add: [[17]], remove: [] },
    // 6
    { hint: "This clue fits in only one piece.",
      add: [[24]], remove: [] },
    // 7
    { hint: "This clue fits in only one piece.",
      add: [[25]], remove: [] },
    // 8
    { hint: "This clue fits in only one piece.",
      add: [[31]], remove: [] },
    // 9
    { hint: "This clue fits in only one piece.",
      add: [[32]], remove: [] },
    // 10
    { hint: "This clue fits in only one piece.",
      add: [[48]], remove: [] },
    // 11
    { hint: "Suppose the piece of the clue at G5 is G3, G4, G5. Then two pieces of one colour would touch. So it is not.\nThis clue fits in only one piece.",
      add: [[27,33,34]], remove: [] },
    // 12
    { hint: "Suppose the piece of the clue at C2 is D1, E1, F1, C2, D2. Then the clue at G1 has no piece left. So it is not.\nThis clue fits in only one piece.",
      add: [[3,4,9,10,16]], remove: [] },
    // 13
    { hint: "Suppose the piece of the clue at G6 is E6, F6, G6. Then two pieces of one colour would touch. So it is not.\nThis clue fits in only one piece.",
      add: [[40,41,47]], remove: [] },
    // 14
    { hint: "Suppose the piece of the clue at E7 is D7, E7. Then the clue at C7 has no piece left. So it is not.\nThis clue fits in only one piece.",
      add: [[39,46]], remove: [] },
    // 15
    { hint: "Suppose the piece of the clue at C4 is A1, A2, B2, B3, B4, C4, C5. Then two pieces of one colour would touch. So it is not.\nSuppose the piece of the clue at C4 is A1, A2, B2, B3, B4, C4, B5. Then two pieces of one colour would touch. So it is not.\nThis clue fits in only one piece.",
      add: [[0,7,8,15,21,22,23]], remove: [] },
    // 16
    { hint: "Suppose the piece of the clue at A5 is A5, B5, A6. Then two pieces of one colour would touch. So it is not.\nSuppose the piece of the clue at A5 is A5, A6, A7. Then two pieces of one colour would touch. So it is not.\nThis clue fits in only one piece.",
      add: [[28,29,30]], remove: [] },
    // 17
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[35,36,37,42,43]], remove: [] },
    // 18
    { hint: "This clue fits in only one piece.",
      add: [[38,44,45]], remove: [] },
    // 19
    { hint: "Suppose the piece of the clue at G1 is G1, G2, G3. Then two pieces of one colour would touch. So it is not.\nSuppose the piece of the clue at G1 is F1, G1, F2. Then two pieces of one colour would touch. So it is not.\nThis clue fits in only one piece.",
      add: [[5,6,13]], remove: [] },
    // 20
    { hint: "This clue fits in only one piece.",
      add: [[12,18,19,20,26]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
