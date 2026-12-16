// Bodaburokku, board 05 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('bodaburokku', 5, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiYm9kYWJ1cm9ra3UiLCJkIjp7Im4iOjYsIm0iOiIwLDAsNSwwLDAsMCwwLDAsMCwyLDYsMCwwLDAsMCwwLDAsMCwxLDAsMCw3LDAsMCwwLDMsMCwwLDQsMCwwLDAsMCwwLDAsMCIsImQiOiIwMDAxMDEwMDAwMDAwMDAxMDExMDAxMDAwMTAxMTAwMTAwMDAwMDAwMDAwMDAwMTAwIn19',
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
    { hint: "Three or four lines meet at a dot.",
      set: [[8,1]] },
    // 6
    { hint: "Without a dot, at most two lines meet here.",
      set: [[1,2]] },
    // 7
    { hint: "Without a dot, at most two lines meet here.",
      set: [[10,2]] },
    // 8
    { hint: "Without a dot, at most two lines meet here.",
      set: [[12,2]] },
    // 9
    { hint: "Three or four lines meet at a dot.",
      set: [[11,1],[22,1],[14,1]] },
    // 10
    { hint: "Without a dot, at most two lines meet here.",
      set: [[21,2]] },
    // 11
    { hint: "Three or four lines meet at a dot.",
      set: [[23,1]] },
    // 12
    { hint: "Without a dot, at most two lines meet here.",
      set: [[33,2],[25,2]] },
    // 13
    { hint: "Three or four lines meet at a dot.",
      set: [[32,1]] },
    // 14
    { hint: "Three or four lines meet at a dot.",
      set: [[34,1]] },
    // 15
    { hint: "Without a dot, at most two lines meet here.",
      set: [[43,2]] },
    // 16
    { hint: "Without a dot, at most two lines meet here.",
      set: [[45,2]] },
    // 17
    { hint: "Without a dot, at most two lines meet here.",
      set: [[54,2]] },
    // 18
    { hint: "Without a dot, at most two lines meet here.",
      set: [[55,2]] },
    // 19
    { hint: "Without a dot, at most two lines meet here.",
      set: [[56,2]] },
    // 20
    { hint: "Without a dot, at most two lines meet here.",
      set: [[57,2]] },
    // 21
    { hint: "Three or four lines meet at a dot.",
      set: [[58,1]] },
    // 22
    { hint: "Without a dot, at most two lines meet here.",
      set: [[59,2]] },
    // 23
    { hint: "Different numbers are in different regions.",
      set: [[17,1]] },
    // 24
    { hint: "Suppose B1–B2 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1–B2 must be a wall.",
      set: [[3,1]] },
    // 25
    { hint: "Suppose B4–B5 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4–B5 must be a wall.",
      set: [[36,1]] },
    // 26
    { hint: "Without a dot, at most two lines meet here.",
      set: [[44,2]] },
    // 27
    { hint: "Suppose B5–B6 is a wall.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5–B6 must be a cross.",
      set: [[47,2]] },
    // 28
    { hint: "Suppose E5–E6 is a wall.\nThen D5–E5 and D5–D6 are crosses, since without a dot, at most two lines meet here.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5–E6 must be a cross.",
      set: [[53,2]] },
    // 29
    { hint: "Suppose E5–F5 is a wall.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5–F5 must be a cross.",
      set: [[52,2]] },
    // 30
    { hint: "Suppose C4–D4 is a cross.\nThen C5–D5, C4–C5 and D4–D5 are walls, since three or four lines meet at a dot.\nThen B4–C4 and B5–C5 are crosses, since without a dot, at most two lines meet here.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4–D4 must be a wall.",
      set: [[37,1]] },
    // 31
    { hint: "Suppose C3–D3 is a cross.\nThen C2–D2, C2–C3 and D2–D3 are walls, since three or four lines meet at a dot.\nThen C1–C2, D1–D2, B2–C2 and B3–C3 are crosses, since without a dot, at most two lines meet here.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3–D3 must be a wall.",
      set: [[26,1]] },
    // 32
    { hint: "Without a dot, at most two lines meet here.",
      set: [[27,2],[29,2]] },
    // 33
    { hint: "Three or four lines meet at a dot.",
      set: [[28,1],[39,1],[31,1]] },
    // 34
    { hint: "Without a dot, at most two lines meet here.",
      set: [[30,2],[41,2]] },
    // 35
    { hint: "Suppose B2–C2 is a wall.\nThen C1–C2, B3–C3 and C2–C3 are crosses, since without a dot, at most two lines meet here.\nThen C2–D2 and D2–D3 are walls, since three or four lines meet at a dot.\nThen D1–D2 is a cross, since without a dot, at most two lines meet here.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2–C2 must be a cross.",
      set: [[13,2]] },
    // 36
    { hint: "Suppose C1–C2 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1–C2 must be a wall.",
      set: [[5,1]] },
    // 37
    { hint: "Without a dot, at most two lines meet here.",
      set: [[15,2],[7,2]] },
    // 38
    { hint: "Three or four lines meet at a dot.",
      set: [[16,1],[18,1]] },
    // 39
    { hint: "Without a dot, at most two lines meet here.",
      set: [[24,2]] },
    // 40
    { hint: "Suppose E1–E2 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1–E2 must be a wall.",
      set: [[9,1]] },
    // 41
    { hint: "Without a dot, at most two lines meet here.",
      set: [[19,2]] },
    // 42
    { hint: "Suppose E2–E3 is a wall.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2–E3 must be a cross.",
      set: [[20,2]] },
    // 43
    { hint: "Suppose B4–C4 is a wall.\nThen B5–C5 and C4–C5 are crosses, since without a dot, at most two lines meet here.\nThen C5–D5 and D4–D5 are walls, since three or four lines meet at a dot.\nThen D5–E5 and E4–E5 are crosses, since without a dot, at most two lines meet here.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4–C4 must be a cross.",
      set: [[35,2]] },
    // 44
    { hint: "Suppose E4–E5 is a wall.\nThen D5–E5 and D4–D5 are crosses, since without a dot, at most two lines meet here.\nThen C5–D5 and C4–C5 are walls, since three or four lines meet at a dot.\nThen B5–C5 is a cross, since without a dot, at most two lines meet here.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E4–E5 must be a cross.",
      set: [[42,2]] },
    // 45
    { hint: "Suppose C5–D5 is a cross.\nThen C4–C5 and D4–D5 are walls, since three or four lines meet at a dot.\nThen D5–E5 and B5–C5 are crosses, since without a dot, at most two lines meet here.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5–D5 must be a wall.",
      set: [[48,1]] },
    // 46
    { hint: "Suppose D5–E5 is a wall.\nThen D4–D5 and D5–D6 are crosses, since without a dot, at most two lines meet here.\nThen C4–C5 is a wall, since three or four lines meet at a dot.\nThen B5–C5 is a cross, since without a dot, at most two lines meet here.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5–E5 must be a cross.",
      set: [[50,2]] },
    // 47
    { hint: "Suppose D5–D6 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D5–D6 must be a wall.",
      set: [[51,1]] },
    // 48
    { hint: "Without a dot, at most two lines meet here.",
      set: [[49,2]] },
    // 49
    { hint: "Suppose C4–C5 is a cross.\nThen D4–D5 is a wall, since three or four lines meet at a dot.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4–C5 must be a wall.",
      set: [[38,1]] },
    // 50
    { hint: "Without a dot, at most two lines meet here.",
      set: [[46,2]] },
    // 51
    { hint: "Suppose D4–D5 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4–D5 must be a wall.",
      set: [[40,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
