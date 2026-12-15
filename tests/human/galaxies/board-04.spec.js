// Galaxies, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('galaxies', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoiZ2FsYXhpZXMiLCJkIjp7InIiOjksImMiOjksImQiOiIxNS4xLDE0LjQsNy4xMiw1LjMsOC44LDE3LjE0LDExLjUsMTMuMTYsMTcuNSwzLjE0LDEuOCw1LjEzLDE2LjksMTIuMTEsNS42LDEuMTcsOS41LDkuMTcsMTUuMTMsNS45LDE1LjE3LDEzLjEzLDEuMTUsMTUuMTEsNS4xLDEuMSwzLjEsNy4xNywxNC43LDkuMTUsMy45LDkuMTEifX0',
  steps: [
    // 1
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[0,1]] },
    // 2
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[2,1]] },
    // 3
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[4,1]] },
    // 4
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[6,1]] },
    // 5
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[7,1]] },
    // 6
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[8,1]] },
    // 7
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[10,1]] },
    // 8
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[11,1]] },
    // 9
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[12,1]] },
    // 10
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[16,1]] },
    // 11
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[17,1]] },
    // 12
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[19,1]] },
    // 13
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[20,1]] },
    // 14
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[21,1]] },
    // 15
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[22,1]] },
    // 16
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[25,1]] },
    // 17
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[26,1]] },
    // 18
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[28,1]] },
    // 19
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[30,1]] },
    // 20
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[31,1]] },
    // 21
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[33,1]] },
    // 22
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[34,1]] },
    // 23
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[36,1]] },
    // 24
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[37,1]] },
    // 25
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[38,1]] },
    // 26
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[39,1]] },
    // 27
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[44,1]] },
    // 28
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[46,1]] },
    // 29
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[47,1]] },
    // 30
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[48,1]] },
    // 31
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[50,1]] },
    // 32
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[51,1]] },
    // 33
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[53,1]] },
    // 34
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[54,1]] },
    // 35
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[56,1]] },
    // 36
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[58,1]] },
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
      set: [[62,1]] },
    // 41
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[63,1]] },
    // 42
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[64,1]] },
    // 43
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[67,1]] },
    // 44
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[68,1]] },
    // 45
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[72,1]] },
    // 46
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[75,1]] },
    // 47
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[76,1]] },
    // 48
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[79,1]] },
    // 49
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[80,1]] },
    // 50
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[81,1]] },
    // 51
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[83,1]] },
    // 52
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[85,1]] },
    // 53
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[86,1]] },
    // 54
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[87,1]] },
    // 55
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[90,1]] },
    // 56
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[93,1]] },
    // 57
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[94,1]] },
    // 58
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[96,1]] },
    // 59
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[97,1]] },
    // 60
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[98,1]] },
    // 61
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[101,1]] },
    // 62
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[104,1]] },
    // 63
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[107,1]] },
    // 64
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[108,1]] },
    // 65
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[109,1]] },
    // 66
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[110,1]] },
    // 67
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[111,1]] },
    // 68
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[112,1]] },
    // 69
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[113,1]] },
    // 70
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[114,1]] },
    // 71
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[116,1]] },
    // 72
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[117,1]] },
    // 73
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[118,1]] },
    // 74
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[119,1]] },
    // 75
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[120,1]] },
    // 76
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[121,1]] },
    // 77
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[123,1]] },
    // 78
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[124,1]] },
    // 79
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[130,1]] },
    // 80
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[131,1]] },
    // 81
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[132,1]] },
    // 82
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[134,1]] },
    // 83
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[136,1]] },
    // 84
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[137,1]] },
    // 85
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[138,1]] },
    // 86
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[140,1]] },
    // 87
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[141,1]] },
    // 88
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[142,1]] },
    // 89
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[143,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
