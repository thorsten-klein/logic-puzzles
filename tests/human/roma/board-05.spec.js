// Roma, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('roma', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoicm9tYSIsImQiOnsibiI6OCwiZyI6IjAyMDIwdTB5MDUwZTBwMGIwNzAwMDAwMDA1MGIwYjBiMDcwZzBnMHgwNTBvMTIwZjBhMGQwaTEzMDgwODA4MGYwMzBrMGgwYzA4MHowbjBmMDMwajB0MHIxNDEwMG4wbTBsMGowMTB3MHcwdjA5MG0wbDA2MDYxMTBxMDQwOTBzIiwibyI6IjAwMDEwMDEwMDAwMDAwMDAwMDAwMDAwMDAwMDEwMDAwMDExMDAxMDAwMDAxMTAwMDAwMTAwMTAwMDAwMDAxMDAiLCJ2IjoiMDIyMDM0MDA0MDAzMjIwMDI0MDIwMjIxNDQ0MDAwMzMwMDA0MTAyMDExNDAwMjAwMDAwMTQwMTExMTQ0NDAwMyJ9fQ',
  steps: [
    // 1
    { hint: "Only → fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[0,4]] },
    // 2
    { hint: "Only ← fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[7,3]] },
    // 3
    { hint: "Only → fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[9,4]] },
    // 4
    { hint: "Only ↓ fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[10,2]] },
    // 5
    { hint: "Only → fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[14,4]] },
    // 6
    { hint: "Only ↑ fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[15,1]] },
    // 7
    { hint: "Only ↓ fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[18,2]] },
    // 8
    { hint: "Only → fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[20,4]] },
    // 9
    { hint: "Only → fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[28,4]] },
    // 10
    { hint: "Only ↓ fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[29,2]] },
    // 11
    { hint: "Only → fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[32,4]] },
    // 12
    { hint: "Only ↓ fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[39,2]] },
    // 13
    { hint: "Only ← fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[46,3]] },
    // 14
    { hint: "Only ← fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[47,3]] },
    // 15
    { hint: "Only → fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[48,4]] },
    // 16
    { hint: "Only → fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[49,4]] },
    // 17
    { hint: "Only ← fits here: its region needs different arrows, and arrows may not leave the grid or run in a loop.",
      set: [[62,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
