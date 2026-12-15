// Bodaburokku, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('bodaburokku', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiYm9kYWJ1cm9ra3UiLCJkIjp7Im4iOjUsIm0iOiIwLDAsMCwwLDIsMCw1LDAsMCwwLDAsMywwLDAsNCwwLDAsMCwwLDAsMCwwLDAsMCwxIiwiZCI6IjAwMDEwMDAwMDAxMTAwMTAwMDEwMDAwMDAwMDEwMTAxMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[4,1]] },
    // 2
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[7,1]] },
    // 3
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[8,1]] },
    // 4
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[12,1]] },
    // 5
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[14,1]] },
    // 6
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[15,1]] },
    // 7
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[16,1]] },
    // 8
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[18,1]] },
    // 9
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[19,1]] },
    // 10
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[20,1]] },
    // 11
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[23,1]] },
    // 12
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[30,1]] },
    // 13
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[31,1]] },
    // 14
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[32,1]] },
    // 15
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[34,1]] },
    // 16
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[35,1]] },
    // 17
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[36,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
