// Yagit, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yagit', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoieWFnaXQiLCJkIjp7Im4iOjUsIm0iOiIyLDAsMSwwLDAsMCwwLDAsMSwyLDAsMCwwLDAsMCwxLDAsMSwyLDEsMCwyLDEsMiwxIiwiZCI6IjAwMDAwMDAwMDAwMDAwMDAxMDAxMDAwMDAwMDAwMDAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[2,1]] },
    // 2
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[4,1]] },
    // 3
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[6,1]] },
    // 4
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[11,1]] },
    // 5
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[13,1]] },
    // 6
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[15,1]] },
    // 7
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[19,1]] },
    // 8
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[20,1]] },
    // 9
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[21,1]] },
    // 10
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[22,1]] },
    // 11
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[23,1]] },
    // 12
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[24,1]] },
    // 13
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[25,1]] },
    // 14
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[26,1]] },
    // 15
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[28,1]] },
    // 16
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[29,1]] },
    // 17
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[30,1]] },
    // 18
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[31,1]] },
    // 19
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[32,1]] },
    // 20
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[33,1]] },
    // 21
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[34,1]] },
    // 22
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[35,1]] },
    // 23
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[37,1]] },
    // 24
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[38,1]] },
    // 25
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
