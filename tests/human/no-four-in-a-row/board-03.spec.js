// No Four in a Row, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('no-four-in-a-row', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoibm8tZm91ci1pbi1hLXJvdyIsImQiOnsiciI6OCwiYyI6OCwiZyI6IjAwMDEwMDEwMTAwMjAyMTAxMjEwMjAyMTAwMDAwMjAwMTAwMDIwMDEyMjAwMjIwMDEyMTAxMDIwMjIwMjExMDAifX0',
  steps: [
    // 1
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[2,1]] },
    // 2
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[24,2]] },
    // 3
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[38,1]] },
    // 4
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[15,1]] },
    // 5
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[31,2]] },
    // 6
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[4,1]] },
    // 7
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[1,2]] },
    // 8
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[5,2]] },
    // 9
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[21,1]] },
    // 10
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[28,1]] },
    // 11
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[7,2]] },
    // 12
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[35,2]] },
    // 13
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[26,1]] },
    // 14
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[10,2]] },
    // 15
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[12,1]] },
    // 16
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[30,2]] },
    // 17
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[43,1]] },
    // 18
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[27,1]] },
    // 19
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[25,2]] },
    // 20
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[9,1]] },
    // 21
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[0,2]] },
    // 22
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[33,1]] },
    // 23
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[19,2]] },
    // 24
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[34,2]] },
    // 25
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[37,1]] },
    // 26
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[42,1]] },
    // 27
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[51,2]] },
    // 28
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[63,1]] },
    // 29
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[58,1]] },
    // 30
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[62,2]] },
    // 31
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[53,1]] },
    // 32
    { hint: "Four Xs may not line up. This cell must be O.",
      set: [[46,2]] },
    // 33
    { hint: "Four Os may not line up. This cell must be X.",
      set: [[47,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
