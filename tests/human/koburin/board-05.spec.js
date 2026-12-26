// Koburin, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('koburin', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoia29idXJpbiIsImQiOnsiciI6MTAsImMiOjEwLCJnIjoiLi4uMTEuMTEwMS4uLi4uLjIuMy4uMS4uLi4uMy4zLjAuLjAuMTAyLi4xLjExLi4uLjEuMTExLi4uLi4xLi4yMDEwMC4uLi4zLjIuLi4uLjEuLjMuLi4uLjAwLi4uLi4yLjEwMCJ9fQ',
  steps: [
    // 1
    { hint: "The loop never enters a numbered cell.",
      set: [[2,2],[3,2],[93,2]] },
    // 2
    { hint: "The loop never enters a numbered cell.",
      set: [[4,2],[94,2]] },
    // 3
    { hint: "The loop never enters a numbered cell.",
      set: [[5,2],[6,2],[96,2]] },
    // 4
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[95,2]] },
    // 5
    { hint: "The loop never enters a numbered cell.",
      set: [[7,2],[97,2]] },
    // 6
    { hint: "The loop never enters a numbered cell.",
      set: [[8,2],[98,2]] },
    // 7
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[99,2]] },
    // 8
    { hint: "The loop never enters a numbered cell.",
      set: [[14,2],[15,2],[106,2]] },
    // 9
    { hint: "The loop never enters a numbered cell.",
      set: [[16,2],[17,2],[108,2]] },
    // 10
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[107,2]] },
    // 11
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[109,2]] },
    // 12
    { hint: "The loop never enters a numbered cell.",
      set: [[18,2],[19,2],[101,2],[111,2]] },
    // 13
    { hint: "The loop never enters a numbered cell.",
      set: [[24,2],[25,2],[117,2]] },
    // 14
    { hint: "The loop never enters a numbered cell.",
      set: [[26,2],[119,2]] },
    // 15
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[118,2]] },
    // 16
    { hint: "The loop never enters a numbered cell.",
      set: [[27,2],[28,2],[121,2]] },
    // 17
    { hint: "The loop never enters a numbered cell.",
      set: [[30,2],[31,2],[114,2],[124,2]] },
    // 18
    { hint: "The loop never enters a numbered cell.",
      set: [[32,2],[33,2],[116,2],[126,2]] },
    // 19
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[23,2]] },
    // 20
    { hint: "The loop never enters a numbered cell.",
      set: [[34,2],[127,2]] },
    // 21
    { hint: "The loop never enters a numbered cell.",
      set: [[35,2],[128,2]] },
    // 22
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[129,2]] },
    // 23
    { hint: "The loop never enters a numbered cell.",
      set: [[36,2],[37,2],[131,2]] },
    // 24
    { hint: "The loop never enters a numbered cell.",
      set: [[38,2],[39,2],[123,2],[133,2]] },
    // 25
    { hint: "The loop never enters a numbered cell.",
      set: [[40,2],[134,2]] },
    // 26
    { hint: "The loop never enters a numbered cell.",
      set: [[44,2],[139,2]] },
    // 27
    { hint: "The loop never enters a numbered cell.",
      set: [[45,2],[46,2],[141,2]] },
    // 28
    { hint: "The loop never enters a numbered cell.",
      set: [[47,2],[132,2],[142,2]] },
    // 29
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[122,2]] },
    // 30
    { hint: "The loop never enters a numbered cell.",
      set: [[48,2],[143,2]] },
    // 31
    { hint: "The loop never enters a numbered cell.",
      set: [[53,2],[149,2]] },
    // 32
    { hint: "The loop never enters a numbered cell.",
      set: [[55,2],[56,2],[152,2]] },
    // 33
    { hint: "The loop never enters a numbered cell.",
      set: [[57,2],[153,2]] },
    // 34
    { hint: "The loop never enters a numbered cell.",
      set: [[58,2],[144,2],[154,2]] },
    // 35
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[49,2]] },
    // 36
    { hint: "The loop never enters a numbered cell.",
      set: [[59,2],[145,2],[155,2]] },
    // 37
    { hint: "The loop never enters a numbered cell.",
      set: [[60,2],[146,2],[156,2]] },
    // 38
    { hint: "The loop never enters a numbered cell.",
      set: [[63,2],[64,2],[151,2],[161,2]] },
    // 39
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[54,2]] },
    // 40
    { hint: "The loop never enters a numbered cell.",
      set: [[65,2],[66,2],[163,2]] },
    // 41
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[162,2]] },
    // 42
    { hint: "The loop never enters a numbered cell.",
      set: [[71,2],[159,2],[169,2]] },
    // 43
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[62,2]] },
    // 44
    { hint: "The loop never enters a numbered cell.",
      set: [[73,2],[74,2],[172,2]] },
    // 45
    { hint: "The loop never enters a numbered cell.",
      set: [[79,2],[80,2],[168,2],[178,2]] },
    // 46
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[179,2]] },
    // 47
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[89,2]] },
    // 48
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[88,2]] },
    // 49
    { hint: "The loop never enters a numbered cell.",
      set: [[85,2],[86,2],[175,2]] },
    // 50
    { hint: "The loop never enters a numbered cell.",
      set: [[87,2],[177,2]] },
    // 51
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[176,2]] },
    // 52
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[13,1],[105,1]] },
    // 53
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[29,1],[112,1]] },
    // 54
    { hint: "The line must go on, and this is its only way out.",
      set: [[113,1]] },
    // 55
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[50,1],[135,1]] },
    // 56
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[140,1],[150,1]] },
    // 57
    { hint: "The line must go on, and this is its only way out.",
      set: [[130,1]] },
    // 58
    { hint: "The line must go on, and this is its only way out.",
      set: [[120,1]] },
    // 59
    { hint: "The line must go on, and this is its only way out.",
      set: [[110,1]] },
    // 60
    { hint: "The line must go on, and this is its only way out.",
      set: [[100,1]] },
    // 61
    { hint: "The line must go on, and this is its only way out.",
      set: [[160,1]] },
    // 62
    { hint: "This 1 needs all of these neighbours shaded.",
      set: [[9,2],[10,2],[91,2]] },
    // 63
    { hint: "The line must go on, and this is its only way out.",
      set: [[90,1]] },
    // 64
    { hint: "The line must go on, and this is its only way out.",
      set: [[0,1]] },
    // 65
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 66
    { hint: "The line must go on, and this is its only way out.",
      set: [[92,1]] },
    // 67
    { hint: "This 1 needs all of these neighbours shaded.",
      set: [[11,2],[12,2],[103,2]] },
    // 68
    { hint: "The line must go on, and this is its only way out.",
      set: [[102,1]] },
    // 69
    { hint: "The line must go on, and this is its only way out.",
      set: [[104,1]] },
    // 70
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[20,2]] },
    // 71
    { hint: "The line must go on, and this is its only way out.",
      set: [[21,1]] },
    // 72
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[22,2]] },
    // 73
    { hint: "The line must go on, and this is its only way out.",
      set: [[115,1]] },
    // 74
    { hint: "The line must go on, and this is its only way out.",
      set: [[125,1]] },
    // 75
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[41,2]] },
    // 76
    { hint: "This 1 already has its shaded neighbours, so the loop passes here.",
      set: [[42,1],[136,1]] },
    // 77
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[51,2]] },
    // 78
    { hint: "This 2 already has its shaded neighbours, so the loop passes here.",
      set: [[43,1],[138,1]] },
    // 79
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[137,2]] },
    // 80
    { hint: "This 1 already has its shaded neighbours, so the loop passes here.",
      set: [[67,1],[164,1]] },
    // 81
    { hint: "This 3 needs all of these neighbours shaded.",
      set: [[72,2],[171,2]] },
    // 82
    { hint: "The line must go on, and this is its only way out.",
      set: [[170,1]] },
    // 83
    { hint: "The line must go on, and this is its only way out.",
      set: [[81,1]] },
    // 84
    { hint: "The line must go on, and this is its only way out.",
      set: [[82,1]] },
    // 85
    { hint: "The line must go on, and this is its only way out.",
      set: [[83,1]] },
    // 86
    { hint: "This 2 needs all of these neighbours shaded.",
      set: [[75,2],[173,2]] },
    // 87
    { hint: "The line must go on, and this is its only way out.",
      set: [[84,1]] },
    // 88
    { hint: "The line must go on, and this is its only way out.",
      set: [[174,1]] },
    // 89
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[76,2]] },
    // 90
    { hint: "This 1 already has its shaded neighbours, so the loop passes here.",
      set: [[70,1],[158,1]] },
    // 91
    { hint: "This 0 already has its shaded neighbours, so the loop passes here.",
      set: [[78,1],[167,1]] },
    // 92
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[69,2],[157,2]] },
    // 93
    { hint: "This 0 already has its shaded neighbours, so the loop passes here.",
      set: [[68,1],[166,1]] },
    // 94
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[165,2]] },
    // 95
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[77,2]] },
    // 96
    { hint: "This 0 already has its shaded neighbours, so the loop passes here.",
      set: [[61,1],[147,1]] },
    // 97
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
