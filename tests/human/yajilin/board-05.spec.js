// Yajilin, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yajilin', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoieWFqaWxpbiIsImQiOnsiciI6OSwiYyI6OSwiZyI6Ii4uLi4uLnIyLi5kM2wxcjEuLi4uZDIuLi4uLi4uLnUwZDFkMy4uLi5yMi4ubDIuLi4uLi4uLi4udTFyMXIxdTEuLi4uLi51Mi4uLi5yMXIxLi4uLi4ubDEuLi4ucjJyMnIyLi4uLnIxLi51My4udTIuLmwxLi51MmwxdTF1My4uLi5yMnIyLi4uLmwxbDEuLi4uLi4uLi4uLi51M2wxbDF1NCJ9fQ',
  steps: [
    // 1
    { hint: "The loop never passes through an arrow cell.",
      set: [[2,2],[3,2],[75,2]] },
    // 2
    { hint: "The loop never passes through an arrow cell.",
      set: [[4,2],[5,2],[77,2]] },
    // 3
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[76,2]] },
    // 4
    { hint: "The loop never passes through an arrow cell.",
      set: [[6,2],[78,2]] },
    // 5
    { hint: "The loop never passes through an arrow cell.",
      set: [[7,2],[79,2]] },
    // 6
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[80,2]] },
    // 7
    { hint: "The loop never passes through an arrow cell.",
      set: [[8,2],[9,2],[73,2],[82,2]] },
    // 8
    { hint: "The loop never passes through an arrow cell.",
      set: [[13,2],[14,2],[87,2]] },
    // 9
    { hint: "The loop never passes through an arrow cell.",
      set: [[15,2],[88,2]] },
    // 10
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[89,2]] },
    // 11
    { hint: "The loop never passes through an arrow cell.",
      set: [[17,2],[18,2],[83,2],[92,2]] },
    // 12
    { hint: "The loop never passes through an arrow cell.",
      set: [[19,2],[20,2],[85,2],[94,2]] },
    // 13
    { hint: "Black cells never touch. This cell must be on the loop, and only two sides are open.",
      set: [[11,1],[12,1]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[86,1]] },
    // 15
    { hint: "The loop never passes through an arrow cell.",
      set: [[24,2],[25,2],[91,2],[100,2]] },
    // 16
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[16,2]] },
    // 17
    { hint: "Black cells never touch. This cell must be on the loop, and only two sides are open.",
      set: [[81,1],[90,1]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[0,1]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[74,1]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[10,1]] },
    // 23
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[84,2]] },
    // 24
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[93,2]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[99,1]] },
    // 26
    { hint: "The loop never passes through an arrow cell.",
      set: [[26,2],[101,2]] },
    // 27
    { hint: "The loop never passes through an arrow cell.",
      set: [[27,2],[102,2]] },
    // 28
    { hint: "The loop never passes through an arrow cell.",
      set: [[28,2],[103,2]] },
    // 29
    { hint: "The loop never passes through an arrow cell.",
      set: [[31,2],[98,2],[107,2]] },
    // 30
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[23,2]] },
    // 31
    { hint: "Black cells never touch. This cell must be on the loop, and only two sides are open.",
      set: [[22,1],[97,1]] },
    // 32
    { hint: "The loop never passes through an arrow cell.",
      set: [[33,2],[34,2],[110,2]] },
    // 33
    { hint: "The loop never passes through an arrow cell.",
      set: [[35,2],[111,2]] },
    // 34
    { hint: "The loop never passes through an arrow cell.",
      set: [[38,2],[39,2],[106,2],[115,2]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[30,1]] },
    // 36
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[116,2]] },
    // 37
    { hint: "The loop never passes through an arrow cell.",
      set: [[40,2],[41,2],[109,2],[118,2]] },
    // 38
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[32,2]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[108,1]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[117,1]] },
    // 41
    { hint: "The loop never passes through an arrow cell.",
      set: [[42,2],[119,2]] },
    // 42
    { hint: "The loop never passes through an arrow cell.",
      set: [[43,2],[120,2]] },
    // 43
    { hint: "The loop never passes through an arrow cell.",
      set: [[45,2],[46,2],[114,2],[123,2]] },
    // 44
    { hint: "The loop never passes through an arrow cell.",
      set: [[47,2],[125,2]] },
    // 45
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[124,2]] },
    // 46
    { hint: "The loop never passes through an arrow cell.",
      set: [[48,2],[49,2],[127,2]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[126,1]] },
    // 48
    { hint: "The loop never passes through an arrow cell.",
      set: [[50,2],[51,2],[129,2]] },
    // 49
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[128,2]] },
    // 50
    { hint: "The loop never passes through an arrow cell.",
      set: [[52,2],[53,2],[122,2],[131,2]] },
    // 51
    { hint: "The loop never passes through an arrow cell.",
      set: [[54,2],[132,2]] },
    // 52
    { hint: "The loop never passes through an arrow cell.",
      set: [[55,2],[133,2]] },
    // 53
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[134,2]] },
    // 54
    { hint: "The loop never passes through an arrow cell.",
      set: [[57,2],[58,2],[137,2]] },
    // 55
    { hint: "The loop never passes through an arrow cell.",
      set: [[59,2],[138,2]] },
    // 56
    { hint: "The loop never passes through an arrow cell.",
      set: [[61,2],[62,2],[141,2]] },
    // 57
    { hint: "The loop never passes through an arrow cell.",
      set: [[63,2],[142,2]] },
    // 58
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[143,2]] },
    // 59
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[71,2]] },
    // 60
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[70,2]] },
    // 61
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[69,2]] },
    // 62
    { hint: "The loop never passes through an arrow cell.",
      set: [[68,2],[140,2]] },
    // 63
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[60,2]] },
    // 64
    { hint: "Black cells never touch. This cell must be on the loop, and only two sides are open.",
      set: [[130,1],[139,1]] },
    // 65
    { hint: "The line must go on, and this is its only way out.",
      set: [[121,1]] },
    // 66
    { hint: "The line must go on, and this is its only way out.",
      set: [[67,1]] },
    // 67
    { hint: "The line must go on, and this is its only way out.",
      set: [[66,1]] },
    // 68
    { hint: "The line must go on, and this is its only way out.",
      set: [[65,1]] },
    // 69
    { hint: "This arrow already sees its 2 black cells. The other cells that way are on the loop.",
      set: [[56,1],[136,1]] },
    // 70
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[135,2]] },
    // 71
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[64,2]] },
    // 72
    { hint: "This arrow already sees its 1 black cell. The other cells that way are on the loop.",
      set: [[36,1],[112,1]] },
    // 73
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[44,2]] },
    // 74
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[113,2]] },
    // 75
    { hint: "This arrow already sees its 1 black cell. The other cells that way are on the loop.",
      set: [[37,1],[105,1]] },
    // 76
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[29,2],[96,2]] },
    // 77
    { hint: "The line must go on, and this is its only way out.",
      set: [[21,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
