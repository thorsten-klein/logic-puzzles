// Suguru, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('suguru', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoic3VndXJ1IiwiZCI6eyJyIjoxMCwiYyI6MTAsImciOiIwMDAwMDAwMTAyMDIwMzA0MDQwNTAwMDAwNjA2MDIwMzAzMDQwNDA0MDcwNzA2MDYwODA5MDMwMzBhMGEwNzA3MDYwYjA5MDkwYzBjMGEwYTBkMDcwZTBiMGIwOTA5MGMwYzBmMGQwZDBlMGUwZTBnMGcwZzBjMGYwaDBkMGUwaTBpMGcwZzBqMGYwZjBoMGswazBpMGkwaTBsMGowbTBmMGgwazBuMG4wbjBsMGwwajBtMG0waDBvMG8wbjBuMGwwbDBqMG0wbSIsInYiOiIwMDUwMDAzMDQwNDAwMDAwMDAwMDAwMDAwMDAwMTAwMDAwMDUwMDAwMDAwMDAwMDAwNDAwMTAwMjQwMDAwMDAwMDAwMDAwMDAwMDQwMDAwMDAwMDAwMDAyMDAxMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[0,2]] },
    // 2
    { hint: "Only 3 fits here, because of its region and the touching cells.",
      set: [[1,3]] },
    // 3
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[3,1]] },
    // 4
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[4,2]] },
    // 5
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[5,1]] },
    // 6
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[7,1]] },
    // 7
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[9,1]] },
    // 8
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[11,1]] },
    // 9
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[12,2]] },
    // 10
    { hint: "Only 4 fits here, because of its region and the touching cells.",
      set: [[13,4]] },
    // 11
    { hint: "Only 3 fits here, because of its region and the touching cells.",
      set: [[14,3]] },
    // 12
    { hint: "Only 5 fits here, because of its region and the touching cells.",
      set: [[15,5]] },
    // 13
    { hint: "Only 4 fits here, because of its region and the touching cells.",
      set: [[16,4]] },
    // 14
    { hint: "Only 5 fits here, because of its region and the touching cells.",
      set: [[17,5]] },
    // 15
    { hint: "Only 3 fits here, because of its region and the touching cells.",
      set: [[18,3]] },
    // 16
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[19,2]] },
    // 17
    { hint: "Only 3 fits here, because of its region and the touching cells.",
      set: [[20,3]] },
    // 18
    { hint: "Only 5 fits here, because of its region and the touching cells.",
      set: [[21,5]] },
    // 19
    { hint: "Only 3 fits here, because of its region and the touching cells.",
      set: [[22,3]] },
    // 20
    { hint: "Only 5 fits here, because of its region and the touching cells.",
      set: [[23,5]] },
    // 21
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[24,1]] },
    // 22
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[25,2]] },
    // 23
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[26,1]] },
    // 24
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[27,2]] },
    // 25
    { hint: "Only 4 fits here, because of its region and the touching cells.",
      set: [[29,4]] },
    // 26
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[30,1]] },
    // 27
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[31,2]] },
    // 28
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[32,1]] },
    // 29
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[33,2]] },
    // 30
    { hint: "Only 4 fits here, because of its region and the touching cells.",
      set: [[34,4]] },
    // 31
    { hint: "Only 4 fits here, because of its region and the touching cells.",
      set: [[36,4]] },
    // 32
    { hint: "Only 5 fits here, because of its region and the touching cells.",
      set: [[37,5]] },
    // 33
    { hint: "Only 3 fits here, because of its region and the touching cells.",
      set: [[38,3]] },
    // 34
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[39,2]] },
    // 35
    { hint: "Only 3 fits here, because of its region and the touching cells.",
      set: [[40,3]] },
    // 36
    { hint: "Only 4 fits here, because of its region and the touching cells.",
      set: [[41,4]] },
    // 37
    { hint: "Only 5 fits here, because of its region and the touching cells.",
      set: [[42,5]] },
    // 38
    { hint: "Only 3 fits here, because of its region and the touching cells.",
      set: [[43,3]] },
    // 39
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[44,1]] },
    // 40
    { hint: "Only 3 fits here, because of its region and the touching cells.",
      set: [[45,3]] },
    // 41
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[46,1]] },
    // 42
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[47,2]] },
    // 43
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[48,1]] },
    // 44
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[50,1]] },
    // 45
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[51,2]] },
    // 46
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[53,2]] },
    // 47
    { hint: "Only 4 fits here, because of its region and the touching cells.",
      set: [[54,4]] },
    // 48
    { hint: "Only 5 fits here, because of its region and the touching cells.",
      set: [[57,5]] },
    // 49
    { hint: "Only 3 fits here, because of its region and the touching cells.",
      set: [[58,3]] },
    // 50
    { hint: "Only 5 fits here, because of its region and the touching cells.",
      set: [[59,5]] },
    // 51
    { hint: "Only 3 fits here, because of its region and the touching cells.",
      set: [[60,3]] },
    // 52
    { hint: "Only 4 fits here, because of its region and the touching cells.",
      set: [[61,4]] },
    // 53
    { hint: "Only 3 fits here, because of its region and the touching cells.",
      set: [[62,3]] },
    // 54
    { hint: "Only 5 fits here, because of its region and the touching cells.",
      set: [[63,5]] },
    // 55
    { hint: "Only 3 fits here, because of its region and the touching cells.",
      set: [[64,3]] },
    // 56
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[65,1]] },
    // 57
    { hint: "Only 3 fits here, because of its region and the touching cells.",
      set: [[66,3]] },
    // 58
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[67,1]] },
    // 59
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[68,2]] },
    // 60
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[69,1]] },
    // 61
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[70,2]] },
    // 62
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[71,1]] },
    // 63
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[72,2]] },
    // 64
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[73,1]] },
    // 65
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[75,2]] },
    // 66
    { hint: "Only 5 fits here, because of its region and the touching cells.",
      set: [[76,5]] },
    // 67
    { hint: "Only 4 fits here, because of its region and the touching cells.",
      set: [[77,4]] },
    // 68
    { hint: "Only 5 fits here, because of its region and the touching cells.",
      set: [[78,5]] },
    // 69
    { hint: "Only 3 fits here, because of its region and the touching cells.",
      set: [[79,3]] },
    // 70
    { hint: "Only 4 fits here, because of its region and the touching cells.",
      set: [[80,4]] },
    // 71
    { hint: "Only 3 fits here, because of its region and the touching cells.",
      set: [[81,3]] },
    // 72
    { hint: "Only 4 fits here, because of its region and the touching cells.",
      set: [[82,4]] },
    // 73
    { hint: "Only 3 fits here, because of its region and the touching cells.",
      set: [[83,3]] },
    // 74
    { hint: "Only 5 fits here, because of its region and the touching cells.",
      set: [[84,5]] },
    // 75
    { hint: "Only 3 fits here, because of its region and the touching cells.",
      set: [[85,3]] },
    // 76
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[86,1]] },
    // 77
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[88,1]] },
    // 78
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[89,2]] },
    // 79
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[91,2]] },
    // 80
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[92,1]] },
    // 81
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[93,2]] },
    // 82
    { hint: "Only 1 fits here, because of its region and the touching cells.",
      set: [[94,1]] },
    // 83
    { hint: "Only 2 fits here, because of its region and the touching cells.",
      set: [[95,2]] },
    // 84
    { hint: "Only 4 fits here, because of its region and the touching cells.",
      set: [[96,4]] },
    // 85
    { hint: "Only 3 fits here, because of its region and the touching cells.",
      set: [[97,3]] },
    // 86
    { hint: "Only 4 fits here, because of its region and the touching cells.",
      set: [[98,4]] },
    // 87
    { hint: "Only 3 fits here, because of its region and the touching cells.",
      set: [[99,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
