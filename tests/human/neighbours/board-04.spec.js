// Neighbours, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('neighbours', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibmVpZ2hib3VycyIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjM1MDA1NDAwNTUwMDAwMDAwMDAwMDAwMDA2MDAwMDMwMDA1MCJ9fQ',
  steps: [
    // 1
    { hint: "Suppose the piece of the clue at A1 is A1, A2, A3, B3. Then a piece would have the wrong number of neighbours. So it is not.\nThis clue fits in only one piece.",
      add: [[0,6,12,18]], remove: [] },
    // 2
    { hint: "Suppose the piece of the clue at F1 is F1, F2, E3, F3. Then the clue at B5 has no piece left. So it is not.\nThis clue fits in only one piece.",
      add: [[5,11,17,23]], remove: [] },
    // 3
    { hint: "Suppose the piece of the clue at E6 is F5, D6, E6, F6. Then a piece would have the wrong number of neighbours. So it is not.\nThis clue fits in only one piece.",
      add: [[28,29,34,35]], remove: [] },
    // 4
    { hint: "Suppose the piece of the clue at B1 is B1, C1, D1, B2. Then a piece would have the wrong number of neighbours. So it is not.\nSuppose the piece of the clue at E1 is E1, E2, E3, E4. Then a piece would have the wrong number of neighbours. So it is not.\nSuppose the piece of the clue at B1 is B1, C1, B2, B3. Then a piece would have the wrong number of neighbours. So it is not.\nThis clue fits in only one piece.",
      add: [[1,7,13,19]], remove: [] },
    // 5
    { hint: "Suppose the piece of the clue at E1 is D1, E1, E2, E3. Then a piece would have the wrong number of neighbours. So it is not.\nSuppose the piece of the clue at E1 is E1, E2, E3, E4. Then a piece would have the wrong number of neighbours. So it is not.\nThis clue fits in only one piece.",
      add: [[2,3,4,10]], remove: [] },
    // 6
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[9,15,16,22]], remove: [] },
    // 7
    { hint: "This clue fits in only one piece.",
      add: [[8,14,20,21]], remove: [] },
    // 8
    { hint: "Suppose the piece of the clue at B5 is B5, C5, D5, D6. Then a piece would have the wrong number of neighbours. So it is not.\nThis clue fits in only one piece.",
      add: [[24,25,26,27]], remove: [] },
    // 9
    { hint: "This clue fits in only one piece.",
      add: [[30,31,32,33]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
