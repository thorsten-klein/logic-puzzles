// Triplets, board 01 (size 2), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('triplets', 1, {
  size: 2,
  id: 'eyJ2IjoxLCJnIjoidHJpcGxldHMiLCJkIjp7Im4iOjYsImciOiIwMDAwMDAwMTAyMDMwNDA0MDEwMTAyMDMwNDA1MDUwNjAyMDMwNzA3MDUwNjA2MDgwOTA3MGEwYTBhMDgwOTA5MGIwYjBiMDgiLCJ2IjoiMDEzMDEwMDAwMDAyMDAwMDAwMjAwMDMwMDIwMDAxMzAxMDAwIn19',
  steps: [
    // 1
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[0,2]] },
    // 2
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[3,2]] },
    // 3
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[5,2]] },
    // 4
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[6,3]] },
    // 5
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[7,3]] },
    // 6
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[8,2]] },
    // 7
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[9,2]] },
    // 8
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[10,1]] },
    // 9
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[12,3]] },
    // 10
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[13,1]] },
    // 11
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[14,1]] },
    // 12
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[15,3]] },
    // 13
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[16,1]] },
    // 14
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[17,2]] },
    // 15
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[19,2]] },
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
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[24,3]] },
    // 20
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[26,3]] },
    // 21
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[27,1]] },
    // 22
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[28,2]] },
    // 23
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[31,3]] },
    // 24
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[33,2]] },
    // 25
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[34,3]] },
    // 26
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[35,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
