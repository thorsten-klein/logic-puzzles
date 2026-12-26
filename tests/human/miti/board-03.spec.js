// Miti, board 03 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('miti', 3, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoibWl0aSIsImQiOnsibiI6OCwiZCI6IjAwMDAwMDAwMDAwMDEwMTAwMDEwMDAwMDAwMTAwMDAwMDAwMDAwMDAxMDEwMDAxMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAxMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[0,1],[56,1]] },
    // 2
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[6,1],[63,1]] },
    // 3
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[49,1],[104,1]] },
    // 4
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[55,1],[111,1]] },
    // 5
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[1,1]] },
    // 6
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[57,2]] },
    // 7
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[2,1]] },
    // 8
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[58,2]] },
    // 9
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[3,1]] },
    // 10
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[59,2]] },
    // 11
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[4,1]] },
    // 12
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[60,2]] },
    // 13
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[5,1]] },
    // 14
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[61,2]] },
    // 15
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[62,2]] },
    // 16
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[8,1]] },
    // 17
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[9,2]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[66,1]] },
    // 19
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[10,1],[67,1]] },
    // 20
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[11,2]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[68,1]] },
    // 22
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[12,1],[69,1]] },
    // 23
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[64,2]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[7,1]] },
    // 25
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[65,2]] },
    // 26
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[14,1],[72,1]] },
    // 27
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[71,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[13,1]] },
    // 29
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[70,2]] },
    // 30
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[20,1],[79,1]] },
    // 31
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[80,1]] },
    // 32
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[21,2]] },
    // 33
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[87,1]] },
    // 34
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[27,2]] },
    // 35
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[88,1]] },
    // 36
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[28,2]] },
    // 37
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[81,1]] },
    // 38
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[35,2],[89,2]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[29,1]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[96,1]] },
    // 41
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[36,1],[97,1]] },
    // 42
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[42,2]] },
    // 43
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[95,1]] },
    // 44
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[34,2]] },
    // 45
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[86,1]] },
    // 46
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[26,2],[33,2],[85,2]] },
    // 47
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[25,1],[77,1]] },
    // 48
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[18,2],[19,2]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[78,1]] },
    // 50
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[32,1],[93,1]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[94,1]] },
    // 52
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[103,1]] },
    // 53
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[41,2]] },
    // 54
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[48,2]] },
    // 55
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[102,1]] },
    // 56
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[40,2]] },
    // 57
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[50,1]] },
    // 58
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[105,2]] },
    // 59
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 60
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[51,1]] },
    // 61
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[106,2]] },
    // 62
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[52,2]] },
    // 63
    { hint: "The line must go on, and this is its only way out.",
      set: [[107,1]] },
    // 64
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[53,1],[108,1]] },
    // 65
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[54,1]] },
    // 66
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[109,2]] },
    // 67
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[110,2]] },
    // 68
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 69
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[17,2]] },
    // 70
    { hint: "The line must go on, and this is its only way out.",
      set: [[76,1]] },
    // 71
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[24,2],[84,2]] },
    // 72
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[75,1]] },
    // 73
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[16,2]] },
    // 74
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[46,2]] },
    // 75
    { hint: "The line must go on, and this is its only way out.",
      set: [[101,1]] },
    // 76
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[39,2]] },
    // 77
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[100,1]] },
    // 78
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[45,2]] },
    // 79
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[92,2]] },
    // 80
    { hint: "The line must go on, and this is its only way out.",
      set: [[31,1]] },
    // 81
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
    // 82
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[83,2]] },
    // 83
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 84
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[74,2]] },
    // 85
    { hint: "The line must go on, and this is its only way out.",
      set: [[15,1]] },
    // 86
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[73,2]] },
    // 87
    { hint: "The line must go on, and this is its only way out.",
      set: [[22,1]] },
    // 88
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[82,2]] },
    // 89
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[30,1]] },
    // 90
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[90,2]] },
    // 91
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[91,2]] },
    // 92
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[37,1]] },
    // 93
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[98,2]] },
    // 94
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[99,2]] },
    // 95
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
