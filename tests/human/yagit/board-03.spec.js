// Yagit, board 03 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yagit', 3, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoieWFnaXQiLCJkIjp7Im4iOjUsIm0iOiIxLDIsMCwwLDIsMiwxLDEsMiwyLDAsMiwyLDEsMiwxLDAsMCwwLDAsMCwxLDIsMiwxIiwiZCI6IjAwMDAwMDAwMDEwMDAxMDAwMDAwMDAwMDAwMTAwMDAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[0,1]] },
    // 2
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[1,1]] },
    // 3
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[2,1]] },
    // 4
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[3,1]] },
    // 5
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[5,1]] },
    // 6
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[6,1]] },
    // 7
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[9,1]] },
    // 8
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[11,1]] },
    // 9
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[12,1]] },
    // 10
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[13,1]] },
    // 11
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[14,1]] },
    // 12
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[15,1]] },
    // 13
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[16,1]] },
    // 14
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[17,1]] },
    // 15
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[19,1]] },
    // 16
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[20,1]] },
    // 17
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[21,1]] },
    // 18
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[22,1]] },
    // 19
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[23,1]] },
    // 20
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[24,1]] },
    // 21
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[25,1]] },
    // 22
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[26,1]] },
    // 23
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[29,1]] },
    // 24
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[31,1]] },
    // 25
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[33,1]] },
    // 26
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[37,1]] },
    // 27
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[38,1]] },
    // 28
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[39,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
