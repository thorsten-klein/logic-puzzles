// Slitherlink, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('slitherlink', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoic2xpdGhlcmxpbmsiLCJkIjp7InIiOjgsImMiOjgsImciOiIuLi4uMTIuLi4uMTIuLi4uLjEuMjEwMi4uMy4yLi4wLjAuLi4uLjIuLi4xMzEuMi4uMC4uLi4yLi4xLjEuLjMuIiwicyI6IjAwMDExMTAwMDAwMDAwMDAwMDAxMDAxMDAxMTAwMDAxMDEwMDAwMDEwMTAwMDAxMDEwMDEwMDAwMDAwMDAwMTAxMTExMTExMDAwMDEwMDEwMDAwMDEwMDEwMDAwMDAxMDAxMDAxMDExMDAwMTAwMTExMDAxMDAxMDExMDEwMDEwMDAwMDEwMDEwMDAwMDAxMCJ9fQ',
  steps: [
    // 1
    { hint: "This 0 already has 0 lines. The other sides get crosses.",
      set: [[21,2],[29,2],[95,2],[96,2]] },
    // 2
    { hint: "This 0 already has 0 lines. The other sides get crosses.",
      set: [[30,2],[38,2],[105,2],[106,2]] },
    // 3
    { hint: "This 2 needs a line on every side that is still open.",
      set: [[22,1],[97,1]] },
    // 4
    { hint: "This 0 already has 0 lines. The other sides get crosses.",
      set: [[32,2],[40,2],[108,2],[109,2]] },
    // 5
    { hint: "This 0 already has 0 lines. The other sides get crosses.",
      set: [[49,2],[57,2],[127,2],[128,2]] },
    // 6
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[87,1]] },
    // 7
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[23,2],[88,2]] },
    // 8
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[31,1]] },
    // 9
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[99,2]] },
    // 10
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[117,2]] },
    // 11
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[3,1]] },
    // 12
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[4,1]] },
    // 13
    { hint: "This 1 already has 1 line. The other sides get crosses.",
      set: [[12,2],[76,2],[77,2]] },
    // 14
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[5,1]] },
    // 15
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[19,1]] },
    // 16
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[25,1]] },
    // 17
    { hint: "This 1 already has 1 line. The other sides get crosses.",
      set: [[17,2],[91,2],[92,2]] },
    // 18
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[26,1]] },
    // 19
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[101,2]] },
    // 20
    { hint: "This 3 needs a line on every side that is still open.",
      set: [[33,1],[100,1]] },
    // 21
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[24,2]] },
    // 22
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[90,2]] },
    // 23
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[39,1]] },
    // 24
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[115,1]] },
    // 25
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[41,1]] },
    // 26
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[118,1]] },
    // 27
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[48,1]] },
    // 28
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[126,1]] },
    // 29
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[46,1]] },
    // 30
    { hint: "This 2 already has 2 lines. The other sides get crosses.",
      set: [[114,2]] },
    // 31
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[37,2]] },
    // 32
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[47,2],[124,2]] },
    // 33
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[51,1]] },
    // 34
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[62,1]] },
    // 35
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[64,1]] },
    // 36
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[135,1]] },
    // 37
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[56,2]] },
    // 38
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[136,2]] },
    // 39
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[65,1]] },
    // 40
    { hint: "This 1 already has 1 line. The other sides get crosses.",
      set: [[137,2]] },
    // 41
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[58,2]] },
    // 42
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[66,1]] },
    // 43
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[67,1]] },
    // 44
    { hint: "This 1 already has 1 line. The other sides get crosses.",
      set: [[59,2],[138,2],[139,2]] },
    // 45
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[129,2]] },
    // 46
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[68,1]] },
    // 47
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[69,1]] },
    // 48
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[140,2]] },
    // 49
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[70,1]] },
    // 50
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[141,2]] },
    // 51
    { hint: "This 3 needs a line on every side that is still open.",
      set: [[142,1]] },
    // 52
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[63,2],[133,2]] },
    // 53
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[71,2]] },
    // 54
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[143,2]] },
    // 55
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[134,2]] },
    // 56
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[75,1]] },
    // 57
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[2,2]] },
    // 58
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[78,1]] },
    // 59
    { hint: "This 2 already has 2 lines. The other sides get crosses.",
      set: [[13,2]] },
    // 60
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[6,2]] },
    // 61
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[86,2]] },
    // 62
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[14,2]] },
    // 63
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[20,2]] },
    // 64
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[84,1]] },
    // 65
    { hint: "This 1 already has 1 line. The other sides get crosses.",
      set: [[10,2],[18,2],[83,2]] },
    // 66
    { hint: "This 2 already has 2 lines. The other sides get crosses.",
      set: [[11,2],[85,2]] },
    // 67
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[93,2]] },
    // 68
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[94,1]] },
    // 69
    { hint: "This 2 already has 2 lines. The other sides get crosses.",
      set: [[27,2]] },
    // 70
    { hint: "This 1 already has 1 line. The other sides get crosses.",
      set: [[28,2]] },
    // 71
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[102,1]] },
    // 72
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[103,1]] },
    // 73
    { hint: "This 2 already has 2 lines. The other sides get crosses.",
      set: [[35,2]] },
    // 74
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[104,2]] },
    // 75
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[107,1]] },
    // 76
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[98,2]] },
    // 77
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[89,2]] },
    // 78
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[116,2]] },
    // 79
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[125,2]] },
    // 80
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[55,2]] },
    // 81
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[54,2]] },
    // 82
    { hint: "This 2 needs a line on every side that is still open.",
      set: [[123,1]] },
    // 83
    { hint: "This 2 needs a line on every side that is still open.",
      set: [[132,1]] },
    // 84
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[45,2]] },
    // 85
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[53,2]] },
    // 86
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[61,2]] },
    // 87
    { hint: "No simple step is left. Here is one line of the solution.",
      set: [[110,1]] },
    // 88
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[34,2]] },
    // 89
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[111,1]] },
    // 90
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[42,2],[119,2]] },
    // 91
    { hint: "Only one side of this dot is open. A loop can not pass through, so cross it.",
      set: [[50,2]] },
    // 92
    { hint: "This 1 needs a line on every side that is still open.",
      set: [[120,1]] },
    // 93
    { hint: "Two lines already meet at this dot. No more lines can touch it.",
      set: [[43,2]] },
    // 94
    { hint: "This 3 needs a line on every side that is still open.",
      set: [[121,1]] },
    // 95
    { hint: "This 1 already has 1 line. The other sides get crosses.",
      set: [[44,2],[52,2],[122,2]] },
    // 96
    { hint: "A line ends at this dot. It must go on through the only open side.",
      set: [[112,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
