// Triplets, board 05 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('triplets', 5, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoidHJpcGxldHMiLCJkIjp7Im4iOjEyLCJnIjoiMDAwMTAyMDIwMzAzMDMwNDA1MDYwNzA3MDAwMTAxMDIwODA5MDkwNDA1MDYwNzBhMDAwYjBiMDgwODBjMDkwNDA1MDYwZDBhMGUwYjBmMGYwZjBjMGcwZzBnMGgwZDBhMGUwaTBqMGowajBjMGswazBoMGgwZDBsMGUwaTBpMG0wbTBuMGswbzBvMHAwbDBsMHEwcTByMHIwbTBuMG4wczBvMHAwcDB0MHUwcTByMHYwdjB2MHcwczBzMHgwdDB0MHUweTB6MTAxMTB3MHcxMjEzMHgweDE0MHUweTB6MTAxMTE1MTUxMjEzMTMxNDE0MTYweTB6MTAxMTE1MTcxMjE4MTkxOTFhMTYxNjFiMWIxYjE3MTcxODE4MTkxYTFhIiwidiI6IjMxMDAwMjAwMDAwMTAwMDAwMTAxMDAzMDAwMDAxMDAwMDAyMDAwMzAwMDAwMDEwMDAwMDAwMDAyMDAwMDAwMDIwMDAwMDAwMDAwMTAwMDAwMDAwMjAyMDAzMDAwMDAwMDMwMDAyMDAwMDAwMjAwMDAwMzAwMDEwMDAwMjAwMDAwMDAwMjEzMDAwMDAyMDAwMiJ9fQ',
  steps: [
    // 1
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[2,3]] },
    // 2
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[3,2]] },
    // 3
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[4,3]] },
    // 4
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[6,1]] },
    // 5
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[7,3]] },
    // 6
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[8,2]] },
    // 7
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[9,1]] },
    // 8
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[10,2]] },
    // 9
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[12,1]] },
    // 10
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[13,3]] },
    // 11
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[14,2]] },
    // 12
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[15,1]] },
    // 13
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[16,2]] },
    // 14
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[18,2]] },
    // 15
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[20,3]] },
    // 16
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[21,2]] },
    // 17
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[23,2]] },
    // 18
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[24,2]] },
    // 19
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[25,1]] },
    // 20
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[26,1]] },
    // 21
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[27,3]] },
    // 22
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[29,2]] },
    // 23
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[30,3]] },
    // 24
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[31,2]] },
    // 25
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[32,1]] },
    // 26
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[33,3]] },
    // 27
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[35,3]] },
    // 28
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[36,3]] },
    // 29
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[37,1]] },
    // 30
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[39,1]] },
    // 31
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[40,2]] },
    // 32
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[41,1]] },
    // 33
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[42,2]] },
    // 34
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[43,1]] },
    // 35
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[44,3]] },
    // 36
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[46,2]] },
    // 37
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[47,1]] },
    // 38
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[48,2]] },
    // 39
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[49,3]] },
    // 40
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[50,2]] },
    // 41
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[51,3]] },
    // 42
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[52,1]] },
    // 43
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[53,3]] },
    // 44
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[54,1]] },
    // 45
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[56,1]] },
    // 46
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[57,1]] },
    // 47
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[58,2]] },
    // 48
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[59,3]] },
    // 49
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[60,1]] },
    // 50
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[61,3]] },
    // 51
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[62,3]] },
    // 52
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[64,2]] },
    // 53
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[65,1]] },
    // 54
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[66,3]] },
    // 55
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[67,1]] },
    // 56
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[68,3]] },
    // 57
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[69,2]] },
    // 58
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[70,3]] },
    // 59
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[71,3]] },
    // 60
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[72,2]] },
    // 61
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[73,2]] },
    // 62
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[75,1]] },
    // 63
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[76,2]] },
    // 64
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[77,1]] },
    // 65
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[78,1]] },
    // 66
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[79,3]] },
    // 67
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[80,2]] },
    // 68
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[81,3]] },
    // 69
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[82,1]] },
    // 70
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[84,3]] },
    // 71
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[86,1]] },
    // 72
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[87,3]] },
    // 73
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[89,3]] },
    // 74
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[90,2]] },
    // 75
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[91,3]] },
    // 76
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[92,3]] },
    // 77
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[93,2]] },
    // 78
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[94,3]] },
    // 79
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[95,1]] },
    // 80
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[97,1]] },
    // 81
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[98,2]] },
    // 82
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[99,1]] },
    // 83
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[101,1]] },
    // 84
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[102,3]] },
    // 85
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[103,2]] },
    // 86
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[104,1]] },
    // 87
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[105,3]] },
    // 88
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[106,1]] },
    // 89
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[108,3]] },
    // 90
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[109,1]] },
    // 91
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[110,2]] },
    // 92
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[111,1]] },
    // 93
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[112,2]] },
    // 94
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[114,2]] },
    // 95
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[115,3]] },
    // 96
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[116,1]] },
    // 97
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[118,3]] },
    // 98
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[119,1]] },
    // 99
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[120,2]] },
    // 100
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[121,1]] },
    // 101
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[123,1]] },
    // 102
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[124,2]] },
    // 103
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[125,1]] },
    // 104
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[126,3]] },
    // 105
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[127,1]] },
    // 106
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[128,3]] },
    // 107
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[129,2]] },
    // 108
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[130,1]] },
    // 109
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[134,1]] },
    // 110
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[135,2]] },
    // 111
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[136,3]] },
    // 112
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[137,2]] },
    // 113
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[138,1]] },
    // 114
    { hint: "Only ■ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[140,1]] },
    // 115
    { hint: "Only ▲ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[141,3]] },
    // 116
    { hint: "Only ⬤ fits here: its region must be all the same or all different, and neighbours across borders differ.",
      set: [[142,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
