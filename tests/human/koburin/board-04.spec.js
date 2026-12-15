// Koburin, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('koburin', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoia29idXJpbiIsImQiOnsiciI6OSwiYyI6OSwiZyI6Ii4uLi4uLi4uLi4xMS4xMi4uMS4uMTIxLjIuMS4xMi4uLi4uLi4yLjMuLi4uMi4uMy4uLjIxMS4uLi4uMi4yLjEuLjEuMjEwMi4yLjEyLjExLiJ9fQ',
  steps: [
    // 1
    { hint: "The loop never enters a numbered cell.",
      set: [[8,2],[9,2],[73,2],[82,2]] },
    // 2
    { hint: "The loop never enters a numbered cell.",
      set: [[10,2],[74,2],[83,2]] },
    // 3
    { hint: "The loop never enters a numbered cell.",
      set: [[11,2],[12,2],[76,2],[85,2]] },
    // 4
    { hint: "The loop never enters a numbered cell.",
      set: [[13,2],[77,2],[86,2]] },
    // 5
    { hint: "The loop never enters a numbered cell.",
      set: [[15,2],[80,2],[89,2]] },
    // 6
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[7,2]] },
    // 7
    { hint: "The loop never enters a numbered cell.",
      set: [[17,2],[18,2],[92,2]] },
    // 8
    { hint: "The loop never enters a numbered cell.",
      set: [[19,2],[84,2],[93,2]] },
    // 9
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[75,2]] },
    // 10
    { hint: "The loop never enters a numbered cell.",
      set: [[20,2],[94,2]] },
    // 11
    { hint: "The loop never enters a numbered cell.",
      set: [[21,2],[22,2],[87,2],[96,2]] },
    // 12
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[95,2]] },
    // 13
    { hint: "The loop never enters a numbered cell.",
      set: [[23,2],[98,2]] },
    // 14
    { hint: "The loop never enters a numbered cell.",
      set: [[24,2],[25,2],[91,2],[100,2]] },
    // 15
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[16,2]] },
    // 16
    { hint: "The loop never enters a numbered cell.",
      set: [[26,2],[101,2]] },
    // 17
    { hint: "The loop never enters a numbered cell.",
      set: [[32,2],[33,2],[109,2]] },
    // 18
    { hint: "The loop never enters a numbered cell.",
      set: [[34,2],[35,2],[102,2],[111,2]] },
    // 19
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[27,2]] },
    // 20
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[110,2]] },
    // 21
    { hint: "The loop never enters a numbered cell.",
      set: [[39,2],[107,2],[116,2]] },
    // 22
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[31,2]] },
    // 23
    { hint: "The loop never enters a numbered cell.",
      set: [[41,2],[42,2],[119,2]] },
    // 24
    { hint: "The loop never enters a numbered cell.",
      set: [[45,2],[46,2],[114,2],[123,2]] },
    // 25
    { hint: "The loop never enters a numbered cell.",
      set: [[47,2],[115,2],[124,2]] },
    // 26
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[125,2]] },
    // 27
    { hint: "The loop never enters a numbered cell.",
      set: [[52,2],[53,2],[122,2],[131,2]] },
    // 28
    { hint: "The loop never enters a numbered cell.",
      set: [[54,2],[55,2],[133,2]] },
    // 29
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[132,2]] },
    // 30
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[134,2]] },
    // 31
    { hint: "The loop never enters a numbered cell.",
      set: [[56,2],[126,2],[135,2]] },
    // 32
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[64,2]] },
    // 33
    { hint: "The loop never enters a numbered cell.",
      set: [[58,2],[59,2],[129,2],[138,2]] },
    // 34
    { hint: "The loop never enters a numbered cell.",
      set: [[60,2],[61,2],[140,2]] },
    // 35
    { hint: "The loop never enters a numbered cell.",
      set: [[62,2],[141,2]] },
    // 36
    { hint: "The loop never enters a numbered cell.",
      set: [[63,2],[142,2]] },
    // 37
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[143,2]] },
    // 38
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[71,2]] },
    // 39
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[70,2]] },
    // 40
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[69,2]] },
    // 41
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[68,2]] },
    // 42
    { hint: "The loop never enters a numbered cell.",
      set: [[65,2],[136,2]] },
    // 43
    { hint: "The loop never enters a numbered cell.",
      set: [[66,2],[67,2]] },
    // 44
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[137,2]] },
    // 45
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[139,2]] },
    // 46
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[130,2]] },
    // 47
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[6,1],[79,1]] },
    // 48
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[2,1],[3,1]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[0,1]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[4,1]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[5,1]] },
    // 54
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[78,2]] },
    // 55
    { hint: "The line must go on, and this is its only way out.",
      set: [[81,1]] },
    // 56
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[14,2]] },
    // 57
    { hint: "The line must go on, and this is its only way out.",
      set: [[88,1]] },
    // 58
    { hint: "The line must go on, and this is its only way out.",
      set: [[90,1]] },
    // 59
    { hint: "The line must go on, and this is its only way out.",
      set: [[97,1]] },
    // 60
    { hint: "The line must go on, and this is its only way out.",
      set: [[99,1]] },
    // 61
    { hint: "The line must go on, and this is its only way out.",
      set: [[108,1]] },
    // 62
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[28,1],[103,1]] },
    // 63
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[51,1],[121,1]] },
    // 64
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[57,1],[128,1]] },
    // 65
    { hint: "The line must go on, and this is its only way out.",
      set: [[127,1]] },
    // 66
    { hint: "This 2 needs all of these neighbours shaded.",
      set: [[40,2],[118,2]] },
    // 67
    { hint: "The line must go on, and this is its only way out.",
      set: [[117,1]] },
    // 68
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 69
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[49,2]] },
    // 70
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 71
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[120,2]] },
    // 72
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[43,2]] },
    // 73
    { hint: "This 2 needs all of these neighbours shaded.",
      set: [[38,2],[106,2]] },
    // 74
    { hint: "The line must go on, and this is its only way out.",
      set: [[30,1]] },
    // 75
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[37,1],[105,1]] },
    // 76
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[29,2]] },
    // 77
    { hint: "The line must go on, and this is its only way out.",
      set: [[104,1]] },
    // 78
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[36,2],[113,2]] },
    // 79
    { hint: "The line must go on, and this is its only way out.",
      set: [[112,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
