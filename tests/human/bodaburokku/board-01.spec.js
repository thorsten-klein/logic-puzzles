// Bodaburokku, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('bodaburokku', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiYm9kYWJ1cm9ra3UiLCJkIjp7Im4iOjQsIm0iOiIwLDAsMCwwLDAsMywzLDAsMCwwLDAsMiwwLDAsMCwxIiwiZCI6IjAxMDAwMDAwMDAwMDAwMTAwMDAxMDEwMDAifX0',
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
      set: [[1,2]] },
    // 5
    { hint: "Without a dot, at most two lines meet here.",
      set: [[6,2]] },
    // 6
    { hint: "Without a dot, at most two lines meet here.",
      set: [[8,2]] },
    // 7
    { hint: "Three or four lines meet at a dot.",
      set: [[13,1]] },
    // 8
    { hint: "Without a dot, at most two lines meet here.",
      set: [[15,2]] },
    // 9
    { hint: "Three or four lines meet at a dot.",
      set: [[20,1]] },
    // 10
    { hint: "Three or four lines meet at a dot.",
      set: [[21,1]] },
    // 11
    { hint: "Without a dot, at most two lines meet here.",
      set: [[22,2]] },
    // 12
    { hint: "Without a dot, at most two lines meet here.",
      set: [[23,2]] },
    // 13
    { hint: "Same numbers are in one region.",
      set: [[9,2]] },
    // 14
    { hint: "Suppose C2–D2 is a wall.\nThen C3–D3 and C2–C3 are crosses, since without a dot, at most two lines meet here.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2–D2 must be a cross.",
      set: [[11,2]] },
    // 15
    { hint: "Suppose C1–C2 is a wall.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1–C2 must be a cross.",
      set: [[5,2]] },
    // 16
    { hint: "Suppose A2–B2 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2–B2 must be a wall.",
      set: [[7,1]] },
    // 17
    { hint: "Without a dot, at most two lines meet here.",
      set: [[3,2]] },
    // 18
    { hint: "Suppose A3–B3 is a wall.\nThen B2–B3 and B3–B4 are crosses, since without a dot, at most two lines meet here.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3–B3 must be a cross.",
      set: [[14,2]] },
    // 19
    { hint: "Suppose B2–B3 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2–B3 must be a wall.",
      set: [[10,1]] },
    // 20
    { hint: "Suppose B3–B4 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3–B4 must be a wall.",
      set: [[17,1]] },
    // 21
    { hint: "Suppose B3–C3 is a wall.\nThen C2–C3 and C3–C4 are crosses, since without a dot, at most two lines meet here.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3–C3 must be a cross.",
      set: [[16,2]] },
    // 22
    { hint: "Suppose C2–C3 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2–C3 must be a wall.",
      set: [[12,1]] },
    // 23
    { hint: "Without a dot, at most two lines meet here.",
      set: [[18,2]] },
    // 24
    { hint: "Suppose C3–C4 is a cross.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3–C4 must be a wall.",
      set: [[19,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
