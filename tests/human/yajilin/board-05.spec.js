// Yajilin, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yajilin', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoieWFqaWxpbiIsImQiOnsiciI6OSwiYyI6OSwiZyI6Ii4uLi4uLi4uZDEuLmwybDJkNGQyLi4uLi4uLi4uLi4ubDEuLmQyLi5yMS4uLi4uLi4uLi5kMy4uLi4uLnUxZDF1MS4uLi5kMy4uLi4uLmQxcjFyMS4uLi4uLi4ubDEuLi4ubDJsMmwyLi5sMnUycjEuLi4uZDF1MS4uLi4uLnUyLi4uLi4uLi4uLi4ubDF1My4uLi4uLi4uLi4uLi4ubDIuLiJ9fQ',
  steps: [
    // 1
    { hint: "The loop never passes through an arrow cell.",
      set: [[3,2],[4,2],[76,2]] },
    // 2
    { hint: "The loop never passes through an arrow cell.",
      set: [[5,2],[6,2],[78,2]] },
    // 3
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[77,2]] },
    // 4
    { hint: "The loop never passes through an arrow cell.",
      set: [[7,2],[79,2]] },
    // 5
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[80,2]] },
    // 6
    { hint: "The loop never passes through an arrow cell.",
      set: [[8,2],[72,2],[81,2]] },
    // 7
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[0,2]] },
    // 8
    { hint: "Black cells never touch. This cell must be on the loop, and only two sides are open.",
      set: [[1,1],[73,1]] },
    // 9
    { hint: "The loop never passes through an arrow cell.",
      set: [[14,2],[15,2],[88,2]] },
    // 10
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[89,2]] },
    // 11
    { hint: "The loop never passes through an arrow cell.",
      set: [[16,2],[90,2]] },
    // 12
    { hint: "The loop never passes through an arrow cell.",
      set: [[17,2],[18,2],[83,2],[92,2]] },
    // 13
    { hint: "The loop never passes through an arrow cell.",
      set: [[23,2],[98,2]] },
    // 14
    { hint: "The loop never passes through an arrow cell.",
      set: [[26,2],[27,2],[93,2],[102,2]] },
    // 15
    { hint: "The loop never passes through an arrow cell.",
      set: [[28,2],[94,2],[103,2]] },
    // 16
    { hint: "The loop never passes through an arrow cell.",
      set: [[29,2],[95,2],[104,2]] },
    // 17
    { hint: "The loop never passes through an arrow cell.",
      set: [[31,2],[107,2]] },
    // 18
    { hint: "The loop never passes through an arrow cell.",
      set: [[34,2],[35,2],[111,2]] },
    // 19
    { hint: "The loop never passes through an arrow cell.",
      set: [[36,2],[112,2]] },
    // 20
    { hint: "The loop never passes through an arrow cell.",
      set: [[37,2],[113,2]] },
    // 21
    { hint: "The loop never passes through an arrow cell.",
      set: [[40,2],[41,2],[109,2],[118,2]] },
    // 22
    { hint: "The loop never passes through an arrow cell.",
      set: [[43,2],[44,2],[121,2]] },
    // 23
    { hint: "The loop never passes through an arrow cell.",
      set: [[45,2],[122,2]] },
    // 24
    { hint: "The loop never passes through an arrow cell.",
      set: [[46,2],[114,2],[123,2]] },
    // 25
    { hint: "The loop never passes through an arrow cell.",
      set: [[47,2],[116,2],[125,2]] },
    // 26
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[39,2]] },
    // 27
    { hint: "The loop never passes through an arrow cell.",
      set: [[48,2],[117,2],[126,2]] },
    // 28
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[108,2]] },
    // 29
    { hint: "Black cells never touch. This cell must be on the loop, and only two sides are open.",
      set: [[32,1],[99,1]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[24,1]] },
    // 31
    { hint: "The loop never passes through an arrow cell.",
      set: [[49,2],[127,2]] },
    // 32
    { hint: "The loop never passes through an arrow cell.",
      set: [[51,2],[52,2],[130,2]] },
    // 33
    { hint: "The loop never passes through an arrow cell.",
      set: [[53,2],[131,2]] },
    // 34
    { hint: "The loop never passes through an arrow cell.",
      set: [[56,2],[135,2]] },
    // 35
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[64,2]] },
    // 36
    { hint: "The loop never passes through an arrow cell.",
      set: [[62,2],[63,2],[133,2],[142,2]] },
    // 37
    { hint: "The loop never passes through an arrow cell.",
      set: [[134,2],[143,2]] },
    // 38
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[55,2]] },
    // 39
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[71,2]] },
    // 40
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[70,2]] },
    // 41
    { hint: "Black cells never touch. This cell must be on the loop, and only two sides are open.",
      set: [[54,1],[124,1]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[115,1]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[132,1]] },
    // 44
    { hint: "Black cells never touch. This cell must be on the loop, and only two sides are open.",
      set: [[65,1],[136,1]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[57,1]] },
    // 46
    { hint: "This arrow already sees its 2 black cells. The other cells that way are on the loop.",
      set: [[2,1],[75,1]] },
    // 47
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[74,2]] },
    // 48
    { hint: "This arrow already sees its 1 black cell. The other cells that way are on the loop.",
      set: [[38,1],[105,1]] },
    // 49
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[106,2]] },
    // 50
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[100,2]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[33,1]] },
    // 52
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[137,2]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[66,1]] },
    // 54
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[9,2]] },
    // 55
    { hint: "The line must go on, and this is its only way out.",
      set: [[82,1]] },
    // 56
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[10,2]] },
    // 57
    { hint: "The line must go on, and this is its only way out.",
      set: [[91,1]] },
    // 58
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[25,2]] },
    // 59
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[101,2]] },
    // 60
    { hint: "The line must go on, and this is its only way out.",
      set: [[110,1]] },
    // 61
    { hint: "This arrow already sees its 1 black cell. The other cells that way are on the loop.",
      set: [[13,1],[87,1]] },
    // 62
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[11,1]] },
    // 63
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[84,2]] },
    // 64
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[19,2]] },
    // 65
    { hint: "Black cells never touch. This cell must be on the loop, and only two sides are open.",
      set: [[20,1],[85,1]] },
    // 66
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[12,2]] },
    // 67
    { hint: "The line must go on, and this is its only way out.",
      set: [[86,1]] },
    // 68
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[21,2]] },
    // 69
    { hint: "This arrow already sees its 1 black cell. The other cells that way are on the loop.",
      set: [[22,1],[97,1]] },
    // 70
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[96,2]] },
    // 71
    { hint: "The line must go on, and this is its only way out.",
      set: [[30,1]] },
    // 72
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[42,2]] },
    // 73
    { hint: "The line must go on, and this is its only way out.",
      set: [[119,1]] },
    // 74
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[120,2]] },
    // 75
    { hint: "Black cells never touch. This cell must be on the loop, and only two sides are open.",
      set: [[50,1],[129,1]] },
    // 76
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[128,2]] },
    // 77
    { hint: "The line must go on, and this is its only way out.",
      set: [[58,1]] },
    // 78
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[59,2],[138,2]] },
    // 79
    { hint: "The line must go on, and this is its only way out.",
      set: [[67,1]] },
    // 80
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[60,2]] },
    // 81
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[139,2]] },
    // 82
    { hint: "The line must go on, and this is its only way out.",
      set: [[68,1]] },
    // 83
    { hint: "Black cells never touch. This cell must be on the loop, and only two sides are open.",
      set: [[61,1],[140,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
