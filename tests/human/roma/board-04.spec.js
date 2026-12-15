// Roma, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('roma', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoicm9tYSIsImQiOnsibiI6NywiZyI6IjBmMDQwNDA0MGQwcDBtMGIwYjA0MDkwZDAyMG0wNjBoMGwwMzAwMGMwbTA2MGgwMTAxMDAwbjBrMDYwaDAxMDgwbzBpMGswNTA1MDcwODBnMGcwZzBhMGowNzA3MDcwZTBlIiwibyI6IjEwMDAwMTAwMDAxMDEwMDAwMDAxMDAwMDAwMTAwMDAwMDEwMDAwMDAwMDAxMDAwMDAiLCJ2IjoiMDAwMDQwMDA0MDAxMDAwNDExMTAxNDAzMTQwMDIyMjE0MDEwMjA0MDAzNDAwMDExMCJ9fQ',
  steps: [
    // 1
    { hint: "Only ↓ fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[6,2]] },
    // 2
    { hint: "Only ↑ fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[7,1]] },
    // 3
    { hint: "Only ↑ fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[9,1]] },
    // 4
    { hint: "Only ← fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[13,3]] },
    // 5
    { hint: "Only ↑ fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[14,1]] },
    // 6
    { hint: "Only ↑ fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[22,1]] },
    // 7
    { hint: "Only ← fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[27,3]] },
    // 8
    { hint: "Only → fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[35,4]] },
    // 9
    { hint: "Only ↓ fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[37,2]] },
    // 10
    { hint: "Only → fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[39,4]] },
    // 11
    { hint: "Only ↑ fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[40,1]] },
    // 12
    { hint: "Only ← fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[48,3]] },
    // 13
    { hint: "No simple step is left. This arrow is ←.",
      set: [[1,3]] },
    // 14
    { hint: "Only → fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[2,4]] },
    // 15
    { hint: "Only ↓ fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[3,2]] },
    // 16
    { hint: "No simple step is left. This arrow is ←.",
      set: [[44,3]] },
    // 17
    { hint: "Only → fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[45,4]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
