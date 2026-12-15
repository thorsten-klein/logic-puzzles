// Koburin, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('koburin', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoia29idXJpbiIsImQiOnsiciI6MTAsImMiOjEwLCJnIjoiLjExMS4yLjEuLjIxLjIuLi4wLi4uLi4uLjEuLi4uLi4uLi4uLi4uLi4wLi4uMy4xLi4uMS4yMTExMS4uLi4uLjMuLi4uLi4uLi4uLi4uLi4uLi4uLi4xLjEyLi4uLjIuMTExLiJ9fQ',
  steps: [
    // 1
    { hint: "The loop never enters a numbered cell.",
      set: [[0,2],[1,2],[91,2]] },
    // 2
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[90,2]] },
    // 3
    { hint: "The loop never enters a numbered cell.",
      set: [[2,2],[92,2]] },
    // 4
    { hint: "The loop never enters a numbered cell.",
      set: [[3,2],[93,2]] },
    // 5
    { hint: "The loop never enters a numbered cell.",
      set: [[4,2],[5,2],[95,2]] },
    // 6
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[94,2]] },
    // 7
    { hint: "The loop never enters a numbered cell.",
      set: [[6,2],[7,2],[97,2]] },
    // 8
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[96,2]] },
    // 9
    { hint: "The loop never enters a numbered cell.",
      set: [[9,2],[100,2]] },
    // 10
    { hint: "The loop never enters a numbered cell.",
      set: [[10,2],[101,2]] },
    // 11
    { hint: "The loop never enters a numbered cell.",
      set: [[11,2],[12,2],[103,2]] },
    // 12
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[102,2]] },
    // 13
    { hint: "The loop never enters a numbered cell.",
      set: [[15,2],[16,2],[107,2]] },
    // 14
    { hint: "The loop never enters a numbered cell.",
      set: [[22,2],[23,2],[105,2],[115,2]] },
    // 15
    { hint: "The loop never enters a numbered cell.",
      set: [[36,2],[37,2],[121,2],[131,2]] },
    // 16
    { hint: "The loop never enters a numbered cell.",
      set: [[40,2],[41,2],[125,2],[135,2]] },
    // 17
    { hint: "The loop never enters a numbered cell.",
      set: [[42,2],[43,2],[127,2],[137,2]] },
    // 18
    { hint: "The loop never enters a numbered cell.",
      set: [[45,2],[46,2],[141,2]] },
    // 19
    { hint: "The loop never enters a numbered cell.",
      set: [[47,2],[48,2],[133,2],[143,2]] },
    // 20
    { hint: "The loop never enters a numbered cell.",
      set: [[49,2],[134,2],[144,2]] },
    // 21
    { hint: "The loop never enters a numbered cell.",
      set: [[50,2],[145,2]] },
    // 22
    { hint: "The loop never enters a numbered cell.",
      set: [[51,2],[136,2],[146,2]] },
    // 23
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[126,2]] },
    // 24
    { hint: "The loop never enters a numbered cell.",
      set: [[52,2],[147,2]] },
    // 25
    { hint: "The loop never enters a numbered cell.",
      set: [[57,2],[58,2],[154,2]] },
    // 26
    { hint: "The loop never enters a numbered cell.",
      set: [[77,2],[78,2],[166,2],[176,2]] },
    // 27
    { hint: "The loop never enters a numbered cell.",
      set: [[79,2],[80,2],[168,2],[178,2]] },
    // 28
    { hint: "The loop never enters a numbered cell.",
      set: [[169,2],[179,2]] },
    // 29
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[89,2]] },
    // 30
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[88,2]] },
    // 31
    { hint: "The loop never enters a numbered cell.",
      set: [[84,2],[85,2],[174,2]] },
    // 32
    { hint: "The loop never enters a numbered cell.",
      set: [[86,2],[87,2]] },
    // 33
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[175,2]] },
    // 34
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[177,2]] },
    // 35
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[167,2]] },
    // 36
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[13,1],[104,1]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[14,1]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[106,1]] },
    // 39
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[76,1],[165,1]] },
    // 40
    { hint: "This 1 already has its shaded neighbours, so the loop passes here.",
      set: [[8,1],[98,1]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[99,1]] },
    // 42
    { hint: "This 2 needs all of these neighbours shaded.",
      set: [[18,2],[110,2]] },
    // 43
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[27,1],[120,1]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[130,1]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[140,1]] },
    // 46
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[19,1],[111,1]] },
    // 47
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[28,2]] },
    // 48
    { hint: "This 2 needs all of these neighbours shaded.",
      set: [[20,2],[21,2],[113,2]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[112,1]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[114,1]] },
    // 51
    { hint: "This 1 needs all of these neighbours shaded.",
      set: [[31,2],[32,2]] },
    // 52
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[33,1],[116,1]] },
    // 53
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[24,2]] },
    // 54
    { hint: "This 0 already has its shaded neighbours, so the loop passes here.",
      set: [[25,1],[117,1]] },
    // 55
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[34,2]] },
    // 56
    { hint: "This 3 needs all of these neighbours shaded.",
      set: [[39,2],[124,2]] },
    // 57
    { hint: "The line must go on, and this is its only way out.",
      set: [[30,1]] },
    // 58
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[38,1],[123,1]] },
    // 59
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[29,2]] },
    // 60
    { hint: "The line must go on, and this is its only way out.",
      set: [[122,1]] },
    // 61
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[132,2]] },
    // 62
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[142,2]] },
    // 63
    { hint: "This 2 needs all of these neighbours shaded.",
      set: [[56,2],[153,2]] },
    // 64
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[55,1],[152,1]] },
    // 65
    { hint: "This 1 needs all of these neighbours shaded.",
      set: [[59,2],[155,2]] },
    // 66
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[60,1],[156,1]] },
    // 67
    { hint: "This 1 needs all of these neighbours shaded.",
      set: [[53,2],[138,2],[148,2]] },
    // 68
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[44,1],[128,1]] },
    // 69
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[139,1],[149,1]] },
    // 70
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[129,2]] },
    // 71
    { hint: "This 3 needs all of these neighbours shaded.",
      set: [[66,2],[67,2],[164,2]] },
    // 72
    { hint: "The line must go on, and this is its only way out.",
      set: [[68,1]] },
    // 73
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[69,2]] },
    // 74
    { hint: "The line must go on, and this is its only way out.",
      set: [[75,1]] },
    // 75
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[65,1],[163,1]] },
    // 76
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[64,2],[162,2]] },
    // 77
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[74,2],[173,2]] },
    // 78
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[83,2]] },
    // 79
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[70,1],[157,1]] },
    // 80
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[61,2]] },
    // 81
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[62,1],[158,1]] },
    // 82
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[159,2]] },
    // 83
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[71,2]] },
    // 84
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[82,1],[172,1]] },
    // 85
    { hint: "The line must go on, and this is its only way out.",
      set: [[73,1]] },
    // 86
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[17,2]] },
    // 87
    { hint: "The line must go on, and this is its only way out.",
      set: [[108,1]] },
    // 88
    { hint: "The line must go on, and this is its only way out.",
      set: [[109,1]] },
    // 89
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[26,2],[118,2]] },
    // 90
    { hint: "The line must go on, and this is its only way out.",
      set: [[119,1]] },
    // 91
    { hint: "The line must go on, and this is its only way out.",
      set: [[35,1]] },
    // 92
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[54,2]] },
    // 93
    { hint: "The line must go on, and this is its only way out.",
      set: [[150,1]] },
    // 94
    { hint: "The line must go on, and this is its only way out.",
      set: [[151,1]] },
    // 95
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[63,2]] },
    // 96
    { hint: "The line must go on, and this is its only way out.",
      set: [[160,1]] },
    // 97
    { hint: "The line must go on, and this is its only way out.",
      set: [[161,1]] },
    // 98
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[72,2],[171,2]] },
    // 99
    { hint: "The line must go on, and this is its only way out.",
      set: [[170,1]] },
    // 100
    { hint: "The line must go on, and this is its only way out.",
      set: [[81,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
