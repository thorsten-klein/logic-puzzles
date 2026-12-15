// Slitherlink, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('slitherlink', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoic2xpdGhlcmxpbmsiLCJkIjp7InIiOjksImMiOjksImciOiIuMS4wLjAuLi4uLi4uLi4uLi4yLjIuMC4uMC4yMS4zMzMuLjEuLi4uMS4xLi4xLjAuLi4uLi4uMC4uLjIuLjIuLi4wMS4uMTEyMi4yLjIwLi4iLCJzIjoiMDAwMDAwMDAwMDExMDAwMDAwMDAxMDAwMDAwMTAwMTAxMDAwMDAxMDEwMTExMDAwMDAwMDAwMDAwMDExMTAwMDAwMDExMDExMDAxMDAxMDAwMTEwMTEwMDAwMDAwMDAwMDAwMDAxMDEwMDAwMDAwMTEwMDAwMDAwMTAxMTExMTAwMDEwMDAwMDAwMDExMDAwMDAwMDAxMTAwMDEwMDEwMTEwMDAwMDEwMDAxMDExMDEwMDAwIn19',
  steps: [
    // 1
    { hint: "This 0 already has 0 lines. The other sides get crosses.",
      set: [[3,2],[12,2],[93,2],[94,2]] },
    // 2
    { hint: "This 0 already has 0 lines. The other sides get crosses.",
      set: [[5,2],[14,2],[95,2],[96,2]] },
    // 3
    { hint: "This 0 already has 0 lines. The other sides get crosses.",
      set: [[22,2],[31,2],[114,2],[115,2]] },
    // 4
    { hint: "This 0 already has 0 lines. The other sides get crosses.",
      set: [[25,2],[34,2],[117,2],[118,2]] },
    // 5
    { hint: "This 3 needs a line on every side that is still open.",
      set: [[40,1],[124,1],[125,1]] },
    // 6
    { hint: "This 1 already has 1 line. The other sides get crosses.",
      set: [[49,2],[134,2],[135,2]] },
    // 7
    { hint: "This 0 already has 0 lines. The other sides get crosses.",
      set: [[47,2],[56,2],[142,2],[143,2]] },
    // 8
    { hint: "This 0 already has 0 lines. The other sides get crosses.",
      set: [[55,2],[64,2],[151,2],[152,2]] },
    // 9
    { hint: "This 0 already has 0 lines. The other sides get crosses.",
      set: [[66,2],[75,2],[163,2],[164,2]] },
    // 10
    { hint: "This 0 already has 0 lines. The other sides get crosses.",
      set: [[78,2],[87,2],[176,2],[177,2]] },
    // 11
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[2,2]] },
    // 12
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[4,2]] },
    // 13
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[6,2]] },
    // 14
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[30,1]] },
    // 15
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[32,1]] },
    // 16
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[39,2]] },
    // 17
    { hint: "This 3 needs a line on every side that is still open.",
      set: [[123,1]] },
    // 18
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[29,2],[113,2]] },
    // 19
    { hint: "This 2 needs a line on every side that is still open.",
      set: [[20,1],[112,1]] },
    // 20
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[19,2],[102,2]] },
    // 21
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[41,2]] },
    // 22
    { hint: "This 3 needs a line on every side that is still open.",
      set: [[126,1]] },
    // 23
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[33,2],[116,2]] },
    // 24
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[127,2]] },
    // 25
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[86,2]] },
    // 26
    { hint: "This 2 needs a line on every side that is still open.",
      set: [[77,1],[175,1]] },
    // 27
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[76,2],[165,2]] },
    // 28
    { hint: "This 1 needs a line on every side that is still open.",
      set: [[67,1]] },
    // 29
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[154,1]] },
    // 30
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[174,2]] },
    // 31
    { hint: "This 2 needs a line on every side that is still open.",
      set: [[84,1],[173,1]] },
    // 32
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[74,1]] },
    // 33
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[166,1]] },
    // 34
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[83,2]] },
    // 35
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[85,1]] },
    // 36
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[88,2]] },
    // 37
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[10,1]] },
    // 38
    { hint: "This 1 already has 1 line. The other sides get crosses.",
      set: [[1,2],[91,2],[92,2]] },
    // 39
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[0,2]] },
    // 40
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[90,2]] },
    // 41
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[11,1]] },
    // 42
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[103,1]] },
    // 43
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[21,2]] },
    // 44
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[104,2]] },
    // 45
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[13,2]] },
    // 46
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[105,2]] },
    // 47
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[23,2]] },
    // 48
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[27,1]] },
    // 49
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[38,1]] },
    // 50
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[133,2]] },
    // 51
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[48,2]] },
    // 52
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[144,2]] },
    // 53
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[42,1]] },
    // 54
    { hint: "This 1 already has 1 line. The other sides get crosses.",
      set: [[51,2],[136,2],[137,2]] },
    // 55
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[43,1]] },
    // 56
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[44,1]] },
    // 57
    { hint: "This 1 already has 1 line. The other sides get crosses.",
      set: [[35,2],[128,2],[129,2]] },
    // 58
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[119,2]] },
    // 59
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[138,2]] },
    // 60
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[139,1]] },
    // 61
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[58,1]] },
    // 62
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[57,2]] },
    // 63
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[153,2]] },
    // 64
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[65,2]] },
    // 65
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[162,2]] },
    // 66
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[59,1]] },
    // 67
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[145,2],[155,2]] },
    // 68
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[50,2]] },
    // 69
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[146,2]] },
    // 70
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[68,1]] },
    // 71
    { hint: "This 2 already has 2 lines. The other sides get crosses.",
      set: [[156,2]] },
    // 72
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[60,1]] },
    // 73
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[69,2]] },
    // 74
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[70,1]] },
    // 75
    { hint: "This 1 already has 1 line. The other sides get crosses.",
      set: [[79,2],[167,2],[168,2]] },
    // 76
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[157,1]] },
    // 77
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[61,2],[147,2]] },
    // 78
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[52,2]] },
    // 79
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[71,1]] },
    // 80
    { hint: "This 1 already has 1 line. The other sides get crosses.",
      set: [[80,2],[169,2]] },
    // 81
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[158,2]] },
    // 82
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[159,1]] },
    // 83
    { hint: "This 2 already has 2 lines. The other sides get crosses.",
      set: [[62,2]] },
    // 84
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[148,2]] },
    // 85
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[53,2]] },
    // 86
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[149,1]] },
    // 87
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[178,2]] },
    // 88
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[179,2]] },
    // 89
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[89,2]] },
    // 90
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[81,1]] },
    // 91
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[170,1]] },
    // 92
    { hint: "This 2 already has 2 lines. The other sides get crosses.",
      set: [[72,2],[171,2]] },
    // 93
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[160,1]] },
    // 94
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[82,1]] },
    // 95
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[172,1]] },
    // 96
    { hint: "This 2 already has 2 lines. The other sides get crosses.",
      set: [[73,2]] },
    // 97
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[161,2]] },
    // 98
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[63,2]] },
    // 99
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[150,1]] },
    // 100
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[101,1]] },
    // 101
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[9,2]] },
    // 102
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[100,2]] },
    // 103
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[111,1]] },
    // 104
    { hint: "This 2 already has 2 lines. The other sides get crosses.",
      set: [[18,2],[110,2]] },
    // 105
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[120,1]] },
    // 106
    { hint: "This 2 already has 2 lines. The other sides get crosses.",
      set: [[36,2],[121,2]] },
    // 107
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[28,2]] },
    // 108
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[122,1]] },
    // 109
    { hint: "This 1 already has 1 line. The other sides get crosses.",
      set: [[37,2]] },
    // 110
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[130,1]] },
    // 111
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[131,2]] },
    // 112
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[132,2]] },
    // 113
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[46,2]] },
    // 114
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[140,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
