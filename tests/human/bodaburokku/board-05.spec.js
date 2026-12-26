// Bodaburokku, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('bodaburokku', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiYm9kYWJ1cm9ra3UiLCJkIjp7Im4iOjYsIm0iOiIwLDEsMCwwLDAsMCw2LDAsMCwzLDAsMCwwLDAsMiwwLDAsMCwwLDAsMCw0LDQsMCwwLDUsMCw3LDAsMCwwLDAsMCwwLDAsMCIsImQiOiIwMDAxMDAwMTExMDAwMDAwMDAwMDAwMDEwMTAwMDAxMDAwMTEwMTAwMDEwMDEwMDAwIn19',
  steps: [
    // 1
    { hint: "Without a dot, at most two lines meet here.",
      set: [[0,2]] },
    // 2
    { hint: "Without a dot, at most two lines meet here.",
      set: [[2,2]] },
    // 3
    { hint: "Three or four lines meet at a dot.",
      set: [[4,1]] },
    // 4
    { hint: "Without a dot, at most two lines meet here.",
      set: [[6,2]] },
    // 5
    { hint: "Without a dot, at most two lines meet here.",
      set: [[8,2]] },
    // 6
    { hint: "Three or four lines meet at a dot.",
      set: [[1,1]] },
    // 7
    { hint: "Three or four lines meet at a dot.",
      set: [[11,1],[3,1]] },
    // 8
    { hint: "Three or four lines meet at a dot.",
      set: [[13,1],[5,1]] },
    // 9
    { hint: "Without a dot, at most two lines meet here.",
      set: [[15,2],[7,2]] },
    // 10
    { hint: "Without a dot, at most two lines meet here.",
      set: [[10,2]] },
    // 11
    { hint: "Without a dot, at most two lines meet here.",
      set: [[12,2]] },
    // 12
    { hint: "Without a dot, at most two lines meet here.",
      set: [[21,2]] },
    // 13
    { hint: "Without a dot, at most two lines meet here.",
      set: [[23,2]] },
    // 14
    { hint: "Without a dot, at most two lines meet here.",
      set: [[32,2]] },
    // 15
    { hint: "Without a dot, at most two lines meet here.",
      set: [[34,2]] },
    // 16
    { hint: "Three or four lines meet at a dot.",
      set: [[43,1]] },
    // 17
    { hint: "Three or four lines meet at a dot.",
      set: [[45,1]] },
    // 18
    { hint: "Three or four lines meet at a dot.",
      set: [[54,1]] },
    // 19
    { hint: "Without a dot, at most two lines meet here.",
      set: [[55,2]] },
    // 20
    { hint: "Three or four lines meet at a dot.",
      set: [[56,1]] },
    // 21
    { hint: "Without a dot, at most two lines meet here.",
      set: [[57,2]] },
    // 22
    { hint: "Without a dot, at most two lines meet here.",
      set: [[58,2]] },
    // 23
    { hint: "Without a dot, at most two lines meet here.",
      set: [[59,2]] },
    // 24
    { hint: "Same numbers are in one region.",
      set: [[39,2]] },
    // 25
    { hint: "Three or four lines meet at a dot.",
      set: [[28,1],[29,1],[31,1]] },
    // 26
    { hint: "Different numbers are in different regions.",
      set: [[40,1]] },
    // 27
    { hint: "Suppose C2–C3 is a cross.\nNow the numbers 3 and 2 are in one region. So C2–C3 is a wall.",
      set: [[16,1]] },
    // 28
    { hint: "Without a dot, at most two lines meet here.",
      set: [[24,2],[14,2]] },
    // 29
    { hint: "Three or four lines meet at a dot.",
      set: [[35,1],[25,1],[27,1]] },
    // 30
    { hint: "Without a dot, at most two lines meet here.",
      set: [[26,2],[37,2]] },
    // 31
    { hint: "Suppose D2–D3 is a cross.\nNow a wall ends in the middle of the grid without a dot. So D2–D3 is a wall.",
      set: [[18,1]] },
    // 32
    { hint: "Without a dot, at most two lines meet here.",
      set: [[17,2],[20,2]] },
    // 33
    { hint: "Suppose E1–E2 is a wall.\nNow a wall ends in the middle of the grid without a dot. So E1–E2 is a cross.",
      set: [[9,2]] },
    // 34
    { hint: "Suppose E2–F2 is a wall.\nNow a wall ends in the middle of the grid without a dot. So E2–F2 is a cross.",
      set: [[19,2]] },
    // 35
    { hint: "Suppose A3–B3 is a cross.\nNow a wall ends in the middle of the grid without a dot. So A3–B3 is a wall.",
      set: [[22,1]] },
    // 36
    { hint: "Without a dot, at most two lines meet here.",
      set: [[33,2]] },
    // 37
    { hint: "Suppose E3–F3 is a wall.\nNow a wall ends in the middle of the grid without a dot. So E3–F3 is a cross.",
      set: [[30,2]] },
    // 38
    { hint: "Suppose B4–B5 is a cross.\nNow the numbers 6 and 5 are in one region. So B4–B5 is a wall.",
      set: [[36,1]] },
    // 39
    { hint: "Suppose E4–F4 is a cross.\nNow a wall ends in the middle of the grid without a dot. So E4–F4 is a wall.",
      set: [[41,1]] },
    // 40
    { hint: "Without a dot, at most two lines meet here.",
      set: [[52,2],[42,2]] },
    // 41
    { hint: "Suppose A5–B5 is a cross.\nNow a wall ends in the middle of the grid without a dot. So A5–B5 is a wall.",
      set: [[44,1]] },
    // 42
    { hint: "Without a dot, at most two lines meet here.",
      set: [[47,2]] },
    // 43
    { hint: "Three or four lines meet at a dot.",
      set: [[46,1],[49,1]] },
    // 44
    { hint: "Suppose D5–E5 is a cross.\nNow a wall ends in the middle of the grid without a dot. So D5–E5 is a wall.",
      set: [[50,1]] },
    // 45
    { hint: "Suppose E5–E6 is a cross.\nNow a wall ends in the middle of the grid without a dot. So E5–E6 is a wall.",
      set: [[53,1]] },
    // 46
    { hint: "Without a dot, at most two lines meet here.",
      set: [[51,2]] },
    // 47
    { hint: "Suppose C5–D5 is a cross.\nNow a wall ends in the middle of the grid without a dot. So C5–D5 is a wall.",
      set: [[48,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
