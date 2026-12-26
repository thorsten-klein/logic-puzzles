// Dotchi-Loop, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('dotchi-loop', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoiZG90Y2hpLWxvb3AiLCJkIjp7Im4iOjksImciOiIwYTBhMGEwYTBkMGUwMzAzMDMwNzBhMGQwZDBkMGQwMzAzMDUwYzBhMGQwZDBkMDAwMzAzMDEwYzA5MDkwMDAwMDAwMDA4MDEwYzA5MDkwODA4MDgwODA4MDgwYzBiMDkwODA4MDgwODA4MDgwYzBiMGIwYjA4MGYwZjBmMDIwYzBiMDYwNDA0MGYwZjBmMDIwYzA2MDYwNDA0MDQwNDAyMDIiLCJtIjoiMDAwMDEwMTIwMDIwMjIwMDAxMDIwMjAwMDIwMDAwMDIwMDAwMDEyMDEwMjAyMjAyMDAyMDAwMjAwMjEwMDIwMDAyMDIwMjAyMjAwMDIwMDAwIn19',
  steps: [
    // 1
    { hint: "The loop never enters a black circle.",
      set: [[6,2],[7,2],[79,2]] },
    // 2
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[5,1],[78,1]] },
    // 3
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[80,2]] },
    // 4
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[15,1],[89,1]] },
    // 5
    { hint: "The loop never enters a black circle.",
      set: [[8,2],[9,2],[73,2],[82,2]] },
    // 6
    { hint: "The loop never enters a black circle.",
      set: [[10,2],[11,2],[75,2],[84,2]] },
    // 7
    { hint: "The loop never enters a black circle.",
      set: [[12,2],[76,2],[85,2]] },
    // 8
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[3,1],[4,1]] },
    // 9
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 10
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[77,2]] },
    // 11
    { hint: "The loop never enters a black circle.",
      set: [[16,2],[17,2],[91,2]] },
    // 12
    { hint: "The loop never enters a black circle.",
      set: [[18,2],[19,2],[93,2]] },
    // 13
    { hint: "The loop never enters a black circle.",
      set: [[22,2],[23,2],[88,2],[97,2]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[14,1]] },
    // 15
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[13,2],[87,2]] },
    // 16
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[86,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[98,1]] },
    // 18
    { hint: "The loop never enters a black circle.",
      set: [[27,2],[28,2],[94,2],[103,2]] },
    // 19
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[20,2]] },
    // 20
    { hint: "The loop never enters a black circle.",
      set: [[33,2],[34,2],[101,2],[110,2]] },
    // 21
    { hint: "The loop never enters a black circle.",
      set: [[37,2],[38,2],[105,2],[114,2]] },
    // 22
    { hint: "The loop never enters a black circle.",
      set: [[39,2],[107,2],[116,2]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[31,1]] },
    // 24
    { hint: "The loop never enters a black circle.",
      set: [[40,2],[108,2],[117,2]] },
    // 25
    { hint: "The loop never enters a black circle.",
      set: [[41,2],[42,2],[119,2]] },
    // 26
    { hint: "The loop never enters a black circle.",
      set: [[44,2],[45,2],[113,2],[122,2]] },
    // 27
    { hint: "The loop never enters a black circle.",
      set: [[48,2],[126,2]] },
    // 28
    { hint: "The loop never enters a black circle.",
      set: [[50,2],[51,2],[120,2],[129,2]] },
    // 29
    { hint: "The loop never enters a black circle.",
      set: [[54,2],[55,2],[124,2],[133,2]] },
    // 30
    { hint: "The loop never enters a black circle.",
      set: [[57,2],[58,2],[128,2],[137,2]] },
    // 31
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[49,2]] },
    // 32
    { hint: "The loop never enters a black circle.",
      set: [[59,2],[60,2],[130,2],[139,2]] },
    // 33
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[52,1],[121,1]] },
    // 34
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[138,2]] },
    // 35
    { hint: "The loop never enters a black circle.",
      set: [[61,2],[62,2],[132,2],[141,2]] },
    // 36
    { hint: "The loop never enters a black circle.",
      set: [[63,2],[134,2],[143,2]] },
    // 37
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[125,2]] },
    // 38
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[47,2]] },
    // 39
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[142,2]] },
    // 40
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[71,2]] },
    // 41
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[70,2]] },
    // 42
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[69,2]] },
    // 43
    { hint: "The loop never enters a black circle.",
      set: [[64,2],[135,2]] },
    // 44
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[56,2]] },
    // 45
    { hint: "The loop never enters a black circle.",
      set: [[67,2],[68,2]] },
    // 46
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[66,2]] },
    // 47
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[65,2]] },
    // 48
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[136,2]] },
    // 49
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[127,2]] },
    // 50
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[118,2]] },
    // 51
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[109,2]] },
    // 52
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[32,1],[100,1]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[99,1]] },
    // 54
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[140,2]] },
    // 55
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[131,2]] },
    // 56
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 57
    { hint: "The line must go on, and this is its only way out.",
      set: [[123,1]] },
    // 58
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
    // 59
    { hint: "The line must go on, and this is its only way out.",
      set: [[115,1]] },
    // 60
    { hint: "The line must go on, and this is its only way out.",
      set: [[106,1]] },
    // 61
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[30,2]] },
    // 62
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[24,2]] },
    // 63
    { hint: "The line must go on, and this is its only way out.",
      set: [[90,1]] },
    // 64
    { hint: "The line must go on, and this is its only way out.",
      set: [[81,1]] },
    // 65
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 66
    { hint: "The line must go on, and this is its only way out.",
      set: [[0,1]] },
    // 67
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 68
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[74,2]] },
    // 69
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[83,2]] },
    // 70
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[92,2]] },
    // 71
    { hint: "The line must go on, and this is its only way out.",
      set: [[25,1]] },
    // 72
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 73
    { hint: "The line must go on, and this is its only way out.",
      set: [[102,1]] },
    // 74
    { hint: "Suppose D6–E6 gets a line.\nThen D5–D6 gets a line: the line must go on, and this is its only way out.\nNow the loop closes too early. So D6–E6 gets a cross.",
      set: [[43,2]] },
    // 75
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[111,2]] },
    // 76
    { hint: "The line must go on, and this is its only way out.",
      set: [[35,1]] },
    // 77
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
