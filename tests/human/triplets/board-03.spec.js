// Triplets, board 03 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('triplets', 3, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoidHJpcGxldHMiLCJkIjp7Im4iOjksImciOiIwMDAwMDAwMTAxMDEwMjAzMDMwNDA0MDUwNTA2MDYwMjAyMDMwNzA0MDUwODA5MDYwYTBiMGMwNzBkMGUwODA5MDkwYTBiMGMwNzBkMGUwODBmMGcwYTBiMGMwaDBkMGUwZjBmMGcwaTBqMGowaDBrMGwwbDBsMGcwaTBtMGowaDBrMGswbjBvMG8waTBtMG0wcDBwMHAwbjBuMG8wcTBxMHEiLCJ2IjoiMjIwMDAwMDAwMDAwMTAwMTMwMDAwMDIwMDAyMjAwMDAwMDAwMDAwMDAwMDAyMDEyMDAyMDAwMDAxMDIzMjMwMDIwMDAwMDAwMDMwMTAwMDAwIn19',
  steps: [
    // 1
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[2,2]] },
    // 2
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[3,3]] },
    // 3
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[4,2]] },
    // 4
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[5,1]] },
    // 5
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[6,2]] },
    // 6
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[7,1]] },
    // 7
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[8,1]] },
    // 8
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[9,3]] },
    // 9
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[10,3]] },
    // 10
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[11,1]] },
    // 11
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[13,3]] },
    // 12
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[14,2]] },
    // 13
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[17,1]] },
    // 14
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[18,1]] },
    // 15
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[19,3]] },
    // 16
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[20,1]] },
    // 17
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[21,3]] },
    // 18
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[23,1]] },
    // 19
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[24,2]] },
    // 20
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[25,1]] },
    // 21
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[28,1]] },
    // 22
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[29,2]] },
    // 23
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[30,3]] },
    // 24
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[31,1]] },
    // 25
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[32,3]] },
    // 26
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[33,2]] },
    // 27
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[34,1]] },
    // 28
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[35,2]] },
    // 29
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[36,3]] },
    // 30
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[37,1]] },
    // 31
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[38,2]] },
    // 32
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[39,3]] },
    // 33
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[40,2]] },
    // 34
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[41,1]] },
    // 35
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[42,2]] },
    // 36
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[43,1]] },
    // 37
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[45,2]] },
    // 38
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[48,1]] },
    // 39
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[49,3]] },
    // 40
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[51,1]] },
    // 41
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[52,2]] },
    // 42
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[53,3]] },
    // 43
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[54,3]] },
    // 44
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[55,2]] },
    // 45
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[57,3]] },
    // 46
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[62,1]] },
    // 47
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[63,1]] },
    // 48
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[65,2]] },
    // 49
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[66,1]] },
    // 50
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[67,3]] },
    // 51
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[68,1]] },
    // 52
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[69,3]] },
    // 53
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[70,1]] },
    // 54
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[71,2]] },
    // 55
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[72,3]] },
    // 56
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[74,3]] },
    // 57
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[76,1]] },
    // 58
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[77,2]] },
    // 59
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[78,1]] },
    // 60
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[79,2]] },
    // 61
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[80,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
