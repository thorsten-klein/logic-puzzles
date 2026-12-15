// Kohi Gyunyu, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kohi-gyunyu', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoia29oaS1neXVueXUiLCJkIjp7Im4iOjgsImciOiIwMjAwMDAwMjAwMDAwMDAwMjAwMDAwMDAwMzAwMTIwMzAwMDAwMDAwMzAxMDAwMDEwMTAwMDMwMDIwMDAzMDEwIn19',
  steps: [
    // 1
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[1,1]] },
    // 2
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[2,1]] },
    // 3
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[3,1]] },
    // 4
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[4,1]] },
    // 5
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[8,1]] },
    // 6
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[9,1]] },
    // 7
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[10,1]] },
    // 8
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[13,1]] },
    // 9
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[14,1]] },
    // 10
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[15,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
