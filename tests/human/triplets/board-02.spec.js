// Triplets, board 02 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('triplets', 2, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoidHJpcGxldHMiLCJkIjp7Im4iOjksImciOiIwMDAxMDIwMjAyMDMwMzA0MDQwMDAxMDUwNjA2MDcwMzA0MDgwMDAxMDUwNTA2MDcwNzA5MDgwYTBhMGEwYjBiMGMwYzA5MDgwZDBlMGUwYjBmMGMwZzA5MGgwZDBlMGkwZjBmMGcwZzBoMGgwZDBqMGkwazBsMGwwbTBuMG4wajBqMGkwazBsMG8wbTBwMG4wcTBxMHEwazBvMG8wbTBwMHAiLCJ2IjoiMDAzMDEwMDAwMDMwMDAwMTAyMjAwMDAyMDAwMTAwMDAwMDAwMjAyMDMwMDAwMDAwMDAwMDAwMjEyMDIwMDAyMTAwMDAzMDEwMjAwMDAwMDAxIn19',
  steps: [
    // 1
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[0,3]] },
    // 2
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[1,2]] },
    // 3
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[3,2]] },
    // 4
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[5,3]] },
    // 5
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[6,2]] },
    // 6
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[7,3]] },
    // 7
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[8,3]] },
    // 8
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[9,1]] },
    // 9
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[11,2]] },
    // 10
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[12,3]] },
    // 11
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[13,3]] },
    // 12
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[14,2]] },
    // 13
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[16,3]] },
    // 14
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[19,1]] },
    // 15
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[20,2]] },
    // 16
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[21,2]] },
    // 17
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[22,3]] },
    // 18
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[24,2]] },
    // 19
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[25,1]] },
    // 20
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[26,2]] },
    // 21
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[28,2]] },
    // 22
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[29,3]] },
    // 23
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[30,1]] },
    // 24
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[31,1]] },
    // 25
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[32,3]] },
    // 26
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[33,1]] },
    // 27
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[34,3]] },
    // 28
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[35,2]] },
    // 29
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[37,1]] },
    // 30
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[39,1]] },
    // 31
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[41,2]] },
    // 32
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[42,3]] },
    // 33
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[43,2]] },
    // 34
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[44,1]] },
    // 35
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[45,2]] },
    // 36
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[46,3]] },
    // 37
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[47,1]] },
    // 38
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[48,2]] },
    // 39
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[49,1]] },
    // 40
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[50,3]] },
    // 41
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[51,3]] },
    // 42
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[52,1]] },
    // 43
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[53,1]] },
    // 44
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[57,3]] },
    // 45
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[59,2]] },
    // 46
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[60,1]] },
    // 47
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[61,2]] },
    // 48
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[64,1]] },
    // 49
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[65,3]] },
    // 50
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[66,1]] },
    // 51
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[67,2]] },
    // 52
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[69,2]] },
    // 53
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[71,2]] },
    // 54
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[73,3]] },
    // 55
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[74,1]] },
    // 56
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[75,2]] },
    // 57
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[76,1]] },
    // 58
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[77,2]] },
    // 59
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[78,3]] },
    // 60
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[79,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
