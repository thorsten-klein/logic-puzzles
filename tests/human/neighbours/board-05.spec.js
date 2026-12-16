// Neighbours, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('neighbours', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibmVpZ2hib3VycyIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjAwMDR6NDUwMDUwMDAwMDAwMHowMDAwMDAwMDgwMDAwMDQ0MCJ9fQ',
  steps: [
    // 1
    { hint: "This clue fits in only one piece.",
      add: [[5,11,17,23]], remove: [] },
    // 2
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[28,29,34,35]], remove: [] },
    // 3
    { hint: "Suppose the piece of the clue at E1 is E1, E2, E3, E4. Then a piece would have the wrong number of neighbours. So it is not.\nThis clue fits in only one piece.",
      add: [[4,10,15,16]], remove: [] },
    // 4
    { hint: "Suppose the piece of the clue at D6 is C4, C5, C6, D6. Then the clue at D5 has no piece left. So it is not.\nSuppose the piece of the clue at D6 is B5, C5, C6, D6. Then a piece would have the wrong number of neighbours. So it is not.\nSuppose the piece of the clue at D6 is B5, B6, C6, D6. Then a piece would have the wrong number of neighbours. So it is not.\nThis clue fits in only one piece.",
      add: [[30,31,32,33]], remove: [] },
    // 5
    { hint: "Suppose the piece of the clue at D1 is B1, C1, D1, B2. Then a piece would have the wrong number of neighbours. So it is not.\nThis clue fits in only one piece.",
      add: [[0,1,2,3]], remove: [] },
    // 6
    { hint: "Suppose the piece of the clue at A2 is A2, B2, A3, B3. Then a piece would have the wrong number of neighbours. So it is not.\nSuppose the piece of the clue at A2 is A2, B2, B3, B4. Then a piece would have the wrong number of neighbours. So it is not.\nThis clue fits in only one piece.",
      add: [[6,12,13,19]], remove: [] },
    // 7
    { hint: "This clue fits in only one piece.",
      add: [[18,24,25,26]], remove: [] },
    // 8
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[7,8,9,14]], remove: [] },
    // 9
    { hint: "This clue fits in only one piece.",
      add: [[20,21,22,27]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
