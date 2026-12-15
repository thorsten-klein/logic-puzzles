// Castle Wall, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('castle-wall', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoiY2FzdGxlLXdhbGwiLCJkIjp7InIiOjksImMiOjksInciOiIuLi5iLi4uLi4uZy4uLi4uLi5nLi4uZ2cuLi5iZy4uLi5nLi4uLi4uZy4uLi4uLi4uZ3cudy4uZy5nLi4uLi4uZy4uLmdnLi4uLmIuLi4uLi4iLCJuIjoiLiwuLC4sMjEsLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLDMzLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sMjIsLiwxMSwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwuLC4sLiwzMywuLC4sLiwuLC4sLiJ9fQ',
  steps: [
    // 1
    { hint: "The loop never enters a wall cell.",
      set: [[2,2],[3,2],[75,2]] },
    // 2
    { hint: "The loop never enters a wall cell.",
      set: [[8,2],[9,2],[73,2],[82,2]] },
    // 3
    { hint: "The loop never enters a wall cell.",
      set: [[16,2],[81,2],[90,2]] },
    // 4
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[72,2]] },
    // 5
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[0,2]] },
    // 6
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[1,2]] },
    // 7
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[74,2]] },
    // 8
    { hint: "The loop never enters a wall cell.",
      set: [[19,2],[20,2],[85,2],[94,2]] },
    // 9
    { hint: "The loop never enters a wall cell.",
      set: [[21,2],[86,2],[95,2]] },
    // 10
    { hint: "The loop never enters a wall cell.",
      set: [[24,2],[99,2]] },
    // 11
    { hint: "The loop never enters a wall cell.",
      set: [[25,2],[91,2],[100,2]] },
    // 12
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[17,2]] },
    // 13
    { hint: "The loop never enters a wall cell.",
      set: [[29,2],[30,2],[96,2],[105,2]] },
    // 14
    { hint: "The loop never enters a wall cell.",
      set: [[35,2],[36,2],[103,2],[112,2]] },
    // 15
    { hint: "The loop never enters a wall cell.",
      set: [[43,2],[44,2],[121,2]] },
    // 16
    { hint: "The loop never enters a wall cell.",
      set: [[45,2],[113,2],[122,2]] },
    // 17
    { hint: "The loop never enters a wall cell.",
      set: [[46,2],[47,2],[115,2],[124,2]] },
    // 18
    { hint: "The loop never enters a wall cell.",
      set: [[48,2],[49,2],[118,2],[127,2]] },
    // 19
    { hint: "The loop never enters a wall cell.",
      set: [[50,2],[51,2],[120,2],[129,2]] },
    // 20
    { hint: "The loop never enters a wall cell.",
      set: [[56,2],[57,2],[136,2]] },
    // 21
    { hint: "The loop never enters a wall cell.",
      set: [[60,2],[61,2],[131,2],[140,2]] },
    // 22
    { hint: "The loop never enters a wall cell.",
      set: [[62,2],[132,2],[141,2]] },
    // 23
    { hint: "The loop never enters a wall cell.",
      set: [[65,2],[66,2],[137,2]] },
    // 24
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[64,2]] },
    // 25
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[135,2]] },
    // 26
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[126,2]] },
    // 27
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[117,2]] },
    // 28
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[27,1]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[104,1]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 32
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[32,1]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[108,1]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 35
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[109,2]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[33,1]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 38
    { hint: "This 2 already has all its loop segments in the arrow's direction.",
      set: [[42,2]] },
    // 39
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[111,2]] },
    // 40
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[110,2]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[119,1]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[128,1]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[58,1]] },
    // 44
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[26,2]] },
    // 45
    { hint: "This 3 needs every open segment in the arrow's direction.",
      set: [[31,1]] },
    // 46
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[38,1]] },
    // 47
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[114,2]] },
    // 48
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[123,2]] },
    // 49
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[68,1]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[69,1]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[70,1]] },
    // 52
    { hint: "This 3 already has all its loop segments in the arrow's direction.",
      set: [[67,2],[71,2]] },
    // 53
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[138,2]] },
    // 54
    { hint: "The line must go on, and this is its only way out.",
      set: [[59,1]] },
    // 55
    { hint: "The line must go on, and this is its only way out.",
      set: [[139,1]] },
    // 56
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[130,2]] },
    // 57
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[52,2]] },
    // 58
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[53,2]] },
    // 59
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[54,2]] },
    // 60
    { hint: "The line must go on, and this is its only way out.",
      set: [[142,1]] },
    // 61
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[143,2]] },
    // 62
    { hint: "This 1 already has all its loop segments in the arrow's direction.",
      set: [[133,2]] },
    // 63
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[55,2]] },
    // 64
    { hint: "The line must go on, and this is its only way out.",
      set: [[63,1]] },
    // 65
    { hint: "The line must go on, and this is its only way out.",
      set: [[134,1]] },
    // 66
    { hint: "The line must go on, and this is its only way out.",
      set: [[125,1]] },
    // 67
    { hint: "The line must go on, and this is its only way out.",
      set: [[116,1]] },
    // 68
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[34,2]] },
    // 69
    { hint: "The line must go on, and this is its only way out.",
      set: [[101,1]] },
    // 70
    { hint: "The line must go on, and this is its only way out.",
      set: [[92,1]] },
    // 71
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[102,2]] },
    // 72
    { hint: "The line must go on, and this is its only way out.",
      set: [[93,1]] },
    // 73
    { hint: "This 2 needs every open segment in the arrow's direction.",
      set: [[84,1]] },
    // 74
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[18,2]] },
    // 75
    { hint: "The line must go on, and this is its only way out.",
      set: [[83,1]] },
    // 76
    { hint: "The line must go on, and this is its only way out.",
      set: [[10,1]] },
    // 77
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[11,2]] },
    // 78
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[39,2]] },
    // 79
    { hint: "The line must go on, and this is its only way out.",
      set: [[106,1]] },
    // 80
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[97,2]] },
    // 81
    { hint: "The line must go on, and this is its only way out.",
      set: [[107,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
