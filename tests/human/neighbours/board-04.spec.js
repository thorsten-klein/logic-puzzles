// Neighbours, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('neighbours', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibmVpZ2hib3VycyIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjAwMDAwMDM1MDAwejAwMDAwMDUwMDAwMHowMDcwNHowMDQwMCJ9fQ',
  steps: [
    // 1
    { hint: "This clue fits in only one piece.",
      add: [[26,30,31,32]], remove: [] },
    // 2
    { hint: "This clue fits in only one piece.",
      add: [[12,13,14,18]], remove: [] },
    // 3
    { hint: "This clue fits in only one piece.",
      add: [[0,1,2,6]], remove: [] },
    // 4
    { hint: "This clue fits in only one piece.",
      add: [[19,20,24,25]], remove: [] },
    // 5
    { hint: "Suppose the piece of the clue at B2 is B2, C2, D2, D3. Then the clue at D6 has no piece left. So it is not.\nSuppose the piece of the clue at B2 is B2, C2, D2, E2. Then a piece would have the wrong number of neighbours. So it is not.\nThis clue fits in only one piece.",
      add: [[3,7,8,9]], remove: [] },
    // 6
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[4,5,10,11]], remove: [] },
    // 7
    { hint: "Suppose the piece of the clue at D6 is E4, E5, D6, E6. Then a piece would have the wrong number of neighbours. So it is not.\nThis clue fits in only one piece.",
      add: [[28,33,34,35]], remove: [] },
    // 8
    { hint: "Suppose the piece of the clue at D5 is D3, E3, D4, D5. Then a piece would have the wrong number of neighbours. So it is not.\nThis clue fits in only one piece.",
      add: [[15,21,22,27]], remove: [] },
    // 9
    { hint: "This clue fits in only one piece.",
      add: [[16,17,23,29]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
