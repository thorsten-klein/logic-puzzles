// Roma, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('roma', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoicm9tYSIsImQiOnsibiI6NCwiZyI6IjA4MDMwMDAyMDEwMzAwMDIwMTA3MDQwNDAxMDYwNTA0IiwibyI6IjEwMDAwMDAwMDAwMDAxMTAiLCJ2IjoiMDAwMDEyMjIwMjAzMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "Only ← fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[1,3]] },
    // 2
    { hint: "Only ← fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[2,3]] },
    // 3
    { hint: "Only ← fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[3,3]] },
    // 4
    { hint: "Only ↓ fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[8,2]] },
    // 5
    { hint: "Only ↓ fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[10,2]] },
    // 6
    { hint: "Only → fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[12,4]] },
    // 7
    { hint: "Only ↑ fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[15,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
