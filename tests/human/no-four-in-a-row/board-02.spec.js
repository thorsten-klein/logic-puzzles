// No Four in a Row, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('no-four-in-a-row', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibm8tZm91ci1pbi1hLXJvdyIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjAxMTAyMDAwMTEwMDEyMDAwMjEwMDIyMTIwMDAwMTIyMDAyMiJ9fQ',
  steps: [
    // 1
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[16,2]] },
    // 2
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[10,1]] },
    // 3
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[7,2]] },
    // 4
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[11,2]] },
    // 5
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[26,1]] },
    // 6
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[28,1]] },
    // 7
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[27,2]] },
    // 8
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[20,1]] },
    // 9
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[14,2]] },
    // 10
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[0,1]] },
    // 11
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[3,2]] },
    // 12
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[6,2]] },
    // 13
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[15,1]] },
    // 14
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[5,2]] },
    // 15
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[25,2]] },
    // 16
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[19,1]] },
    // 17
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[33,2]] },
    // 18
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[32,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
