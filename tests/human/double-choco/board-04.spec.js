// Double Choco, board 04 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('double-choco', 4, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoiZG91YmxlLWNob2NvIiwiZCI6eyJuIjo2LCJtIjoiMywwLDAsMywxLDAsMCwwLDAsMCwwLDAsMSwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwxLDAsMCwwLDAsMCwwLDAsMSwwLDAiLCJ5IjoiMTExMTAxMDExMTAwMTAxMTAwMTAwMDAxMTAxMTAxMDAxMDAwIn19',
  steps: [
    // 1
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[1,1]] },
    // 2
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[2,1]] },
    // 3
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[5,1]] },
    // 4
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[6,1]] },
    // 5
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[9,1]] },
    // 6
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[10,1]] },
    // 7
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[11,1]] },
    // 8
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[13,1]] },
    // 9
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[15,1]] },
    // 10
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[18,1]] },
    // 11
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[20,1]] },
    // 12
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[22,1]] },
    // 13
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[23,1]] },
    // 14
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[24,1]] },
    // 15
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[27,1]] },
    // 16
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[30,1]] },
    // 17
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[32,1]] },
    // 18
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[33,1]] },
    // 19
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[36,1]] },
    // 20
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[37,1]] },
    // 21
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[38,1]] },
    // 22
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[40,1]] },
    // 23
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[41,1]] },
    // 24
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[42,1]] },
    // 25
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[44,1]] },
    // 26
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[47,1]] },
    // 27
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[48,1]] },
    // 28
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[49,1]] },
    // 29
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[51,1]] },
    // 30
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[52,1]] },
    // 31
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[53,1]] },
    // 32
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[56,1]] },
    // 33
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[58,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
