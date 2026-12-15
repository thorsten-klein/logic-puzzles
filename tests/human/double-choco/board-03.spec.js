// Double Choco, board 03 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('double-choco', 3, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoiZG91YmxlLWNob2NvIiwiZCI6eyJuIjo2LCJtIjoiMCwxLDMsMCwzLDAsMSwwLDAsMCwwLDAsMCwxLDMsMSwwLDAsMSwwLDAsMCwwLDAsMCwxLDAsMCwxLDAsMCwwLDAsMCwwLDAiLCJ5IjoiMDExMDAxMTExMTAwMDAwMTExMTAwMDExMDEwMDExMDAxMTAwIn19',
  steps: [
    // 1
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[1,1]] },
    // 2
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[2,1]] },
    // 3
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[3,1]] },
    // 4
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[4,1]] },
    // 5
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[7,1]] },
    // 6
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[8,1]] },
    // 7
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[11,1]] },
    // 8
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[13,1]] },
    // 9
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[17,1]] },
    // 10
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[18,1]] },
    // 11
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[19,1]] },
    // 12
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[21,1]] },
    // 13
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[22,1]] },
    // 14
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[23,1]] },
    // 15
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[24,1]] },
    // 16
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[25,1]] },
    // 17
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[26,1]] },
    // 18
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[28,1]] },
    // 19
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[32,1]] },
    // 20
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[33,1]] },
    // 21
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[36,1]] },
    // 22
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[37,1]] },
    // 23
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[38,1]] },
    // 24
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[39,1]] },
    // 25
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[40,1]] },
    // 26
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[41,1]] },
    // 27
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[42,1]] },
    // 28
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[44,1]] },
    // 29
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[45,1]] },
    // 30
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[47,1]] },
    // 31
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[48,1]] },
    // 32
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[49,1]] },
    // 33
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[51,1]] },
    // 34
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[52,1]] },
    // 35
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[53,1]] },
    // 36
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
