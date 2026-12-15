// Roma, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('roma', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoicm9tYSIsImQiOnsibiI6NiwiZyI6IjBnMDgwYTBhMDQwNDA1MDUwNTBkMGkwOTBiMDUwNjA2MDYwOTBjMDIwZTBrMDEwMzBmMDIwMDAwMDEwMzBoMGowMDA3MGwwMyIsIm8iOiIwMTAwMDAwMDAwMDAwMDAwMDAxMDAxMDAxMDAwMDAwMTAwMTAiLCJ2IjoiNDAwMzAzMDAwMzMzMTAwMzIyMDIyMDMwMDAwMjIwMTA0MDAwIn19',
  steps: [
    // 1
    { hint: "Only ↓ fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[2,2]] },
    // 2
    { hint: "Only ↓ fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[4,2]] },
    // 3
    { hint: "Only ← fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[8,3]] },
    // 4
    { hint: "Only ↑ fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[14,1]] },
    // 5
    { hint: "Only ← fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[25,3]] },
    // 6
    { hint: "Only ← fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[26,3]] },
    // 7
    { hint: "Only → fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[33,4]] },
    // 8
    { hint: "No simple step is left. This arrow is →.",
      set: [[6,4]] },
    // 9
    { hint: "No simple step is left. This arrow is ↑.",
      set: [[7,1]] },
    // 10
    { hint: "Only ↓ fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[13,2]] },
    // 11
    { hint: "No simple step is left. This arrow is ↓.",
      set: [[23,2]] },
    // 12
    { hint: "Only ← fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[29,3]] },
    // 13
    { hint: "Only ↑ fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[35,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
