// Bodaburokku, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('bodaburokku', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiYm9kYWJ1cm9ra3UiLCJkIjp7Im4iOjUsIm0iOiIwLDAsMywwLDQsMiwwLDAsMCwwLDAsNSwwLDEsMCwwLDAsMCwwLDAsMCwwLDAsMCwwIiwiZCI6IjAwMTAxMDAwMDAwMTAwMDEwMDAwMDEwMTAwMDAwMDAxMDEwMCJ9fQ',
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
      set: [[1,2]] },
    // 6
    { hint: "Three or four lines meet at a dot.",
      set: [[8,1]] },
    // 7
    { hint: "Without a dot, at most two lines meet here.",
      set: [[15,2],[7,2]] },
    // 8
    { hint: "Without a dot, at most two lines meet here.",
      set: [[10,2]] },
    // 9
    { hint: "Without a dot, at most two lines meet here.",
      set: [[17,2]] },
    // 10
    { hint: "Without a dot, at most two lines meet here.",
      set: [[19,2]] },
    // 11
    { hint: "Three or four lines meet at a dot.",
      set: [[26,1]] },
    // 12
    { hint: "Without a dot, at most two lines meet here.",
      set: [[28,2]] },
    // 13
    { hint: "Without a dot, at most two lines meet here.",
      set: [[35,2]] },
    // 14
    { hint: "Three or four lines meet at a dot.",
      set: [[36,1]] },
    // 15
    { hint: "Without a dot, at most two lines meet here.",
      set: [[37,2]] },
    // 16
    { hint: "Three or four lines meet at a dot.",
      set: [[38,1]] },
    // 17
    { hint: "Without a dot, at most two lines meet here.",
      set: [[39,2]] },
    // 18
    { hint: "Suppose A3–B3 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3–B3 must be a wall.",
      set: [[18,1]] },
    // 19
    { hint: "Suppose D3–E3 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3–E3 must be a wall.",
      set: [[24,1]] },
    // 20
    { hint: "Without a dot, at most two lines meet here.",
      set: [[33,2],[25,2]] },
    // 21
    { hint: "Three or four lines meet at a dot.",
      set: [[22,1],[31,1],[23,1]] },
    // 22
    { hint: "Without a dot, at most two lines meet here.",
      set: [[32,2],[34,2]] },
    // 23
    { hint: "Suppose D2–D3 is a cross.\nThen C2–D2 and C2–C3 are walls, since three or four lines meet at a dot.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2–D3 must be a wall.",
      set: [[16,1]] },
    // 24
    { hint: "Suppose B3–B4 is a wall.\nThen A4–B4, B3–C3 and B4–C4 are crosses, since without a dot, at most two lines meet here.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3–B4 must be a cross.",
      set: [[21,2]] },
    // 25
    { hint: "Suppose A4–B4 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4–B4 must be a wall.",
      set: [[27,1]] },
    // 26
    { hint: "Without a dot, at most two lines meet here.",
      set: [[30,2]] },
    // 27
    { hint: "Suppose B3–C3 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3–C3 must be a wall.",
      set: [[20,1]] },
    // 28
    { hint: "Without a dot, at most two lines meet here.",
      set: [[29,2]] },
    // 29
    { hint: "Suppose C2–D2 is a cross.\nThen C2–C3 is a wall, since three or four lines meet at a dot.\nThen B2–C2 and B2–B3 are crosses, since without a dot, at most two lines meet here.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2–D2 must be a wall.",
      set: [[13,1]] },
    // 30
    { hint: "Suppose C1–C2 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1–C2 must be a wall.",
      set: [[5,1]] },
    // 31
    { hint: "Without a dot, at most two lines meet here.",
      set: [[11,2],[3,2]] },
    // 32
    { hint: "Suppose B2–B3 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2–B3 must be a wall.",
      set: [[12,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
