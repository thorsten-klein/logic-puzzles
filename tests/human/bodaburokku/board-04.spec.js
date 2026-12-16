// Bodaburokku, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('bodaburokku', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiYm9kYWJ1cm9ra3UiLCJkIjp7Im4iOjYsIm0iOiIwLDAsMCwwLDAsMCwwLDUsMCwwLDQsMCwzLDAsMCwxLDAsMCwwLDYsMywwLDAsMCwwLDAsMCwwLDAsMiwwLDAsMCwwLDcsMCIsImQiOiIwMDEwMTAwMTAwMDAwMDAwMTAwMDEwMDAwMDAxMTAwMTAxMDAwMDAwMDEwMDEwMDAwIn19',
  steps: [
    // 1
    { hint: "Without a dot, at most two lines meet here.",
      set: [[0,2]] },
    // 2
    { hint: "Three or four lines meet at a dot.",
      set: [[2,1]] },
    // 3
    { hint: "Without a dot, at most two lines meet here.",
      set: [[4,2]] },
    // 4
    { hint: "Three or four lines meet at a dot.",
      set: [[6,1]] },
    // 5
    { hint: "Without a dot, at most two lines meet here.",
      set: [[8,2]] },
    // 6
    { hint: "Three or four lines meet at a dot.",
      set: [[1,1]] },
    // 7
    { hint: "Without a dot, at most two lines meet here.",
      set: [[10,2]] },
    // 8
    { hint: "Without a dot, at most two lines meet here.",
      set: [[12,2]] },
    // 9
    { hint: "Three or four lines meet at a dot.",
      set: [[21,1]] },
    // 10
    { hint: "Without a dot, at most two lines meet here.",
      set: [[23,2]] },
    // 11
    { hint: "Three or four lines meet at a dot.",
      set: [[32,1]] },
    // 12
    { hint: "Three or four lines meet at a dot.",
      set: [[34,1]] },
    // 13
    { hint: "Without a dot, at most two lines meet here.",
      set: [[43,2]] },
    // 14
    { hint: "Three or four lines meet at a dot.",
      set: [[41,1],[52,1],[42,1]] },
    // 15
    { hint: "Without a dot, at most two lines meet here.",
      set: [[30,2],[31,2]] },
    // 16
    { hint: "Without a dot, at most two lines meet here.",
      set: [[45,2]] },
    // 17
    { hint: "Three or four lines meet at a dot.",
      set: [[54,1]] },
    // 18
    { hint: "Without a dot, at most two lines meet here.",
      set: [[59,2],[53,2]] },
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
    { hint: "Different numbers are in different regions.",
      set: [[35,1]] },
    // 24
    { hint: "Suppose A2–B2 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2–B2 must be a wall.",
      set: [[11,1]] },
    // 25
    { hint: "Without a dot, at most two lines meet here.",
      set: [[3,2]] },
    // 26
    { hint: "Suppose A4–B4 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4–B4 must be a wall.",
      set: [[33,1]] },
    // 27
    { hint: "Without a dot, at most two lines meet here.",
      set: [[44,2],[36,2]] },
    // 28
    { hint: "Suppose B5–B6 is a wall.\nThen B5–C5 and C5–C6 are crosses, since without a dot, at most two lines meet here.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5–B6 must be a cross.",
      set: [[47,2]] },
    // 29
    { hint: "Suppose B2–C2 is a cross.\nThen B3–C3, B2–B3 and C2–C3 are walls, since three or four lines meet at a dot.\nThen B3–B4, C3–C4 and A3–B3 are crosses, since without a dot, at most two lines meet here.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2–C2 must be a wall.",
      set: [[13,1]] },
    // 30
    { hint: "Without a dot, at most two lines meet here.",
      set: [[5,2]] },
    // 31
    { hint: "Suppose B2–B3 is a cross.\nThen B3–C3 and C2–C3 are walls, since three or four lines meet at a dot.\nThen B3–B4 and C3–C4 are crosses, since without a dot, at most two lines meet here.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2–B3 must be a wall.",
      set: [[14,1]] },
    // 32
    { hint: "Without a dot, at most two lines meet here.",
      set: [[22,2]] },
    // 33
    { hint: "Suppose B3–B4 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3–B4 must be a wall.",
      set: [[25,1]] },
    // 34
    { hint: "Without a dot, at most two lines meet here.",
      set: [[24,2],[27,2]] },
    // 35
    { hint: "Three or four lines meet at a dot.",
      set: [[16,1]] },
    // 36
    { hint: "Suppose C3–D3 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3–D3 must be a wall.",
      set: [[26,1]] },
    // 37
    { hint: "Without a dot, at most two lines meet here.",
      set: [[15,2],[18,2]] },
    // 38
    { hint: "Suppose D2–E2 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2–E2 must be a wall.",
      set: [[17,1]] },
    // 39
    { hint: "Without a dot, at most two lines meet here.",
      set: [[7,2],[9,2]] },
    // 40
    { hint: "Suppose E2–E3 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2–E3 must be a wall.",
      set: [[20,1]] },
    // 41
    { hint: "Without a dot, at most two lines meet here.",
      set: [[28,2]] },
    // 42
    { hint: "Without a dot, at most two lines meet here.",
      set: [[19,2]] },
    // 43
    { hint: "Suppose C4–D4 is a cross.\nThen C5–D5, C4–C5 and D4–D5 are walls, since three or four lines meet at a dot.\nThen D4–E4, D5–E5 and B5–C5 are crosses, since without a dot, at most two lines meet here.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4–D4 must be a wall.",
      set: [[37,1]] },
    // 44
    { hint: "Without a dot, at most two lines meet here.",
      set: [[29,2]] },
    // 45
    { hint: "Suppose D4–E4 is a wall.\nThen D5–E5 and D4–D5 are crosses, since without a dot, at most two lines meet here.\nThen C5–D5 and C4–C5 are walls, since three or four lines meet at a dot.\nThen B5–C5 is a cross, since without a dot, at most two lines meet here.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4–E4 must be a cross.",
      set: [[39,2]] },
    // 46
    { hint: "Suppose C5–D5 is a cross.\nThen C4–C5 and D4–D5 are walls, since three or four lines meet at a dot.\nThen D5–E5 and B5–C5 are crosses, since without a dot, at most two lines meet here.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5–D5 must be a wall.",
      set: [[48,1]] },
    // 47
    { hint: "Suppose B5–C5 is a wall.\nThen C4–C5 is a cross, since without a dot, at most two lines meet here.\nThen D4–D5 is a wall, since three or four lines meet at a dot.\nThen D5–E5 and C5–C6 are crosses, since without a dot, at most two lines meet here.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5–C5 must be a cross.",
      set: [[46,2]] },
    // 48
    { hint: "Suppose C5–C6 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5–C6 must be a wall.",
      set: [[49,1]] },
    // 49
    { hint: "Without a dot, at most two lines meet here.",
      set: [[51,2]] },
    // 50
    { hint: "Suppose D4–D5 is a cross.\nThen C4–C5 is a wall, since three or four lines meet at a dot.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4–D5 must be a wall.",
      set: [[40,1]] },
    // 51
    { hint: "Without a dot, at most two lines meet here.",
      set: [[50,2]] },
    // 52
    { hint: "Suppose C4–C5 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4–C5 must be a wall.",
      set: [[38,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
