// Bodaburokku, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('bodaburokku', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiYm9kYWJ1cm9ra3UiLCJkIjp7Im4iOjUsIm0iOiIwLDAsMCwwLDAsMywwLDAsNSwwLDAsMiwyLDAsMCwwLDAsMCwxLDAsMCw0LDAsMCwwIiwiZCI6IjAwMTAwMDAwMDAwMDAwMTAwMDExMTEwMDAwMDAwMTAwMTAwMCJ9fQ',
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
      set: [[19,1]] },
    // 10
    { hint: "Without a dot, at most two lines meet here.",
      set: [[26,2]] },
    // 11
    { hint: "Without a dot, at most two lines meet here.",
      set: [[28,2]] },
    // 12
    { hint: "Three or four lines meet at a dot.",
      set: [[35,1]] },
    // 13
    { hint: "Without a dot, at most two lines meet here.",
      set: [[36,2]] },
    // 14
    { hint: "Three or four lines meet at a dot.",
      set: [[37,1]] },
    // 15
    { hint: "Without a dot, at most two lines meet here.",
      set: [[38,2]] },
    // 16
    { hint: "Without a dot, at most two lines meet here.",
      set: [[39,2]] },
    // 17
    { hint: "Same numbers are in one region.",
      set: [[20,2]] },
    // 18
    { hint: "Three or four lines meet at a dot.",
      set: [[11,1],[12,1],[14,1]] },
    // 19
    { hint: "Without a dot, at most two lines meet here.",
      set: [[3,2],[5,2]] },
    // 20
    { hint: "Three or four lines meet at a dot.",
      set: [[29,1],[21,1],[23,1]] },
    // 21
    { hint: "Without a dot, at most two lines meet here.",
      set: [[30,2],[32,2]] },
    // 22
    { hint: "Suppose A4–B4 is a wall.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4–B4 must be a cross.",
      set: [[27,2]] },
    // 23
    { hint: "Three or four lines meet at a dot.",
      set: [[18,1]] },
    // 24
    { hint: "Without a dot, at most two lines meet here.",
      set: [[9,2]] },
    // 25
    { hint: "Suppose C2–D2 is a wall.\nThen C3–D3 and D2–D3 are crosses, since without a dot, at most two lines meet here.\nThen C4–D4 and D3–D4 are walls, since three or four lines meet at a dot.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2–D2 must be a cross.",
      set: [[13,2]] },
    // 26
    { hint: "Suppose D1–D2 is a wall.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1–D2 must be a cross.",
      set: [[7,2]] },
    // 27
    { hint: "Suppose D2–E2 is a wall.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2–E2 must be a cross.",
      set: [[15,2]] },
    // 28
    { hint: "Suppose D4–E4 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4–E4 must be a wall.",
      set: [[33,1]] },
    // 29
    { hint: "Without a dot, at most two lines meet here.",
      set: [[34,2]] },
    // 30
    { hint: "Suppose C4–D4 is a wall.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4–D4 must be a cross.",
      set: [[31,2]] },
    // 31
    { hint: "Three or four lines meet at a dot.",
      set: [[22,1],[25,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
