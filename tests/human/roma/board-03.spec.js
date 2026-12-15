// Roma, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('roma', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoicm9tYSIsImQiOnsibiI6NiwiZyI6IjA4MGMwNzA3MDQwajA4MGkwOTBoMDQwZTAwMDAwbDBmMDQwNjBhMDAwNTAzMDQwNjBtMGswYjAzMGQwMjAxMDEwMzAzMGQwZyIsIm8iOiIwMTAwMDAwMDAwMDAwMDAxMDAxMDAwMDAwMTEwMDEwMDAwMDAiLCJ2IjoiMDAyNDAwMjIyMjIyMDAyMDAwMDQyMDAyNDAwMzEwMDQwMDAzIn19',
  steps: [
    // 1
    { hint: "Only → fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[0,4]] },
    // 2
    { hint: "Only → fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[4,4]] },
    // 3
    { hint: "Only ↓ fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[5,2]] },
    // 4
    { hint: "Only ↓ fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[12,2]] },
    // 5
    { hint: "Only ← fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[13,3]] },
    // 6
    { hint: "Only ← fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[16,3]] },
    // 7
    { hint: "Only ← fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[17,3]] },
    // 8
    { hint: "Only ↓ fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[21,2]] },
    // 9
    { hint: "Only ↑ fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[22,1]] },
    // 10
    { hint: "Only ↑ fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[30,1]] },
    // 11
    { hint: "Only → fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[32,4]] },
    // 12
    { hint: "Only ↑ fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[33,1]] },
    // 13
    { hint: "Only ← fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[34,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
