// Yajilin, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yajilin', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoieWFqaWxpbiIsImQiOnsiciI6OSwiYyI6OSwiZyI6Ii4uZDJkMi4uLi4uLi4uLi4uLmQzZDIuLi4uLi4uLmwxZDIuLi4uLi4uLnIxZDFyMS4ubDIuLnUyLi4uLnIxcjEuLi4uLi4uLmQyZDIuLi4uLi4uLi4uZDEuLi4uZDIuLi4uLi4uLi4uLi4uLnUzLi51MS4uLi4uLi4uLi4uLi4udTEuLi4uLi5sMmwyLi5sMnU0Li51Mi4uLi4uLi4uLi5sMSJ9fQ',
  steps: [
    // 1
    { hint: "The loop never passes through an arrow cell.",
      set: [[0,2],[1,2],[73,2]] },
    // 2
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[72,2]] },
    // 3
    { hint: "The loop never passes through an arrow cell.",
      set: [[2,2],[74,2]] },
    // 4
    { hint: "The loop never passes through an arrow cell.",
      set: [[8,2],[81,2]] },
    // 5
    { hint: "The loop never passes through an arrow cell.",
      set: [[9,2],[82,2]] },
    // 6
    { hint: "The loop never passes through an arrow cell.",
      set: [[13,2],[14,2],[78,2],[87,2]] },
    // 7
    { hint: "The loop never passes through an arrow cell.",
      set: [[15,2],[79,2],[88,2]] },
    // 8
    { hint: "The loop never passes through an arrow cell.",
      set: [[18,2],[19,2],[84,2],[93,2]] },
    // 9
    { hint: "The loop never passes through an arrow cell.",
      set: [[20,2],[85,2],[94,2]] },
    // 10
    { hint: "The loop never passes through an arrow cell.",
      set: [[21,2],[86,2],[95,2]] },
    // 11
    { hint: "The loop never passes through an arrow cell.",
      set: [[22,2],[23,2],[97,2]] },
    // 12
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[96,2]] },
    // 13
    { hint: "The loop never passes through an arrow cell.",
      set: [[24,2],[90,2],[99,2]] },
    // 14
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[16,2]] },
    // 15
    { hint: "Black cells never touch. This cell must be on the loop, and only two sides are open.",
      set: [[17,1],[91,1]] },
    // 16
    { hint: "The loop never passes through an arrow cell.",
      set: [[26,2],[27,2],[102,2]] },
    // 17
    { hint: "The loop never passes through an arrow cell.",
      set: [[28,2],[103,2]] },
    // 18
    { hint: "The loop never passes through an arrow cell.",
      set: [[32,2],[108,2]] },
    // 19
    { hint: "The loop never passes through an arrow cell.",
      set: [[33,2],[100,2],[109,2]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[25,1]] },
    // 21
    { hint: "The loop never passes through an arrow cell.",
      set: [[38,2],[39,2],[106,2],[115,2]] },
    // 22
    { hint: "The loop never passes through an arrow cell.",
      set: [[40,2],[41,2],[118,2]] },
    // 23
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[117,2]] },
    // 24
    { hint: "The loop never passes through an arrow cell.",
      set: [[48,2],[126,2]] },
    // 25
    { hint: "The loop never passes through an arrow cell.",
      set: [[49,2],[50,2],[119,2],[128,2]] },
    // 26
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[127,2]] },
    // 27
    { hint: "The loop never passes through an arrow cell.",
      set: [[56,2],[57,2],[136,2]] },
    // 28
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[135,2]] },
    // 29
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[64,2]] },
    // 30
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[65,2]] },
    // 31
    { hint: "The loop never passes through an arrow cell.",
      set: [[60,2],[61,2],[131,2],[140,2]] },
    // 32
    { hint: "The loop never passes through an arrow cell.",
      set: [[62,2],[132,2],[141,2]] },
    // 33
    { hint: "The loop never passes through an arrow cell.",
      set: [[63,2],[134,2],[143,2]] },
    // 34
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[71,2]] },
    // 35
    { hint: "The loop never passes through an arrow cell.",
      set: [[66,2],[137,2]] },
    // 36
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[58,2]] },
    // 37
    { hint: "This arrow already sees its 1 black cell. The other cells that way are on the loop.",
      set: [[89,1],[98,1]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[80,1]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[7,1]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[5,1]] },
    // 42
    { hint: "This arrow already sees its 2 black cells. The other cells that way are on the loop.",
      set: [[133,1],[142,1]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[70,1]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[69,1]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[68,1]] },
    // 46
    { hint: "This arrow already sees its 1 black cell. The other cells that way are on the loop.",
      set: [[67,1],[138,1]] },
    // 47
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[139,2]] },
    // 48
    { hint: "This arrow already sees its 2 black cells. The other cells that way are on the loop.",
      set: [[59,1],[130,1]] },
    // 49
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[129,2]] },
    // 50
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[92,2]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[83,1]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[10,1]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[101,1]] },
    // 54
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[4,1]] },
    // 55
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[77,2]] },
    // 56
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[12,2]] },
    // 57
    { hint: "Black cells never touch. This cell must be on the loop, and only two sides are open.",
      set: [[11,1],[76,1]] },
    // 58
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[3,2]] },
    // 59
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[75,2]] },
    // 60
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[29,1]] },
    // 61
    { hint: "The line must go on, and this is its only way out.",
      set: [[104,1]] },
    // 62
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[30,2]] },
    // 63
    { hint: "The line must go on, and this is its only way out.",
      set: [[105,1]] },
    // 64
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[31,2]] },
    // 65
    { hint: "The line must go on, and this is its only way out.",
      set: [[107,1]] },
    // 66
    { hint: "The line must go on, and this is its only way out.",
      set: [[116,1]] },
    // 67
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[37,2]] },
    // 68
    { hint: "The line must go on, and this is its only way out.",
      set: [[114,1]] },
    // 69
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[34,1]] },
    // 70
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[110,2]] },
    // 71
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[42,2]] },
    // 72
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[35,2]] },
    // 73
    { hint: "The line must go on, and this is its only way out.",
      set: [[111,1]] },
    // 74
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[36,2]] },
    // 75
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[112,2]] },
    // 76
    { hint: "The line must go on, and this is its only way out.",
      set: [[113,1]] },
    // 77
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[45,2]] },
    // 78
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[43,1]] },
    // 79
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[120,2]] },
    // 80
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[51,2]] },
    // 81
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[44,1]] },
    // 82
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[121,2]] },
    // 83
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[122,2]] },
    // 84
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 85
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 86
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[54,2]] },
    // 87
    { hint: "The line must go on, and this is its only way out.",
      set: [[123,1]] },
    // 88
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[46,2]] },
    // 89
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[47,2]] },
    // 90
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[124,2]] },
    // 91
    { hint: "The line must go on, and this is its only way out.",
      set: [[125,1]] },
    // 92
    { hint: "The line must go on, and this is its only way out.",
      set: [[55,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
