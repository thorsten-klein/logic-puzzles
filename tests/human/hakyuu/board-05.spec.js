// Hakyuu, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hakyuu', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoiaGFreXV1IiwiZCI6eyJyIjoxMCwiYyI6MTAsImciOiIwMDAwMDAwMTAxMDEwMjAyMDMwMzA0MDQwMDAxMDUwNTA1MDUwMzAzMDQwNDA2MDcwNzA4MDUwOTBhMGIwYzBjMDYwNzA3MGQwZTA5MGEwYjBmMGYwNjA3MGQwZDBkMGcwZzBiMGYwZjA2MGgwaTBkMGowZzBnMGswZjBsMGwwbTBpMG4wbzBnMGswazBwMGwwcTBtMHIwbjBvMG8wazBzMHAwbDBxMG0wcjBvMG8wdDBrMHMwcDBwMHAwdTByMHYwdDB0MHQwdCIsInYiOiIwMDAwMTAwMDAwMDAwMDAwMDA0MDAzMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA1MDAwMDAwMDAwMDAwMDAwMDAwMTAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "Only 4 fits here, because of its region and the ripple rule.",
      set: [[0,4]] },
    // 2
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[1,1]] },
    // 3
    { hint: "Only 3 fits here, because of its region and the ripple rule.",
      set: [[2,3]] },
    // 4
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[3,2]] },
    // 5
    { hint: "Only 4 fits here, because of its region and the ripple rule.",
      set: [[5,4]] },
    // 6
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[6,2]] },
    // 7
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[7,1]] },
    // 8
    { hint: "Only 3 fits here, because of its region and the ripple rule.",
      set: [[8,3]] },
    // 9
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[9,1]] },
    // 10
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[10,1]] },
    // 11
    { hint: "Only 4 fits here, because of its region and the ripple rule.",
      set: [[11,4]] },
    // 12
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[12,2]] },
    // 13
    { hint: "Only 3 fits here, because of its region and the ripple rule.",
      set: [[13,3]] },
    // 14
    { hint: "Only 5 fits here, because of its region and the ripple rule.",
      set: [[14,5]] },
    // 15
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[15,2]] },
    // 16
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[16,1]] },
    // 17
    { hint: "Only 3 fits here, because of its region and the ripple rule.",
      set: [[17,3]] },
    // 18
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[19,2]] },
    // 19
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[20,2]] },
    // 20
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[22,1]] },
    // 21
    { hint: "Only 5 fits here, because of its region and the ripple rule.",
      set: [[23,5]] },
    // 22
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[24,2]] },
    // 23
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[25,1]] },
    // 24
    { hint: "Only 4 fits here, because of its region and the ripple rule.",
      set: [[26,4]] },
    // 25
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[27,1]] },
    // 26
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[28,2]] },
    // 27
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[29,1]] },
    // 28
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[30,1]] },
    // 29
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[31,2]] },
    // 30
    { hint: "Only 4 fits here, because of its region and the ripple rule.",
      set: [[32,4]] },
    // 31
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[33,1]] },
    // 32
    { hint: "Only 3 fits here, because of its region and the ripple rule.",
      set: [[34,3]] },
    // 33
    { hint: "Only 5 fits here, because of its region and the ripple rule.",
      set: [[35,5]] },
    // 34
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[36,1]] },
    // 35
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[37,2]] },
    // 36
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[38,1]] },
    // 37
    { hint: "Only 3 fits here, because of its region and the ripple rule.",
      set: [[39,3]] },
    // 38
    { hint: "Only 3 fits here, because of its region and the ripple rule.",
      set: [[40,3]] },
    // 39
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[41,1]] },
    // 40
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[42,2]] },
    // 41
    { hint: "Only 4 fits here, because of its region and the ripple rule.",
      set: [[43,4]] },
    // 42
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[44,1]] },
    // 43
    { hint: "Only 3 fits here, because of its region and the ripple rule.",
      set: [[45,3]] },
    // 44
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[46,2]] },
    // 45
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[47,1]] },
    // 46
    { hint: "Only 5 fits here, because of its region and the ripple rule.",
      set: [[48,5]] },
    // 47
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[49,2]] },
    // 48
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[50,2]] },
    // 49
    { hint: "Only 3 fits here, because of its region and the ripple rule.",
      set: [[52,3]] },
    // 50
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[53,1]] },
    // 51
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[54,2]] },
    // 52
    { hint: "Only 4 fits here, because of its region and the ripple rule.",
      set: [[55,4]] },
    // 53
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[56,1]] },
    // 54
    { hint: "Only 3 fits here, because of its region and the ripple rule.",
      set: [[57,3]] },
    // 55
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[58,2]] },
    // 56
    { hint: "Only 5 fits here, because of its region and the ripple rule.",
      set: [[59,5]] },
    // 57
    { hint: "Only 4 fits here, because of its region and the ripple rule.",
      set: [[60,4]] },
    // 58
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[61,2]] },
    // 59
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[62,1]] },
    // 60
    { hint: "Only 3 fits here, because of its region and the ripple rule.",
      set: [[63,3]] },
    // 61
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[64,1]] },
    // 62
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[65,2]] },
    // 63
    { hint: "Only 5 fits here, because of its region and the ripple rule.",
      set: [[66,5]] },
    // 64
    { hint: "Only 4 fits here, because of its region and the ripple rule.",
      set: [[67,4]] },
    // 65
    { hint: "Only 3 fits here, because of its region and the ripple rule.",
      set: [[68,3]] },
    // 66
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[69,1]] },
    // 67
    { hint: "Only 4 fits here, because of its region and the ripple rule.",
      set: [[71,4]] },
    // 68
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[72,2]] },
    // 69
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[73,1]] },
    // 70
    { hint: "Only 3 fits here, because of its region and the ripple rule.",
      set: [[74,3]] },
    // 71
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[75,1]] },
    // 72
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[76,2]] },
    // 73
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[77,1]] },
    // 74
    { hint: "Only 4 fits here, because of its region and the ripple rule.",
      set: [[78,4]] },
    // 75
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[79,2]] },
    // 76
    { hint: "Only 5 fits here, because of its region and the ripple rule.",
      set: [[80,5]] },
    // 77
    { hint: "Only 3 fits here, because of its region and the ripple rule.",
      set: [[81,3]] },
    // 78
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[82,1]] },
    // 79
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[83,2]] },
    // 80
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[84,1]] },
    // 81
    { hint: "Only 3 fits here, because of its region and the ripple rule.",
      set: [[85,3]] },
    // 82
    { hint: "Only 4 fits here, because of its region and the ripple rule.",
      set: [[86,4]] },
    // 83
    { hint: "Only 5 fits here, because of its region and the ripple rule.",
      set: [[87,5]] },
    // 84
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[88,2]] },
    // 85
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[89,1]] },
    // 86
    { hint: "Only 3 fits here, because of its region and the ripple rule.",
      set: [[90,3]] },
    // 87
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[91,2]] },
    // 88
    { hint: "Only 4 fits here, because of its region and the ripple rule.",
      set: [[92,4]] },
    // 89
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[93,1]] },
    // 90
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[94,2]] },
    // 91
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[95,1]] },
    // 92
    { hint: "Only 3 fits here, because of its region and the ripple rule.",
      set: [[96,3]] },
    // 93
    { hint: "Only 2 fits here, because of its region and the ripple rule.",
      set: [[97,2]] },
    // 94
    { hint: "Only 1 fits here, because of its region and the ripple rule.",
      set: [[98,1]] },
    // 95
    { hint: "Only 4 fits here, because of its region and the ripple rule.",
      set: [[99,4]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
