// Bodaburokku, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('bodaburokku', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiYm9kYWJ1cm9ra3UiLCJkIjp7Im4iOjQsIm0iOiIwLDAsMCwwLDEsMCwzLDAsMCwwLDAsMCwwLDAsMiwwIiwiZCI6IjAwMDAwMTAwMDEwMTAwMDAwMDAwMDAxMDAifX0',
  steps: [
    // 1
    { hint: "Without a dot, at most two lines meet here.",
      set: [[0,2]] },
    // 2
    { hint: "Without a dot, at most two lines meet here.",
      set: [[2,2]] },
    // 3
    { hint: "Without a dot, at most two lines meet here.",
      set: [[4,2]] },
    // 4
    { hint: "Three or four lines meet at a dot.",
      set: [[1,1]] },
    // 5
    { hint: "Three or four lines meet at a dot.",
      set: [[6,1]] },
    // 6
    { hint: "Without a dot, at most two lines meet here.",
      set: [[8,2]] },
    // 7
    { hint: "Three or four lines meet at a dot.",
      set: [[7,1],[14,1],[10,1]] },
    // 8
    { hint: "Without a dot, at most two lines meet here.",
      set: [[3,2]] },
    // 9
    { hint: "Without a dot, at most two lines meet here.",
      set: [[13,2]] },
    // 10
    { hint: "Without a dot, at most two lines meet here.",
      set: [[15,2]] },
    // 11
    { hint: "Without a dot, at most two lines meet here.",
      set: [[20,2]] },
    // 12
    { hint: "Without a dot, at most two lines meet here.",
      set: [[21,2]] },
    // 13
    { hint: "Three or four lines meet at a dot.",
      set: [[22,1]] },
    // 14
    { hint: "Without a dot, at most two lines meet here.",
      set: [[23,2]] },
    // 15
    { hint: "Suppose C2–D2 is a cross.\nNow the numbers 3 and 2 are in one region. So C2–D2 is a wall.",
      set: [[11,1]] },
    // 16
    { hint: "Without a dot, at most two lines meet here.",
      set: [[5,2]] },
    // 17
    { hint: "Suppose B2–C2 is a wall.\nNow a wall ends in the middle of the grid without a dot. So B2–C2 is a cross.",
      set: [[9,2]] },
    // 18
    { hint: "Suppose B3–B4 is a cross.\nNow a wall ends in the middle of the grid without a dot. So B3–B4 is a wall.",
      set: [[17,1]] },
    // 19
    { hint: "Without a dot, at most two lines meet here.",
      set: [[16,2],[19,2]] },
    // 20
    { hint: "Suppose C2–C3 is a cross.\nNow a wall ends in the middle of the grid without a dot. So C2–C3 is a wall.",
      set: [[12,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
