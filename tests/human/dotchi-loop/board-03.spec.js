// Dotchi-Loop, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('dotchi-loop', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiZG90Y2hpLWxvb3AiLCJkIjp7Im4iOjgsImciOiIwMTAxMDQwNDBhMDMwMDA3MDEwNTA0MDQwYTAwMDAwNzA1MDUwNDA0MDAwMDAwMDcwOTA1MDUwNTAwMDAwMDAwMDkwODAyMGMwYzBjMDAwMDA5MDkwMjBjMGMwYzBjMGMwOTA5MDIwYjBjMGMwYzBjMDkwNjA2MGIwYzBjMGMwYyIsIm0iOiIxMDEwMTAwMDAwMDAwMjAwMDAyMTAwMDAwMjAyMDIwMDAxMDAwMDIwMDAyMjEyMDIwMjAyMTAwMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[0,1],[56,1]] },
    // 2
    { hint: "The loop never enters a black circle.",
      set: [[11,2],[12,2],[61,2],[69,2]] },
    // 3
    { hint: "The loop never enters a black circle.",
      set: [[15,2],[16,2],[66,2],[74,2]] },
    // 4
    { hint: "The loop never enters a black circle.",
      set: [[21,2],[22,2],[73,2],[81,2]] },
    // 5
    { hint: "The loop never enters a black circle.",
      set: [[23,2],[24,2],[75,2],[83,2]] },
    // 6
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[17,1],[67,1]] },
    // 7
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[82,2]] },
    // 8
    { hint: "The loop never enters a black circle.",
      set: [[25,2],[26,2],[77,2],[85,2]] },
    // 9
    { hint: "The loop never enters a black circle.",
      set: [[33,2],[34,2],[86,2],[94,2]] },
    // 10
    { hint: "The loop never enters a black circle.",
      set: [[36,2],[37,2],[90,2],[98,2]] },
    // 11
    { hint: "The loop never enters a black circle.",
      set: [[38,2],[91,2],[99,2]] },
    // 12
    { hint: "The loop never enters a black circle.",
      set: [[39,2],[40,2],[93,2],[101,2]] },
    // 13
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[32,2]] },
    // 14
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[92,1],[100,1]] },
    // 15
    { hint: "The loop never enters a black circle.",
      set: [[41,2],[95,2],[103,2]] },
    // 16
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[87,2]] },
    // 17
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[102,2]] },
    // 18
    { hint: "The loop never enters a black circle.",
      set: [[42,2],[43,2],[97,2],[105,2]] },
    // 19
    { hint: "The loop never enters a black circle.",
      set: [[44,2],[45,2],[107,2]] },
    // 20
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[106,2]] },
    // 21
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[46,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[108,1]] },
    // 23
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[48,2]] },
    // 24
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[111,2]] },
    // 25
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[55,2]] },
    // 26
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[47,2]] },
    // 27
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[109,2]] },
    // 28
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[110,2]] },
    // 29
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[54,2]] },
    // 30
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[53,2]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[104,1]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[96,1]] },
    // 37
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[28,1]] },
    // 38
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[18,2]] },
    // 39
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[19,2]] },
    // 40
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[27,2]] },
    // 41
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[78,2]] },
    // 42
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[79,2]] },
    // 43
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[20,2]] },
    // 44
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[70,2]] },
    // 45
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[71,2]] },
    // 46
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 47
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[63,2]] },
    // 48
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[13,2]] },
    // 49
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[62,2]] },
    // 50
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[5,2]] },
    // 51
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[4,2]] },
    // 52
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[3,1],[60,1]] },
    // 53
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 54
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[59,2]] },
    // 55
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[1,2]] },
    // 56
    { hint: "The line must go on, and this is its only way out.",
      set: [[57,1]] },
    // 57
    { hint: "The line must go on, and this is its only way out.",
      set: [[58,1]] },
    // 58
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[7,2]] },
    // 59
    { hint: "The line must go on, and this is its only way out.",
      set: [[64,1]] },
    // 60
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[8,1]] },
    // 61
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[65,2]] },
    // 62
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[9,2]] },
    // 63
    { hint: "The line must go on, and this is its only way out.",
      set: [[10,1]] },
    // 64
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[68,2]] },
    // 65
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[14,2]] },
    // 66
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 67
    { hint: "The line must go on, and this is its only way out.",
      set: [[76,1]] },
    // 68
    { hint: "The line must go on, and this is its only way out.",
      set: [[80,1]] },
    // 69
    { hint: "The line must go on, and this is its only way out.",
      set: [[84,1]] },
    // 70
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[88,2]] },
    // 71
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2]] },
    // 72
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[30,2]] },
    // 73
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[29,2]] },
    // 74
    { hint: "The line must go on, and this is its only way out.",
      set: [[89,1]] },
    // 75
    { hint: "The line must go on, and this is its only way out.",
      set: [[35,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
