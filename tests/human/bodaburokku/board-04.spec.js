// Bodaburokku, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('bodaburokku', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiYm9kYWJ1cm9ra3UiLCJkIjp7Im4iOjYsIm0iOiIwLDAsMCwwLDAsMCw3LDMsMCwxLDAsMCwwLDAsMCwwLDAsNSwwLDIsMCwwLDYsMCw0LDQsMCwwLDAsMCwwLDAsMCwwLDAsMCIsImQiOiIwMTAwMDEwMDAwMDEwMDAwMTEwMDAxMTEwMDAwMDAwMDEwMTEwMDAwMDAwMDAxMDAwIn19',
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
    { hint: "Three or four lines meet at a dot.",
      set: [[8,1]] },
    // 6
    { hint: "Without a dot, at most two lines meet here.",
      set: [[1,2]] },
    // 7
    { hint: "Three or four lines meet at a dot.",
      set: [[17,1],[7,1],[9,1]] },
    // 8
    { hint: "Without a dot, at most two lines meet here.",
      set: [[19,2],[10,2]] },
    // 9
    { hint: "Without a dot, at most two lines meet here.",
      set: [[12,2]] },
    // 10
    { hint: "Without a dot, at most two lines meet here.",
      set: [[21,2]] },
    // 11
    { hint: "Three or four lines meet at a dot.",
      set: [[23,1]] },
    // 12
    { hint: "Without a dot, at most two lines meet here.",
      set: [[32,2]] },
    // 13
    { hint: "Without a dot, at most two lines meet here.",
      set: [[34,2]] },
    // 14
    { hint: "Three or four lines meet at a dot.",
      set: [[43,1]] },
    // 15
    { hint: "Three or four lines meet at a dot.",
      set: [[45,1]] },
    // 16
    { hint: "Without a dot, at most two lines meet here.",
      set: [[54,2]] },
    // 17
    { hint: "Without a dot, at most two lines meet here.",
      set: [[55,2]] },
    // 18
    { hint: "Without a dot, at most two lines meet here.",
      set: [[56,2]] },
    // 19
    { hint: "Three or four lines meet at a dot.",
      set: [[57,1]] },
    // 20
    { hint: "Without a dot, at most two lines meet here.",
      set: [[58,2]] },
    // 21
    { hint: "Without a dot, at most two lines meet here.",
      set: [[59,2]] },
    // 22
    { hint: "Different numbers are in different regions.",
      set: [[11,1]] },
    // 23
    { hint: "Without a dot, at most two lines meet here.",
      set: [[3,2]] },
    // 24
    { hint: "Different numbers are in different regions.",
      set: [[36,1]] },
    // 25
    { hint: "Same numbers are in one region.",
      set: [[44,2]] },
    // 26
    { hint: "Suppose A4–B4 is a cross.\nNow a wall ends in the middle of the grid without a dot. So A4–B4 is a wall.",
      set: [[33,1]] },
    // 27
    { hint: "Suppose E4–F4 is a cross.\nNow the numbers 5 and 6 are in one region. So E4–F4 is a wall.",
      set: [[41,1]] },
    // 28
    { hint: "Without a dot, at most two lines meet here.",
      set: [[52,2],[42,2]] },
    // 29
    { hint: "Three or four lines meet at a dot.",
      set: [[39,1],[50,1],[40,1]] },
    // 30
    { hint: "Suppose B5–B6 is a cross.\nNow a wall ends in the middle of the grid without a dot. So B5–B6 is a wall.",
      set: [[47,1]] },
    // 31
    { hint: "Suppose D5–D6 is a cross.\nNow a wall ends inside one region. So D5–D6 is a wall.",
      set: [[51,1]] },
    // 32
    { hint: "Without a dot, at most two lines meet here.",
      set: [[48,2],[49,2]] },
    // 33
    { hint: "Without a dot, at most two lines meet here.",
      set: [[53,2]] },
    // 34
    { hint: "Suppose B5–C5 is a cross.\nNow a wall ends in the middle of the grid without a dot. So B5–C5 is a wall.",
      set: [[46,1]] },
    // 35
    { hint: "Without a dot, at most two lines meet here.",
      set: [[35,2],[38,2]] },
    // 36
    { hint: "Three or four lines meet at a dot.",
      set: [[24,1],[25,1],[27,1]] },
    // 37
    { hint: "Suppose C4–D4 is a cross.\nNow a wall ends in the middle of the grid without a dot. So C4–D4 is a wall.",
      set: [[37,1]] },
    // 38
    { hint: "Without a dot, at most two lines meet here.",
      set: [[26,2],[29,2]] },
    // 39
    { hint: "Three or four lines meet at a dot.",
      set: [[15,1],[16,1],[18,1]] },
    // 40
    { hint: "Without a dot, at most two lines meet here.",
      set: [[5,2]] },
    // 41
    { hint: "Without a dot, at most two lines meet here.",
      set: [[28,2],[20,2]] },
    // 42
    { hint: "Suppose B2–C2 is a wall.\nNow a wall ends in the middle of the grid without a dot. So B2–C2 is a cross.",
      set: [[13,2]] },
    // 43
    { hint: "Three or four lines meet at a dot.",
      set: [[14,1]] },
    // 44
    { hint: "Without a dot, at most two lines meet here.",
      set: [[22,2]] },
    // 45
    { hint: "Suppose E3–F3 is a wall.\nNow a wall ends in the middle of the grid without a dot. So E3–F3 is a cross.",
      set: [[30,2]] },
    // 46
    { hint: "Suppose E3–E4 is a cross.\nNow a wall ends in the middle of the grid without a dot. So E3–E4 is a wall.",
      set: [[31,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
