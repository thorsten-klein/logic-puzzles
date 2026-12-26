// Dotchi-Loop, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('dotchi-loop', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoiZG90Y2hpLWxvb3AiLCJkIjp7Im4iOjEwLCJnIjoiMDIwMTAwMDAwZDA1MDQwNDA0MDQwMjAxMDAwMDBkMGEwNDA0MDQwNDAxMDEwNzA2MGEwYTBnMDkwYjBiMDEwMTA3MDYwYTBhMDkwOTA5MGIwMTBlMDcwNjA4MGkwOTA5MGIwYjBoMGUwNzA2MDgwaTA5MDkwYjBiMGgwaDBoMDgwODAzMDkwOTBiMGIwaDBoMGgwODA4MGowajA5MGMwYzBoMGgwODA4MDgwZjBmMGYwYzBjMGgwaDBoMDgwODBmMGYwZjBmMGMiLCJtIjoiMjEwMDAxMDAwMDEwMDIwMDEyMjAwMTIwMjAyMDAwMTAwMjEwMjAyMTAwMTAwMDEyMDAyMTAxMDEwMTAwMDIwMDIwMDAwMDAwMjIwMjIwMTAwMDAwMDAwMDAyMDAwMDAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "The loop never enters a black circle.",
      set: [[0,2],[90,2]] },
    // 2
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[1,1],[91,1]] },
    // 3
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[9,1],[100,1]] },
    // 4
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[10,2],[101,2]] },
    // 5
    { hint: "The loop never enters a black circle.",
      set: [[11,2],[12,2],[93,2],[103,2]] },
    // 6
    { hint: "The loop never enters a black circle.",
      set: [[15,2],[16,2],[97,2],[107,2]] },
    // 7
    { hint: "The loop never enters a black circle.",
      set: [[17,2],[98,2],[108,2]] },
    // 8
    { hint: "The loop never enters a black circle.",
      set: [[19,2],[20,2],[102,2],[112,2]] },
    // 9
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[92,2]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 12
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[18,1],[111,1]] },
    // 13
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[110,2]] },
    // 14
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[27,1],[120,1]] },
    // 15
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[28,2],[121,2]] },
    // 16
    { hint: "The loop never enters a black circle.",
      set: [[21,2],[22,2],[104,2],[114,2]] },
    // 17
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[113,2]] },
    // 18
    { hint: "The loop never enters a black circle.",
      set: [[23,2],[24,2],[106,2],[116,2]] },
    // 19
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[14,1],[96,1]] },
    // 20
    { hint: "The loop never enters a black circle.",
      set: [[29,2],[30,2],[123,2]] },
    // 21
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[122,2]] },
    // 22
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[31,1],[124,1]] },
    // 23
    { hint: "The loop never enters a black circle.",
      set: [[32,2],[33,2],[126,2]] },
    // 24
    { hint: "The loop never enters a black circle.",
      set: [[34,2],[35,2],[118,2],[128,2]] },
    // 25
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[119,1],[129,1]] },
    // 26
    { hint: "The loop never enters a black circle.",
      set: [[42,2],[43,2],[127,2],[137,2]] },
    // 27
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[117,2]] },
    // 28
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[25,2]] },
    // 29
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[26,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[109,1]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[99,1]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[8,1]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[7,1]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
    // 35
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[5,2]] },
    // 36
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[4,1],[95,1]] },
    // 37
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[94,2]] },
    // 38
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[13,2]] },
    // 39
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[105,2]] },
    // 40
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[115,2]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[125,1]] },
    // 42
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[41,1],[136,1]] },
    // 43
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[40,2],[135,2]] },
    // 44
    { hint: "The loop never enters a black circle.",
      set: [[45,2],[130,2],[140,2]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 46
    { hint: "The loop never enters a black circle.",
      set: [[54,2],[55,2],[141,2],[151,2]] },
    // 47
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[46,1],[131,1]] },
    // 48
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[37,2]] },
    // 49
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[38,1],[132,1]] },
    // 50
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[47,2],[142,2]] },
    // 51
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[150,2]] },
    // 52
    { hint: "The loop never enters a black circle.",
      set: [[57,2],[58,2],[144,2],[154,2]] },
    // 53
    { hint: "The loop never enters a black circle.",
      set: [[64,2],[65,2],[152,2],[162,2]] },
    // 54
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[56,2]] },
    // 55
    { hint: "The loop never enters a black circle.",
      set: [[66,2],[153,2],[163,2]] },
    // 56
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[143,2]] },
    // 57
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[48,1],[133,1]] },
    // 58
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[39,2]] },
    // 59
    { hint: "The line must go on, and this is its only way out.",
      set: [[134,1]] },
    // 60
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[49,2]] },
    // 61
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[50,1],[145,1]] },
    // 62
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[51,2],[146,2]] },
    // 63
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[52,1],[147,1]] },
    // 64
    { hint: "The loop never enters a black circle.",
      set: [[67,2],[68,2],[155,2],[165,2]] },
    // 65
    { hint: "The line must go on, and this is its only way out.",
      set: [[59,1]] },
    // 66
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[164,2]] },
    // 67
    { hint: "The loop never enters a black circle.",
      set: [[69,2],[156,2],[166,2]] },
    // 68
    { hint: "The line must go on, and this is its only way out.",
      set: [[60,1]] },
    // 69
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[61,2],[157,2]] },
    // 70
    { hint: "The loop never enters a black circle.",
      set: [[80,2],[169,2],[179,2]] },
    // 71
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[89,2]] },
    // 72
    { hint: "Suppose I5–J5 gets a line.\nThen I5–I6 gets a line: the line must go on, and this is its only way out.\nNow the loop closes too early. So I5–J5 gets a cross.",
      set: [[44,2]] },
    // 73
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[138,2]] },
    // 74
    { hint: "The line must go on, and this is its only way out.",
      set: [[139,1]] },
    // 75
    { hint: "Suppose I6–J6 gets a line.\nNow the loop closes too early. So I6–J6 gets a cross.",
      set: [[53,2]] },
    // 76
    { hint: "The line must go on, and this is its only way out.",
      set: [[148,1]] },
    // 77
    { hint: "The line must go on, and this is its only way out.",
      set: [[149,1]] },
    // 78
    { hint: "Suppose I7–J7 gets a line.\nNow the loop closes too early. So I7–J7 gets a cross.",
      set: [[62,2]] },
    // 79
    { hint: "The line must go on, and this is its only way out.",
      set: [[158,1]] },
    // 80
    { hint: "The line must go on, and this is its only way out.",
      set: [[159,1]] },
    // 81
    { hint: "The line must go on, and this is its only way out.",
      set: [[71,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
