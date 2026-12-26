// Dotchi-Loop, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('dotchi-loop', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiZG90Y2hpLWxvb3AiLCJkIjp7Im4iOjgsImciOiIwNTA1MDUwNTA0MDQwNDA3MDUwNTA1MDUwNDA0MDQwNDA1MDUwNTA1MDQwNDA5MDkwNTA1MDUwYTBhMDEwOTA5MDgwNTBhMGEwYTAxMGMwNjA4MDUwYTBhMGEwMjBiMDYwODA1MDMwMzAyMDIwYjAwMDgwNTAzMDMwMjAyMDIwMCIsIm0iOiIwMDAwMDAwMDAyMDIwMjAyMDIyMjAwMjAwMDEwMjAwMjEyMDAxMjAwMDAwMDAwMDEyMDIwMjAwMjAwMDIwMDEwIn19',
  steps: [
    // 1
    { hint: "The loop never enters a black circle.",
      set: [[7,2],[8,2],[57,2],[65,2]] },
    // 2
    { hint: "The loop never enters a black circle.",
      set: [[9,2],[10,2],[59,2],[67,2]] },
    // 3
    { hint: "The loop never enters a black circle.",
      set: [[11,2],[12,2],[61,2],[69,2]] },
    // 4
    { hint: "The loop never enters a black circle.",
      set: [[13,2],[63,2],[71,2]] },
    // 5
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[6,2]] },
    // 6
    { hint: "The loop never enters a black circle.",
      set: [[14,2],[15,2],[73,2]] },
    // 7
    { hint: "The loop never enters a black circle.",
      set: [[16,2],[66,2],[74,2]] },
    // 8
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[58,2]] },
    // 9
    { hint: "The loop never enters a black circle.",
      set: [[17,2],[75,2]] },
    // 10
    { hint: "The loop never enters a black circle.",
      set: [[19,2],[20,2],[70,2],[78,2]] },
    // 11
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[62,2]] },
    // 12
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[5,2]] },
    // 13
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[4,2]] },
    // 14
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[79,2]] },
    // 15
    { hint: "The loop never enters a black circle.",
      set: [[24,2],[25,2],[76,2],[84,2]] },
    // 16
    { hint: "The loop never enters a black circle.",
      set: [[27,2],[87,2]] },
    // 17
    { hint: "The loop never enters a black circle.",
      set: [[28,2],[29,2],[81,2],[89,2]] },
    // 18
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[80,1],[88,1]] },
    // 19
    { hint: "The loop never enters a black circle.",
      set: [[32,2],[33,2],[85,2],[93,2]] },
    // 20
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[31,1],[92,1]] },
    // 21
    { hint: "The loop never enters a black circle.",
      set: [[42,2],[96,2],[104,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[35,1]] },
    // 23
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[49,2]] },
    // 24
    { hint: "The loop never enters a black circle.",
      set: [[43,2],[44,2],[98,2],[106,2]] },
    // 25
    { hint: "The loop never enters a black circle.",
      set: [[45,2],[46,2],[100,2],[108,2]] },
    // 26
    { hint: "The loop never enters a black circle.",
      set: [[48,2],[103,2],[111,2]] },
    // 27
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[41,1],[95,1]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[34,1]] },
    // 29
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[55,2]] },
    // 30
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[54,1],[110,1]] },
    // 31
    { hint: "The loop never enters a black circle.",
      set: [[51,2],[52,2],[107,2]] },
    // 32
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[99,2]] },
    // 33
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[50,2]] },
    // 34
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[105,2]] },
    // 35
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[97,2]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 37
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[53,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[109,1]] },
    // 39
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[47,2]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[101,1]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[102,1]] },
    // 42
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[40,2],[94,2]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[86,1]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[77,1]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[68,1]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[60,1]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[0,1]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[56,1]] },
    // 54
    { hint: "The line must go on, and this is its only way out.",
      set: [[64,1]] },
    // 55
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 56
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[21,2]] },
    // 57
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[22,2]] },
    // 58
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[23,1],[82,1]] },
    // 59
    { hint: "The line must go on, and this is its only way out.",
      set: [[83,1]] },
    // 60
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[30,2],[91,2]] },
    // 61
    { hint: "The line must go on, and this is its only way out.",
      set: [[90,1]] },
    // 62
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[37,2]] },
    // 63
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[38,2]] },
    // 64
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
