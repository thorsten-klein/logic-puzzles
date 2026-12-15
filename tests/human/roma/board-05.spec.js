// Roma, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('roma', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoicm9tYSIsImQiOnsibiI6OCwiZyI6IjBmMDUwZDA2MTMwNDA0MHkwdTA1MHQwNjB3MG8wMTBnMGEwYTBiMGIwZTAxMDEwMTBzMHYwcjBsMDgwODA4MTYxMjBoMGgxNDA3MDgwajBwMGkwaDB6MHEwNzEwMDAwMDAyMGswazBjMDcwbTAwMG4wOTA5MTEweDA3MDMxNTBuIiwibyI6IjEwMDAwMDAwMTAwMDEwMDEwMDAwMDAwMDEwMDEwMDAwMDAwMDAwMDEwMDEwMDAwMDEwMDEwMDAwMDAwMDAxMDAiLCJ2IjoiMDMyNDAzMjIwMjIyMDMyMDQwMjQyMDAwMDQ0MDA0MDIyMTIyMDAxMDI0MDIyMjIwMDQwMDAyMzEwNDExNDAzMCJ9fQ',
  steps: [
    // 1
    { hint: "Only ↓ fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[4,2]] },
    // 2
    { hint: "Only ↓ fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[17,2]] },
    // 3
    { hint: "Only ← fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[28,3]] },
    // 4
    { hint: "Only ↑ fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[30,1]] },
    // 5
    { hint: "Only ↑ fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[36,1]] },
    // 6
    { hint: "Only ↓ fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[37,2]] },
    // 7
    { hint: "Only ↑ fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[47,1]] },
    // 8
    { hint: "Only ↑ fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[50,1]] },
    // 9
    { hint: "Only ← fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[52,3]] },
    // 10
    { hint: "Only ↑ fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[56,1]] },
    // 11
    { hint: "Only ← fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[63,3]] },
    // 12
    { hint: "No simple step is left. This arrow is ←.",
      set: [[21,3]] },
    // 13
    { hint: "Only → fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[22,4]] },
    // 14
    { hint: "Only ↑ fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[23,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
