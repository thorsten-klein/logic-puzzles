// Bodaburokku, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('bodaburokku', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiYm9kYWJ1cm9ra3UiLCJkIjp7Im4iOjUsIm0iOiIwLDAsMCwwLDAsMiw1LDAsMCwxLDAsMCwwLDAsMCwwLDMsMCwwLDQsMCwwLDAsMCwwIiwiZCI6IjAwMTEwMDAwMDAwMDAwMTExMDAwMDAwMTAwMDAwMDAxMDAxMCJ9fQ',
  steps: [
    // 1
    { hint: "Without a dot, at most two lines meet here.",
      set: [[0,2]] },
    // 2
    { hint: "Three or four lines meet at a dot.",
      set: [[2,1]] },
    // 3
    { hint: "Three or four lines meet at a dot.",
      set: [[4,1]] },
    // 4
    { hint: "Without a dot, at most two lines meet here.",
      set: [[6,2]] },
    // 5
    { hint: "Without a dot, at most two lines meet here.",
      set: [[1,2]] },
    // 6
    { hint: "Without a dot, at most two lines meet here.",
      set: [[8,2]] },
    // 7
    { hint: "Without a dot, at most two lines meet here.",
      set: [[10,2]] },
    // 8
    { hint: "Without a dot, at most two lines meet here.",
      set: [[17,2]] },
    // 9
    { hint: "Three or four lines meet at a dot.",
      set: [[15,1],[24,1],[16,1]] },
    // 10
    { hint: "Without a dot, at most two lines meet here.",
      set: [[19,2]] },
    // 11
    { hint: "Three or four lines meet at a dot.",
      set: [[26,1]] },
    // 12
    { hint: "Without a dot, at most two lines meet here.",
      set: [[33,2],[25,2]] },
    // 13
    { hint: "Without a dot, at most two lines meet here.",
      set: [[28,2]] },
    // 14
    { hint: "Without a dot, at most two lines meet here.",
      set: [[35,2]] },
    // 15
    { hint: "Three or four lines meet at a dot.",
      set: [[36,1]] },
    // 16
    { hint: "Without a dot, at most two lines meet here.",
      set: [[37,2]] },
    // 17
    { hint: "Without a dot, at most two lines meet here.",
      set: [[38,2]] },
    // 18
    { hint: "Three or four lines meet at a dot.",
      set: [[39,1]] },
    // 19
    { hint: "Different numbers are in different regions.",
      set: [[9,1]] },
    // 20
    { hint: "Suppose B1–B2 is a cross.\nNow a wall ends in the middle of the grid without a dot. So B1–B2 is a wall.",
      set: [[3,1]] },
    // 21
    { hint: "Without a dot, at most two lines meet here.",
      set: [[11,2],[5,2]] },
    // 22
    { hint: "Three or four lines meet at a dot.",
      set: [[20,1],[12,1],[14,1]] },
    // 23
    { hint: "Without a dot, at most two lines meet here.",
      set: [[18,2]] },
    // 24
    { hint: "Suppose D1–D2 is a cross.\nNow a wall ends in the middle of the grid without a dot. So D1–D2 is a wall.",
      set: [[7,1]] },
    // 25
    { hint: "Without a dot, at most two lines meet here.",
      set: [[13,2]] },
    // 26
    { hint: "Three or four lines meet at a dot.",
      set: [[22,1]] },
    // 27
    { hint: "Suppose B3–B4 is a cross.\nNow the numbers 2 and 3 are in one region. So B3–B4 is a wall.",
      set: [[21,1]] },
    // 28
    { hint: "Without a dot, at most two lines meet here.",
      set: [[29,2],[23,2]] },
    // 29
    { hint: "Suppose A4–B4 is a cross.\nNow a wall ends in the middle of the grid without a dot. So A4–B4 is a wall.",
      set: [[27,1]] },
    // 30
    { hint: "Without a dot, at most two lines meet here.",
      set: [[30,2]] },
    // 31
    { hint: "Suppose C4–D4 is a cross.\nNow a wall ends in the middle of the grid without a dot. So C4–D4 is a wall.",
      set: [[31,1]] },
    // 32
    { hint: "Suppose C4–C5 is a wall.\nNow a wall ends in the middle of the grid without a dot. So C4–C5 is a cross.",
      set: [[32,2]] },
    // 33
    { hint: "Suppose D4–D5 is a cross.\nNow a wall ends in the middle of the grid without a dot. So D4–D5 is a wall.",
      set: [[34,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
