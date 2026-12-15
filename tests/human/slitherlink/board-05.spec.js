// Slitherlink, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('slitherlink', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoic2xpdGhlcmxpbmsiLCJkIjp7InIiOjEwLCJjIjoxMCwiZyI6IjAuMjIuLjIyMi4uLjIuLjAwLi4uLjAuMy4wMTMzLi4uLi4uLi4uLi4wLjIxLi4uLi4uLi4xLi4wLi4zMS4yLjExLi4wMy4uMTEuLi4uLi4uLi4uMDEuMi4wLi4uLi4wLjAuLi4iLCJzIjoiMDAxMTAxMTAwMTAwMDAxMDAxMTAwMDExMDAwMTAxMDAwMTAwMDAxMDAwMDAwMDAxMTEwMTEwMDAwMDExMDAwMDAwMDAxMDAxMTExMDAwMTAwMDAwMDAxMTAwMDAwMDAxMDAwMDAwMDAwMDAwMDAwMDEwMTEwMTAxMTAwMTAwMDAwMDAxMDAwMDEwMDExMTAwMDAxMDAwMTAwMDAwMDEwMDAwMDAxMDEwMDAwMDAxMDAwMTAwMDAwMDAxMDAwMDAwMTAwMTAwMDAwMDAxMTAwMDAwMDAwMDAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "This 0 already has 0 lines. The other sides get crosses.",
      set: [[0,2],[10,2],[110,2],[111,2]] },
    // 2
    { hint: "This 0 already has 0 lines. The other sides get crosses.",
      set: [[15,2],[25,2],[126,2],[127,2]] },
    // 3
    { hint: "This 0 already has 0 lines. The other sides get crosses.",
      set: [[16,2],[26,2],[128,2]] },
    // 4
    { hint: "This 0 already has 0 lines. The other sides get crosses.",
      set: [[21,2],[31,2],[133,2],[134,2]] },
    // 5
    { hint: "This 0 already has 0 lines. The other sides get crosses.",
      set: [[35,2],[137,2],[138,2]] },
    // 6
    { hint: "This 0 already has 0 lines. The other sides get crosses.",
      set: [[40,2],[50,2],[154,2],[155,2]] },
    // 7
    { hint: "This 0 already has 0 lines. The other sides get crosses.",
      set: [[55,2],[65,2],[170,2],[171,2]] },
    // 8
    { hint: "This 0 already has 0 lines. The other sides get crosses.",
      set: [[67,2],[77,2],[183,2],[184,2]] },
    // 9
    { hint: "This 3 needs a line on every side that is still open.",
      set: [[68,1],[78,1],[185,1]] },
    // 10
    { hint: "This 0 already has 0 lines. The other sides get crosses.",
      set: [[83,2],[93,2],[201,2],[202,2]] },
    // 11
    { hint: "This 0 already has 0 lines. The other sides get crosses.",
      set: [[88,2],[98,2],[206,2],[207,2]] },
    // 12
    { hint: "This 0 already has 0 lines. The other sides get crosses.",
      set: [[94,2],[104,2],[213,2],[214,2]] },
    // 13
    { hint: "This 0 already has 0 lines. The other sides get crosses.",
      set: [[96,2],[106,2],[215,2],[216,2]] },
    // 14
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[1,2]] },
    // 15
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[121,2]] },
    // 16
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[116,2]] },
    // 17
    { hint: "This 2 needs a line on every side that is still open.",
      set: [[6,1],[117,1]] },
    // 18
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[5,1]] },
    // 19
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[7,2]] },
    // 20
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[17,1]] },
    // 21
    { hint: "This 2 already has 2 lines. The other sides get crosses.",
      set: [[118,2]] },
    // 22
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[8,2]] },
    // 23
    { hint: "This 2 needs a line on every side that is still open.",
      set: [[18,1],[119,1]] },
    // 24
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[9,1]] },
    // 25
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[120,1]] },
    // 26
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[129,2]] },
    // 27
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[19,2],[130,2]] },
    // 28
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[131,1]] },
    // 29
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[24,2]] },
    // 30
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[143,2]] },
    // 31
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[165,2]] },
    // 32
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[173,1]] },
    // 33
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[69,2],[174,2]] },
    // 34
    { hint: "This 3 needs a line on every side that is still open.",
      set: [[58,1]] },
    // 35
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[57,2],[162,2]] },
    // 36
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[195,1]] },
    // 37
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[79,2],[196,2]] },
    // 38
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[87,1]] },
    // 39
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[89,2]] },
    // 40
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[103,2]] },
    // 41
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[105,2]] },
    // 42
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[107,2]] },
    // 43
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[2,1]] },
    // 44
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[112,1]] },
    // 45
    { hint: "This 2 already has 2 lines. The other sides get crosses.",
      set: [[12,2],[113,2]] },
    // 46
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[3,1]] },
    // 47
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[14,1]] },
    // 48
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[115,1]] },
    // 49
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[4,2]] },
    // 50
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[114,1]] },
    // 51
    { hint: "This 2 already has 2 lines. The other sides get crosses.",
      set: [[13,2]] },
    // 52
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[124,2]] },
    // 53
    { hint: "This 2 needs a line on every side that is still open.",
      set: [[22,1],[123,1]] },
    // 54
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[11,2]] },
    // 55
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[122,2]] },
    // 56
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[125,2]] },
    // 57
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[20,2]] },
    // 58
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[132,2]] },
    // 59
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[30,2]] },
    // 60
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[144,2]] },
    // 61
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[41,2]] },
    // 62
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[23,1]] },
    // 63
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[135,2]] },
    // 64
    { hint: "This 3 needs a line on every side that is still open.",
      set: [[33,1],[136,1]] },
    // 65
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[34,2],[147,2]] },
    // 66
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[148,2]] },
    // 67
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[27,1]] },
    // 68
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[139,1]] },
    // 69
    { hint: "This 1 already has 1 line. The other sides get crosses.",
      set: [[36,2]] },
    // 70
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[149,2]] },
    // 71
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[29,1]] },
    // 72
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[142,2]] },
    // 73
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[38,1]] },
    // 74
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[47,1]] },
    // 75
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[48,1]] },
    // 76
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[151,2]] },
    // 77
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[49,1]] },
    // 78
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[152,2],[163,2]] },
    // 79
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[59,1]] },
    // 80
    { hint: "This 1 already has 1 line. The other sides get crosses.",
      set: [[175,2]] },
    // 81
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[164,1]] },
    // 82
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[153,2]] },
    // 83
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[39,2]] },
    // 84
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[141,1]] },
    // 85
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[28,2]] },
    // 86
    { hint: "This 3 needs a line on every side that is still open.",
      set: [[140,1]] },
    // 87
    { hint: "This 3 already has 3 lines. The other sides get crosses.",
      set: [[37,2]] },
    // 88
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[150,1]] },
    // 89
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[46,2],[161,2]] },
    // 90
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[186,2]] },
    // 91
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[197,2]] },
    // 92
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[208,2]] },
    // 93
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[51,1]] },
    // 94
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[166,1]] },
    // 95
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[52,1]] },
    // 96
    { hint: "This 1 already has 1 line. The other sides get crosses.",
      set: [[62,2],[167,2],[168,2]] },
    // 97
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[156,2]] },
    // 98
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[71,1]] },
    // 99
    { hint: "This 1 already has 1 line. The other sides get crosses.",
      set: [[81,2],[188,2],[189,2]] },
    // 100
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[72,1]] },
    // 101
    { hint: "This 1 already has 1 line. The other sides get crosses.",
      set: [[82,2],[190,2]] },
    // 102
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[178,2]] },
    // 103
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[61,2]] },
    // 104
    { hint: "This 2 needs a line on every side that is still open.",
      set: [[177,1]] },
    // 105
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[60,2]] },
    // 106
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[176,2]] },
    // 107
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[70,2]] },
    // 108
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[187,2]] },
    // 109
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[200,2]] },
    // 110
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[73,1]] },
    // 111
    { hint: "This 1 already has 1 line. The other sides get crosses.",
      set: [[63,2],[179,2],[180,2]] },
    // 112
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[74,1]] },
    // 113
    { hint: "This 1 already has 1 line. The other sides get crosses.",
      set: [[64,2],[181,2]] },
    // 114
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[169,2]] },
    // 115
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[191,2]] },
    // 116
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[84,2]] },
    // 117
    { hint: "This 1 needs a line on every side that is still open.",
      set: [[203,1]] },
    // 118
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[95,1]] },
    // 119
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[204,1]] },
    // 120
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[86,1]] },
    // 121
    { hint: "This 2 already has 2 lines. The other sides get crosses.",
      set: [[205,2]] },
    // 122
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[85,2],[193,2]] },
    // 123
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[192,1]] },
    // 124
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[75,2]] },
    // 125
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[194,2]] },
    // 126
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[76,2]] },
    // 127
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[182,2]] },
    // 128
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[66,2]] },
    // 129
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[172,2]] },
    // 130
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[56,2]] },
    // 131
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[160,2]] },
    // 132
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[45,2]] },
    // 133
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[97,2]] },
    // 134
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[217,2]] },
    // 135
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[108,2]] },
    // 136
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[146,1]] },
    // 137
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[32,2]] },
    // 138
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[145,2]] },
    // 139
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[42,2]] },
    // 140
    { hint: "This 2 needs a line on every side that is still open.",
      set: [[157,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
