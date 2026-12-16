// Roma, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('roma', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoicm9tYSIsImQiOnsibiI6NywiZyI6IjBzMGYwZjA0MGUwMjAyMGgwMDBtMDQwZTA2MDYwaDAwMHQwNDBsMDYwbzBpMDgwODA0MDMwdTBvMG4wNzBwMDUwMzBqMHIwcTA3MGswYjAzMDkwOTBkMGEwYjBiMDEwZzBjIiwibyI6IjEwMDAwMDAwMDEwMDAwMDAxMDAwMDAwMDAwMDAwMDAwMDEwMTAxMDAwMDAxMDAxMDAiLCJ2IjoiMDQwMDIwMzQ0MDAwMzAyMjAwMzEyMjIxMTMyMDAzMjIxMDIwMjAyMjIwMTAwMzAwMyJ9fQ',
  steps: [
    // 1
    { hint: "Only ↓ fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[2,2]] },
    // 2
    { hint: "Only → fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[3,4]] },
    // 3
    { hint: "Only ↓ fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[5,2]] },
    // 4
    { hint: "Only ↓ fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[10,2]] },
    // 5
    { hint: "Only ← fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[11,3]] },
    // 6
    { hint: "Only ↓ fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[13,2]] },
    // 7
    { hint: "Only ← fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[17,3]] },
    // 8
    { hint: "Only ← fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[27,3]] },
    // 9
    { hint: "Only ↓ fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[28,2]] },
    // 10
    { hint: "Only ← fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[41,3]] },
    // 11
    { hint: "Only ↑ fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[44,1]] },
    // 12
    { hint: "Only ← fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[47,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
