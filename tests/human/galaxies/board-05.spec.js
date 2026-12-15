// Galaxies, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('galaxies', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoiZ2FsYXhpZXMiLCJkIjp7InIiOjEwLCJjIjoxMCwiZCI6IjcuMTQsMy4xMCw5LjEzLDEwLjEwLDcuMywxNi4xOCwxMy41LDEyLjIsNC41LDEuNSw1LjE3LDE3LjE1LDE2LjExLDE5LjEsMTQuMTMsMTcuNSwzLjEsMTMuNywxOS42LDExLjE5LDMuMTksMS4xNSw4LjE5LDEuMTcsNy43LDkuNywxLjE5LDkuMSwxOS4xMiwzLjcsMTEuMTcsMTcuMTMsOS41LDE1LjksMy4zLDEzLjE1LDUuMSJ9fQ',
  steps: [
    // 1
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[4,1]] },
    // 2
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[6,1]] },
    // 3
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[7,1]] },
    // 4
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[8,1]] },
    // 5
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[9,1]] },
    // 6
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[10,1]] },
    // 7
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[11,1]] },
    // 8
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[12,1]] },
    // 9
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[14,1]] },
    // 10
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[16,1]] },
    // 11
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[17,1]] },
    // 12
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[18,1]] },
    // 13
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[19,1]] },
    // 14
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[20,1]] },
    // 15
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[22,1]] },
    // 16
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[24,1]] },
    // 17
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[29,1]] },
    // 18
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[30,1]] },
    // 19
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[32,1]] },
    // 20
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[34,1]] },
    // 21
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[35,1]] },
    // 22
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[36,1]] },
    // 23
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[37,1]] },
    // 24
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[38,1]] },
    // 25
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[39,1]] },
    // 26
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[41,1]] },
    // 27
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[42,1]] },
    // 28
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[44,1]] },
    // 29
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[46,1]] },
    // 30
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[48,1]] },
    // 31
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[50,1]] },
    // 32
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[52,1]] },
    // 33
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[53,1]] },
    // 34
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[55,1]] },
    // 35
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[56,1]] },
    // 36
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[57,1]] },
    // 37
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[59,1]] },
    // 38
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[60,1]] },
    // 39
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[61,1]] },
    // 40
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[63,1]] },
    // 41
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[65,1]] },
    // 42
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[66,1]] },
    // 43
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[67,1]] },
    // 44
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[68,1]] },
    // 45
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[69,1]] },
    // 46
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[70,1]] },
    // 47
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[76,1]] },
    // 48
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[77,1]] },
    // 49
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[78,1]] },
    // 50
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[79,1]] },
    // 51
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[81,1]] },
    // 52
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[82,1]] },
    // 53
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[84,1]] },
    // 54
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[85,1]] },
    // 55
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[87,1]] },
    // 56
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[88,1]] },
    // 57
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[90,1]] },
    // 58
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[91,1]] },
    // 59
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[92,1]] },
    // 60
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[93,1]] },
    // 61
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[94,1]] },
    // 62
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[96,1]] },
    // 63
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[97,1]] },
    // 64
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[98,1]] },
    // 65
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[99,1]] },
    // 66
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[100,1]] },
    // 67
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[101,1]] },
    // 68
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[103,1]] },
    // 69
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[105,1]] },
    // 70
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[107,1]] },
    // 71
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[109,1]] },
    // 72
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[110,1]] },
    // 73
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[112,1]] },
    // 74
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[113,1]] },
    // 75
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[114,1]] },
    // 76
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[115,1]] },
    // 77
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[117,1]] },
    // 78
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[119,1]] },
    // 79
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[120,1]] },
    // 80
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[122,1]] },
    // 81
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[123,1]] },
    // 82
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[126,1]] },
    // 83
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[128,1]] },
    // 84
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[130,1]] },
    // 85
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[131,1]] },
    // 86
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[132,1]] },
    // 87
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[133,1]] },
    // 88
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[136,1]] },
    // 89
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[138,1]] },
    // 90
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[139,1]] },
    // 91
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[143,1]] },
    // 92
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[146,1]] },
    // 93
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[147,1]] },
    // 94
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[148,1]] },
    // 95
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[149,1]] },
    // 96
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[150,1]] },
    // 97
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[151,1]] },
    // 98
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[153,1]] },
    // 99
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[154,1]] },
    // 100
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[155,1]] },
    // 101
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[157,1]] },
    // 102
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[161,1]] },
    // 103
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[162,1]] },
    // 104
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[164,1]] },
    // 105
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[166,1]] },
    // 106
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[170,1]] },
    // 107
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[172,1]] },
    // 108
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[173,1]] },
    // 109
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[175,1]] },
    // 110
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[176,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
