// Double Choco, board 01 (size 2), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('double-choco', 1, {
  size: 2,
  id: 'eyJ2IjoxLCJnIjoiZG91YmxlLWNob2NvIiwiZCI6eyJuIjo0LCJtIjoiMSwyLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDMsMSIsInkiOiIxMTEwMDAwMDExMDAwMTExIn19',
  steps: [
    // 1
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[0,1]] },
    // 2
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[3,1]] },
    // 3
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[5,1]] },
    // 4
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[7,1]] },
    // 5
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[8,1]] },
    // 6
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[11,1]] },
    // 7
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[13,1]] },
    // 8
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[14,1]] },
    // 9
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[18,1]] },
    // 10
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[21,1]] },
    // 11
    { hint: "No one-step deduction is left; this needs a longer chain. A wall goes here.",
      set: [[23,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
