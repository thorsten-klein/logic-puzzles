// No Four in a Row, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('no-four-in-a-row', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibm8tZm91ci1pbi1hLXJvdyIsImQiOnsiciI6NSwiYyI6NSwiZyI6IjIwMDAyMDExMDAwMTExMDIyMDAwMjAwMDEifX0',
  steps: [
    // 1
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[18,2]] },
    // 2
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[10,2]] },
    // 3
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[5,1]] },
    // 4
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[8,2]] },
    // 5
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[14,2]] },
    // 6
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[17,1]] },
    // 7
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[2,2]] },
    // 8
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[23,2]] },
    // 9
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[22,2]] },
    // 10
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[21,1]] },
    // 11
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[9,2]] },
    // 12
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[19,1]] },
    // 13
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[1,2]] },
    // 14
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[3,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
