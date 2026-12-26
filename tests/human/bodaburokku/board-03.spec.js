// Bodaburokku, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('bodaburokku', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiYm9kYWJ1cm9ra3UiLCJkIjp7Im4iOjUsIm0iOiIwLDAsNSwwLDAsMCwyLDAsMCwwLDAsMCwwLDAsMCwwLDQsMCwwLDMsMSwwLDAsMCwwIiwiZCI6IjAxMDAwMDAxMDEwMTAwMDAwMDAxMDAxMDAwMDAwMDAwMTAxMCJ9fQ',
  steps: [
    // 1
    { hint: "Three or four lines meet at a dot.",
      set: [[0,1]] },
    // 2
    { hint: "Without a dot, at most two lines meet here.",
      set: [[2,2]] },
    // 3
    { hint: "Without a dot, at most two lines meet here.",
      set: [[4,2]] },
    // 4
    { hint: "Without a dot, at most two lines meet here.",
      set: [[6,2]] },
    // 5
    { hint: "Without a dot, at most two lines meet here.",
      set: [[1,2]] },
    // 6
    { hint: "Three or four lines meet at a dot.",
      set: [[9,1],[3,1]] },
    // 7
    { hint: "Three or four lines meet at a dot.",
      set: [[13,1],[5,1],[7,1]] },
    // 8
    { hint: "Without a dot, at most two lines meet here.",
      set: [[11,2]] },
    // 9
    { hint: "Three or four lines meet at a dot.",
      set: [[8,1]] },
    // 10
    { hint: "Without a dot, at most two lines meet here.",
      set: [[15,2]] },
    // 11
    { hint: "Without a dot, at most two lines meet here.",
      set: [[10,2]] },
    // 12
    { hint: "Without a dot, at most two lines meet here.",
      set: [[17,2]] },
    // 13
    { hint: "Without a dot, at most two lines meet here.",
      set: [[19,2]] },
    // 14
    { hint: "Three or four lines meet at a dot.",
      set: [[18,1],[27,1],[21,1]] },
    // 15
    { hint: "Without a dot, at most two lines meet here.",
      set: [[12,2]] },
    // 16
    { hint: "Without a dot, at most two lines meet here.",
      set: [[26,2]] },
    // 17
    { hint: "Three or four lines meet at a dot.",
      set: [[24,1],[33,1],[25,1]] },
    // 18
    { hint: "Without a dot, at most two lines meet here.",
      set: [[28,2]] },
    // 19
    { hint: "Without a dot, at most two lines meet here.",
      set: [[35,2]] },
    // 20
    { hint: "Without a dot, at most two lines meet here.",
      set: [[36,2]] },
    // 21
    { hint: "Three or four lines meet at a dot.",
      set: [[37,1]] },
    // 22
    { hint: "Without a dot, at most two lines meet here.",
      set: [[38,2]] },
    // 23
    { hint: "Three or four lines meet at a dot.",
      set: [[39,1]] },
    // 24
    { hint: "Without a dot, at most two lines meet here.",
      set: [[34,2]] },
    // 25
    { hint: "Suppose D2–D3 is a cross.\nNow a wall ends in the middle of the grid without a dot. So D2–D3 is a wall.",
      set: [[16,1]] },
    // 26
    { hint: "Without a dot, at most two lines meet here.",
      set: [[22,2],[14,2]] },
    // 27
    { hint: "Suppose B3–C3 is a wall.\nNow a wall ends in the middle of the grid without a dot. So B3–C3 is a cross.",
      set: [[20,2]] },
    // 28
    { hint: "Suppose B4–B5 is a cross.\nNow a wall ends in the middle of the grid without a dot. So B4–B5 is a wall.",
      set: [[30,1]] },
    // 29
    { hint: "Without a dot, at most two lines meet here.",
      set: [[29,2],[32,2]] },
    // 30
    { hint: "Suppose C3–C4 is a cross.\nNow a wall ends in the middle of the grid without a dot. So C3–C4 is a wall.",
      set: [[23,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
