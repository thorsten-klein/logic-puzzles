// Dotchi-Loop, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('dotchi-loop', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoiZG90Y2hpLWxvb3AiLCJkIjp7Im4iOjksImciOiIwMzAzMDMwMzAzMDMwMTA5MDkwMzAzMDMwMzA0MDQwMTA5MDkwMzAzMDMwYTBhMGEwMTA5MDkwZTBlMGUwYTBhMGEwYTA5MGQwZTAwMDAwMDAwMDUwZDBkMGQwZTAwMDAwMDA1MDUwZDBkMGQwNzA3MDAwMDA1MDUwNTA4MDgwNzA3MDIwMjBjMGMwNjA2MGIwNzBmMGYwZjBmMGMwNjA2MDYiLCJtIjoiMjEwMDAwMDAwMDAyMDIwMDEyMTAwMDAyMDIwMDIwMDAwMDEwMDEyMDIwMDAwMDAwMjAwMjAyMTAwMDAyMDIwMDIwMjAwMDAwMjAwMjAwMDAwIn19',
  steps: [
    // 1
    { hint: "The loop never enters a black circle.",
      set: [[0,2],[72,2]] },
    // 2
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[1,1],[73,1]] },
    // 3
    { hint: "The loop never enters a black circle.",
      set: [[9,2],[10,2],[74,2],[83,2]] },
    // 4
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 5
    { hint: "The loop never enters a black circle.",
      set: [[11,2],[12,2],[76,2],[85,2]] },
    // 6
    { hint: "The loop never enters a black circle.",
      set: [[15,2],[80,2],[89,2]] },
    // 7
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[7,2]] },
    // 8
    { hint: "The loop never enters a black circle.",
      set: [[20,2],[21,2],[86,2],[95,2]] },
    // 9
    { hint: "The loop never enters a black circle.",
      set: [[22,2],[23,2],[88,2],[97,2]] },
    // 10
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[14,1],[79,1]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
    // 12
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[98,2]] },
    // 13
    { hint: "The loop never enters a black circle.",
      set: [[24,2],[25,2],[91,2],[100,2]] },
    // 14
    { hint: "The loop never enters a black circle.",
      set: [[33,2],[34,2],[101,2],[110,2]] },
    // 15
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[32,1],[109,1]] },
    // 16
    { hint: "The loop never enters a black circle.",
      set: [[35,2],[36,2],[103,2],[112,2]] },
    // 17
    { hint: "The loop never enters a black circle.",
      set: [[42,2],[43,2],[111,2],[120,2]] },
    // 18
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[102,2]] },
    // 19
    { hint: "The loop never enters a black circle.",
      set: [[45,2],[46,2],[114,2],[123,2]] },
    // 20
    { hint: "The loop never enters a black circle.",
      set: [[47,2],[116,2],[125,2]] },
    // 21
    { hint: "The loop never enters a black circle.",
      set: [[52,2],[53,2],[122,2],[131,2]] },
    // 22
    { hint: "The loop never enters a black circle.",
      set: [[54,2],[55,2],[124,2],[133,2]] },
    // 23
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[115,2]] },
    // 24
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[132,2]] },
    // 25
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[134,2]] },
    // 26
    { hint: "The loop never enters a black circle.",
      set: [[56,2],[57,2],[127,2],[136,2]] },
    // 27
    { hint: "The loop never enters a black circle.",
      set: [[58,2],[59,2],[129,2],[138,2]] },
    // 28
    { hint: "The loop never enters a black circle.",
      set: [[64,2],[135,2]] },
    // 29
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[126,2]] },
    // 30
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[48,1],[117,1]] },
    // 31
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[65,2]] },
    // 32
    { hint: "The loop never enters a black circle.",
      set: [[66,2],[67,2]] },
    // 33
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[137,2]] },
    // 34
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[128,2]] },
    // 35
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[78,2]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[5,1]] },
    // 37
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[3,1]] },
    // 38
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[75,2]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[4,1]] },
    // 40
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[77,2]] },
    // 41
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[84,2]] },
    // 42
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[13,2]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[87,1]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[96,1]] },
    // 45
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[16,1]] },
    // 46
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[8,2]] },
    // 47
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[81,2]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[82,1]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[90,1]] },
    // 50
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[17,2]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[99,1]] },
    // 52
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[108,2]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 54
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[41,2],[118,2]] },
    // 55
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[119,2]] },
    // 56
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 57
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 58
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
    // 59
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[18,2]] },
    // 60
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[92,2]] },
    // 61
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[26,2]] },
    // 62
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[19,2]] },
    // 63
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[93,2]] },
    // 64
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[94,2]] },
    // 65
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[27,2]] },
    // 66
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[28,2]] },
    // 67
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[29,2]] },
    // 68
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[104,2]] },
    // 69
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[30,1]] },
    // 70
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[105,2]] },
    // 71
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[31,2]] },
    // 72
    { hint: "The line must go on, and this is its only way out.",
      set: [[106,1]] },
    // 73
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[107,2]] },
    // 74
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[39,2]] },
    // 75
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
    // 76
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 77
    { hint: "The line must go on, and this is its only way out.",
      set: [[113,1]] },
    // 78
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 79
    { hint: "The line must go on, and this is its only way out.",
      set: [[121,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
