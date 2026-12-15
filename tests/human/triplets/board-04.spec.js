// Triplets, board 04 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('triplets', 4, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoidHJpcGxldHMiLCJkIjp7Im4iOjEyLCJnIjoiMDAwMTAxMDIwMjAzMDQwNTA1MDUwNjA2MDAwMDAxMDIwNzAzMDQwNDA4MDkwNjBhMGIwYjBiMDcwNzAzMGMwZDA4MDkwOTBhMGUwZjBmMGYwZzBjMGMwZDA4MGgwaTBhMGUwZTBqMGowZzBrMGwwZDBoMGgwaTBpMG0wbTBqMG4wZzBrMGwwbDBvMHAwcDBwMG0wcTBxMG4wbjBrMHIwbzBvMHMwdDB0MHUwcTB2MHcwdzB4MHIwcjBzMHMwdDB5MHUwejB2MHYwdzB4MTAxMDExMTIxMjB5MHUwejB6MTMxMzB4MTAxNDExMTExMjB5MTUxNTE1MTMxNjE3MTQxNDE4MTgxODE5MWExYTFhMTYxNjE3MTcxYjFiMWIxOTE5IiwidiI6IjAwMzAwMTAwMDEzMDAwMDMwMDAwMDMwMDAwMjAwMDAzMDAwMjIwMzAwMDAwMDMwMDAwMDAwMDAwMDAwMDAwMDAwMjAwMDMwMDAwMDAwMDEwMDAwMDAwMDAzMDAwMDAxMDAwMDAwMDAwMDIzMDAwMDEwMDAwMDAwMzAwMDAzMTAwMDAwMTMzMDAwMjAwMDAyMCJ9fQ',
  steps: [
    // 1
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[0,1]] },
    // 2
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[1,2]] },
    // 3
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[3,1]] },
    // 4
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[4,2]] },
    // 5
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[6,2]] },
    // 6
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[7,3]] },
    // 7
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[8,2]] },
    // 8
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[11,1]] },
    // 9
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[12,2]] },
    // 10
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[13,3]] },
    // 11
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[14,1]] },
    // 12
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[16,1]] },
    // 13
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[17,3]] },
    // 14
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[18,2]] },
    // 15
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[19,2]] },
    // 16
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[20,1]] },
    // 17
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[22,2]] },
    // 18
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[23,3]] },
    // 19
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[24,3]] },
    // 20
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[25,1]] },
    // 21
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[27,1]] },
    // 22
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[28,1]] },
    // 23
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[29,2]] },
    // 24
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[30,1]] },
    // 25
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[32,1]] },
    // 26
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[33,2]] },
    // 27
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[34,1]] },
    // 28
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[37,3]] },
    // 29
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[39,3]] },
    // 30
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[40,2]] },
    // 31
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[41,1]] },
    // 32
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[42,1]] },
    // 33
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[43,2]] },
    // 34
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[44,1]] },
    // 35
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[46,2]] },
    // 36
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[47,1]] },
    // 37
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[48,3]] },
    // 38
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[49,1]] },
    // 39
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[50,2]] },
    // 40
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[51,2]] },
    // 41
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[52,1]] },
    // 42
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[53,2]] },
    // 43
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[54,3]] },
    // 44
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[55,1]] },
    // 45
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[56,2]] },
    // 46
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[57,1]] },
    // 47
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[58,2]] },
    // 48
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[59,2]] },
    // 49
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[60,2]] },
    // 50
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[61,3]] },
    // 51
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[62,2]] },
    // 52
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[63,1]] },
    // 53
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[64,3]] },
    // 54
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[66,3]] },
    // 55
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[67,3]] },
    // 56
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[68,1]] },
    // 57
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[70,3]] },
    // 58
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[71,3]] },
    // 59
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[72,1]] },
    // 60
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[73,2]] },
    // 61
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[74,3]] },
    // 62
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[75,1]] },
    // 63
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[76,1]] },
    // 64
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[77,2]] },
    // 65
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[79,2]] },
    // 66
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[80,3]] },
    // 67
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[81,2]] },
    // 68
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[82,1]] },
    // 69
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[83,1]] },
    // 70
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[84,3]] },
    // 71
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[85,1]] },
    // 72
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[86,2]] },
    // 73
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[87,3]] },
    // 74
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[89,1]] },
    // 75
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[90,2]] },
    // 76
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[91,3]] },
    // 77
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[92,1]] },
    // 78
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[93,3]] },
    // 79
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[95,2]] },
    // 80
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[96,2]] },
    // 81
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[97,3]] },
    // 82
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[98,2]] },
    // 83
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[99,2]] },
    // 84
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[100,3]] },
    // 85
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[101,2]] },
    // 86
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[102,1]] },
    // 87
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[103,1]] },
    // 88
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[104,3]] },
    // 89
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[107,1]] },
    // 90
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[108,1]] },
    // 91
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[109,3]] },
    // 92
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[110,3]] },
    // 93
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[112,1]] },
    // 94
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[113,3]] },
    // 95
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[114,1]] },
    // 96
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[115,2]] },
    // 97
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[116,3]] },
    // 98
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[117,3]] },
    // 99
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[118,1]] },
    // 100
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[120,2]] },
    // 101
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[121,2]] },
    // 102
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[122,2]] },
    // 103
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[123,1]] },
    // 104
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[126,2]] },
    // 105
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[127,2]] },
    // 106
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[128,1]] },
    // 107
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[129,2]] },
    // 108
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[130,3]] },
    // 109
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[134,3]] },
    // 110
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[135,2]] },
    // 111
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[136,1]] },
    // 112
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[138,3]] },
    // 113
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[139,1]] },
    // 114
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[140,2]] },
    // 115
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[141,3]] },
    // 116
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[143,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
