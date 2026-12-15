// Yagit, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yagit', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoieWFnaXQiLCJkIjp7Im4iOjYsIm0iOiIyLDEsMiwxLDIsMSwxLDAsMCwwLDAsMiwwLDEsMSwyLDEsMCwwLDAsMCwxLDAsMiwwLDIsMCwwLDEsMCwxLDAsMCwwLDAsMCIsImQiOiIwMDAwMDAwMDAwMDAwMDAxMDAwMDAwMDAwMDAwMDAwMDAwMDAwMTAwMDAwMDAwMDAwIn19',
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
      set: [[4,1]] },
    // 6
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[5,1]] },
    // 7
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[6,1]] },
    // 8
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[7,1]] },
    // 9
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[8,1]] },
    // 10
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[9,1]] },
    // 11
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[10,1]] },
    // 12
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[11,1]] },
    // 13
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[12,1]] },
    // 14
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[13,1]] },
    // 15
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[15,1]] },
    // 16
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[17,1]] },
    // 17
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[19,1]] },
    // 18
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[23,1]] },
    // 19
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[24,1]] },
    // 20
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[25,1]] },
    // 21
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[26,1]] },
    // 22
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[27,1]] },
    // 23
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[28,1]] },
    // 24
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[29,1]] },
    // 25
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[30,1]] },
    // 26
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[31,1]] },
    // 27
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[32,1]] },
    // 28
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[35,1]] },
    // 29
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[37,1]] },
    // 30
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[39,1]] },
    // 31
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[41,1]] },
    // 32
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[45,1]] },
    // 33
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[46,1]] },
    // 34
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[47,1]] },
    // 35
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[48,1]] },
    // 36
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[50,1]] },
    // 37
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[52,1]] },
    // 38
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[57,1]] },
    // 39
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[58,1]] },
    // 40
    { hint: "No one-step deduction is left; this needs a longer chain. A line goes here.",
      set: [[59,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
