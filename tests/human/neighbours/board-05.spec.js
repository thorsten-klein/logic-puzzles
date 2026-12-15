// Neighbours, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('neighbours', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibmVpZ2hib3VycyIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjA0MDAwMDA2MDYwMDAwMDAwMzA1NjAwMDAwMDAwMDQwNDAwNSJ9fQ',
  steps: [
    // 1
    { hint: "No simple step is left. Here is one piece.",
      add: [[0,1,2,6]], remove: [] },
    // 2
    { hint: "No simple step is left. Here is one piece.",
      add: [[7,8,13,14]], remove: [] },
    // 3
    { hint: "No simple step is left. Here is one piece.",
      add: [[3,9,10,16]], remove: [] },
    // 4
    { hint: "Only one clue can reach the marked cell, and only with this piece.",
      add: [[4,5,11,17]], remove: [] },
    // 5
    { hint: "No simple step is left. Here is one piece.",
      add: [[19,25,26,31]], remove: [] },
    // 6
    { hint: "This clue fits in only one piece.",
      add: [[12,18,24,30]], remove: [] },
    // 7
    { hint: "No simple step is left. Here is one piece.",
      add: [[15,20,21,27]], remove: [] },
    // 8
    { hint: "This clue fits in only one piece.",
      add: [[28,32,33,34]], remove: [] },
    // 9
    { hint: "This clue fits in only one piece.",
      add: [[22,23,29,35]], remove: [] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
