// Dotchi-Loop, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('dotchi-loop', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoiZG90Y2hpLWxvb3AiLCJkIjp7Im4iOjEwLCJnIjoiMDMwMzAzMDUwNTA1MDUwODA4MGMwZDBkMGQwZjA1MDUwNTBjMGMwYzBkMGQwZjBmMDIwMjA0MDQwYzBjMGIwZjBmMGYwZjBmMGkwNDA0MDQwYjBiMGcwMDAwMGkwaTA0MDQwNDBoMDAwMDAwMDAwaTBpMGkwOTA2MGgwaDBoMDAwYTBhMGEwajA5MDkwaDBoMGUwYTBhMGEwNzA3MDcwNzBlMGUwZTBlMGUwNzA3MDcwNzA3MGUwZTBlMGUwZTAxMDEwNzA3MDciLCJtIjoiMDAwMDEwMDIwMDEwMjAyMDEwMDAxMjAyMDAyMDIyMTIxMDIwMDAwMDEwMDAwMjAyMDAwMjAxMjAxMTAwMDAwMTAwMjAwMDIyMDAwMDExMDIwMDAyMTAyMDAwMDAwMDIwMjAwMCJ9fQ',
  steps: [
    // 1
    { hint: "The loop never enters a black circle.",
      set: [[6,2],[7,2],[97,2]] },
    // 2
    { hint: "The loop never enters a black circle.",
      set: [[10,2],[11,2],[92,2],[102,2]] },
    // 3
    { hint: "The loop never enters a black circle.",
      set: [[12,2],[13,2],[94,2],[104,2]] },
    // 4
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[3,1],[4,1]] },
    // 5
    { hint: "The loop never enters a black circle.",
      set: [[18,2],[19,2],[101,2],[111,2]] },
    // 6
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[100,1],[110,1]] },
    // 7
    { hint: "The loop never enters a black circle.",
      set: [[20,2],[21,2],[103,2],[113,2]] },
    // 8
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[93,2]] },
    // 9
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 11
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[112,2]] },
    // 12
    { hint: "The loop never enters a black circle.",
      set: [[23,2],[24,2],[106,2],[116,2]] },
    // 13
    { hint: "The loop never enters a black circle.",
      set: [[25,2],[26,2],[108,2],[118,2]] },
    // 14
    { hint: "The loop never enters a black circle.",
      set: [[109,2],[119,2]] },
    // 15
    { hint: "The loop never enters a black circle.",
      set: [[27,2],[28,2],[121,2]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[120,1]] },
    // 17
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[29,1],[122,1]] },
    // 18
    { hint: "The loop never enters a black circle.",
      set: [[30,2],[31,2],[114,2],[124,2]] },
    // 19
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[22,2]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[123,1]] },
    // 21
    { hint: "The loop never enters a black circle.",
      set: [[40,2],[41,2],[125,2],[135,2]] },
    // 22
    { hint: "The loop never enters a black circle.",
      set: [[42,2],[43,2],[127,2],[137,2]] },
    // 23
    { hint: "The loop never enters a black circle.",
      set: [[45,2],[46,2],[131,2],[141,2]] },
    // 24
    { hint: "The loop never enters a black circle.",
      set: [[48,2],[49,2],[134,2],[144,2]] },
    // 25
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[39,2]] },
    // 26
    { hint: "The loop never enters a black circle.",
      set: [[59,2],[60,2],[146,2],[156,2]] },
    // 27
    { hint: "The loop never enters a black circle.",
      set: [[63,2],[150,2],[160,2]] },
    // 28
    { hint: "The loop never enters a black circle.",
      set: [[64,2],[151,2],[161,2]] },
    // 29
    { hint: "The loop never enters a black circle.",
      set: [[71,2],[159,2],[169,2]] },
    // 30
    { hint: "The loop never enters a black circle.",
      set: [[74,2],[75,2],[163,2],[173,2]] },
    // 31
    { hint: "The loop never enters a black circle.",
      set: [[77,2],[78,2],[166,2],[176,2]] },
    // 32
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[68,1],[69,1]] },
    // 33
    { hint: "The loop never enters a black circle.",
      set: [[84,2],[85,2],[174,2]] },
    // 34
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[76,1],[164,1]] },
    // 35
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[83,2]] },
    // 36
    { hint: "The loop never enters a black circle.",
      set: [[86,2],[87,2]] },
    // 37
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[175,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[165,1]] },
    // 39
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[67,2],[155,2]] },
    // 40
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[38,2]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[133,1]] },
    // 42
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[0,1]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[90,1]] },
    // 44
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[91,2]] },
    // 45
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[9,2]] },
    // 46
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[95,1]] },
    // 48
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[96,2]] },
    // 49
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[14,1],[15,1]] },
    // 50
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[105,2]] },
    // 51
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[115,2]] },
    // 52
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[32,2]] },
    // 53
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[8,2]] },
    // 54
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[98,2]] },
    // 55
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[99,2]] },
    // 56
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[17,2]] },
    // 57
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[16,2]] },
    // 58
    { hint: "The line must go on, and this is its only way out.",
      set: [[107,1]] },
    // 59
    { hint: "The line must go on, and this is its only way out.",
      set: [[117,1]] },
    // 60
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[36,2]] },
    // 61
    { hint: "The line must go on, and this is its only way out.",
      set: [[130,1]] },
    // 62
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[37,2]] },
    // 63
    { hint: "The line must go on, and this is its only way out.",
      set: [[132,1]] },
    // 64
    { hint: "The line must go on, and this is its only way out.",
      set: [[140,1]] },
    // 65
    { hint: "The line must go on, and this is its only way out.",
      set: [[54,1]] },
    // 66
    { hint: "The line must go on, and this is its only way out.",
      set: [[55,1]] },
    // 67
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[47,2]] },
    // 68
    { hint: "The line must go on, and this is its only way out.",
      set: [[142,1]] },
    // 69
    { hint: "The line must go on, and this is its only way out.",
      set: [[143,1]] },
    // 70
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[56,2],[152,2]] },
    // 71
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[57,2]] },
    // 72
    { hint: "The line must go on, and this is its only way out.",
      set: [[153,1]] },
    // 73
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[70,1]] },
    // 74
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[157,2],[167,2]] },
    // 75
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[72,2]] },
    // 76
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[170,2]] },
    // 77
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[81,2]] },
    // 78
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[73,2]] },
    // 79
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[171,2]] },
    // 80
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[82,2]] },
    // 81
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[172,2]] },
    // 82
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[162,2]] },
    // 83
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[65,2]] },
    // 84
    { hint: "The line must go on, and this is its only way out.",
      set: [[66,1]] },
    // 85
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[154,2]] },
    // 86
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[58,2]] },
    // 87
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[145,2]] },
    // 88
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[50,2]] },
    // 89
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[51,1],[136,1]] },
    // 90
    { hint: "The line must go on, and this is its only way out.",
      set: [[126,1]] },
    // 91
    { hint: "The line must go on, and this is its only way out.",
      set: [[33,1]] },
    // 92
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[34,2]] },
    // 93
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[35,2]] },
    // 94
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[128,2]] },
    // 95
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[129,2]] },
    // 96
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[44,2]] },
    // 97
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[138,2]] },
    // 98
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[139,2]] },
    // 99
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[52,2]] },
    // 100
    { hint: "The line must go on, and this is its only way out.",
      set: [[147,1]] },
    // 101
    { hint: "The line must go on, and this is its only way out.",
      set: [[61,1]] },
    // 102
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[53,2]] },
    // 103
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[148,2]] },
    // 104
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[149,2]] },
    // 105
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[62,2]] },
    // 106
    { hint: "The line must go on, and this is its only way out.",
      set: [[158,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
