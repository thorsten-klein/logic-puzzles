// Koburin, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('koburin', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoia29idXJpbiIsImQiOnsiciI6OSwiYyI6OSwiZyI6Ii4uLi4uLi4uLjIuLjExLjIuLi4uMTEwMy4uLjIuLi4zLjIuMS4uLjIuMi4uMTEuMC4uLi4xLjAuLi4uLjEwMTIuLi4uMS4yMC4yLi4uMDIuMSJ9fQ',
  steps: [
    // 1
    { hint: "The loop never enters a numbered cell.",
      set: [[8,2],[72,2],[81,2]] },
    // 2
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[0,2]] },
    // 3
    { hint: "The loop never enters a numbered cell.",
      set: [[10,2],[11,2],[75,2],[84,2]] },
    // 4
    { hint: "The loop never enters a numbered cell.",
      set: [[12,2],[76,2],[85,2]] },
    // 5
    { hint: "The loop never enters a numbered cell.",
      set: [[13,2],[14,2],[78,2],[87,2]] },
    // 6
    { hint: "The loop never enters a numbered cell.",
      set: [[17,2],[18,2],[83,2],[92,2]] },
    // 7
    { hint: "The loop never enters a numbered cell.",
      set: [[19,2],[93,2]] },
    // 8
    { hint: "The loop never enters a numbered cell.",
      set: [[20,2],[94,2]] },
    // 9
    { hint: "The loop never enters a numbered cell.",
      set: [[21,2],[86,2],[95,2]] },
    // 10
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[77,2]] },
    // 11
    { hint: "The loop never enters a numbered cell.",
      set: [[24,2],[90,2],[99,2]] },
    // 12
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[16,2]] },
    // 13
    { hint: "The loop never enters a numbered cell.",
      set: [[27,2],[28,2],[103,2]] },
    // 14
    { hint: "The loop never enters a numbered cell.",
      set: [[29,2],[30,2],[96,2],[105,2]] },
    // 15
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[22,2]] },
    // 16
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[104,2]] },
    // 17
    { hint: "The loop never enters a numbered cell.",
      set: [[31,2],[98,2],[107,2]] },
    // 18
    { hint: "The loop never enters a numbered cell.",
      set: [[34,2],[35,2],[102,2],[111,2]] },
    // 19
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[26,2]] },
    // 20
    { hint: "The loop never enters a numbered cell.",
      set: [[36,2],[37,2],[113,2]] },
    // 21
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[112,2]] },
    // 22
    { hint: "The loop never enters a numbered cell.",
      set: [[39,2],[116,2]] },
    // 23
    { hint: "The loop never enters a numbered cell.",
      set: [[40,2],[108,2],[117,2]] },
    // 24
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[32,2]] },
    // 25
    { hint: "The loop never enters a numbered cell.",
      set: [[41,2],[42,2],[110,2],[119,2]] },
    // 26
    { hint: "The loop never enters a numbered cell.",
      set: [[46,2],[47,2],[115,2],[124,2]] },
    // 27
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[125,2]] },
    // 28
    { hint: "The loop never enters a numbered cell.",
      set: [[48,2],[126,2]] },
    // 29
    { hint: "The loop never enters a numbered cell.",
      set: [[53,2],[54,2],[123,2],[132,2]] },
    // 30
    { hint: "The loop never enters a numbered cell.",
      set: [[55,2],[133,2]] },
    // 31
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[134,2]] },
    // 32
    { hint: "The loop never enters a numbered cell.",
      set: [[56,2],[135,2]] },
    // 33
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[64,2]] },
    // 34
    { hint: "The loop never enters a numbered cell.",
      set: [[60,2],[61,2],[131,2],[140,2]] },
    // 35
    { hint: "The loop never enters a numbered cell.",
      set: [[62,2],[63,2],[142,2]] },
    // 36
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[141,2]] },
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
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[1,1],[73,1]] },
    // 44
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[4,1],[5,1]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 47
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[74,2]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
    // 49
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[9,2]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[82,1]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[91,1]] },
    // 52
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[25,1],[101,1]] },
    // 53
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[100,2]] },
    // 54
    { hint: "The line must go on, and this is its only way out.",
      set: [[33,1]] },
    // 55
    { hint: "The line must go on, and this is its only way out.",
      set: [[109,1]] },
    // 56
    { hint: "The line must go on, and this is its only way out.",
      set: [[118,1]] },
    // 57
    { hint: "This 2 already has its shaded neighbours, so the loop passes here.",
      set: [[38,1],[114,1]] },
    // 58
    { hint: "The line must go on, and this is its only way out.",
      set: [[106,1]] },
    // 59
    { hint: "The line must go on, and this is its only way out.",
      set: [[97,1]] },
    // 60
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 61
    { hint: "This 1 needs all of these neighbours shaded.",
      set: [[23,2],[89,2]] },
    // 62
    { hint: "The line must go on, and this is its only way out.",
      set: [[88,1]] },
    // 63
    { hint: "Shaded cells never touch, so the loop must pass through this cell.",
      set: [[15,1],[80,1]] },
    // 64
    { hint: "The line must go on, and this is its only way out.",
      set: [[7,1]] },
    // 65
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[79,2]] },
    // 66
    { hint: "This 2 already has its shaded neighbours, so the loop passes here.",
      set: [[43,1],[120,1]] },
    // 67
    { hint: "This 1 already has its shaded neighbours, so the loop passes here.",
      set: [[52,1],[122,1]] },
    // 68
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[44,2]] },
    // 69
    { hint: "The line must go on, and this is its only way out.",
      set: [[121,1]] },
    // 70
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[51,2],[130,2]] },
    // 71
    { hint: "This 2 needs all of these neighbours shaded.",
      set: [[57,2],[127,2]] },
    // 72
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 73
    { hint: "This 1 already has its shaded neighbours, so the loop passes here.",
      set: [[59,1],[139,1]] },
    // 74
    { hint: "The line must go on, and this is its only way out.",
      set: [[67,1]] },
    // 75
    { hint: "This 2 already has its shaded neighbours, so the loop passes here.",
      set: [[66,1],[137,1]] },
    // 76
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[138,2]] },
    // 77
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[50,2]] },
    // 78
    { hint: "The line must go on, and this is its only way out.",
      set: [[128,1]] },
    // 79
    { hint: "The line must go on, and this is its only way out.",
      set: [[129,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
