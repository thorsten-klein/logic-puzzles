// No Four in a Row, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('no-four-in-a-row', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibm8tZm91ci1pbi1hLXJvdyIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjAwMjAyMjIwMDIwMTAwMDAwMDAwMDIwMjIwMjIwMDEwMDIwMiJ9fQ',
  steps: [
    // 1
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[3,1]] },
    // 2
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[16,1]] },
    // 3
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[15,1]] },
    // 4
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[25,1]] },
    // 5
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[20,2]] },
    // 6
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[13,1]] },
    // 7
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[14,2]] },
    // 8
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[8,1]] },
    // 9
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[18,2]] },
    // 10
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[19,1]] },
    // 11
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[12,1]] },
    // 12
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[7,2]] },
    // 13
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[0,1]] },
    // 14
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[28,1]] },
    // 15
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[31,2]] },
    // 16
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[32,1]] },
    // 17
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[22,1]] },
    // 18
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[1,2]] },
    // 19
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[29,2]] },
    // 20
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[10,2]] },
    // 21
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[34,2]] },
    // 22
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[17,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
