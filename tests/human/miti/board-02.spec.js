// Miti, board 02 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('miti', 2, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoibWl0aSIsImQiOnsibiI6OCwiZCI6IjAwMDAwMDEwMDAwMDEwMDAwMDEwMDAwMDAwMDAwMDAwMDAxMDAwMDAxMDAwMDAxMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAxMDEwMCJ9fQ',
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
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[5,2]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[61,1]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[62,1]] },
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
      set: [[64,2]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[7,1]] },
    // 22
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[65,2]] },
    // 23
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[14,1],[72,1]] },
    // 24
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[71,1]] },
    // 25
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[13,2]] },
    // 26
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[79,1]] },
    // 27
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[20,2]] },
    // 28
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[70,1]] },
    // 29
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[12,2]] },
    // 30
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[27,2],[78,2]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[19,1]] },
    // 32
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[26,1],[86,1]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[87,1]] },
    // 34
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[80,1]] },
    // 35
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[21,2]] },
    // 36
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[88,1]] },
    // 37
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[28,2]] },
    // 38
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[81,1]] },
    // 39
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[35,2],[89,2]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[29,1]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[96,1]] },
    // 42
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[36,1],[97,1]] },
    // 43
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[42,2]] },
    // 44
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[95,1]] },
    // 45
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[34,2]] },
    // 46
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[103,1]] },
    // 47
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[41,2]] },
    // 48
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[48,2]] },
    // 49
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[94,1]] },
    // 50
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[33,2]] },
    // 51
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[102,1]] },
    // 52
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[40,2]] },
    // 53
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[93,1]] },
    // 54
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[50,1]] },
    // 55
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[105,2]] },
    // 56
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 57
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[51,1]] },
    // 58
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[106,2]] },
    // 59
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[52,2]] },
    // 60
    { hint: "The line must go on, and this is its only way out.",
      set: [[107,1]] },
    // 61
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[53,1],[108,1]] },
    // 62
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[54,2]] },
    // 63
    { hint: "The line must go on, and this is its only way out.",
      set: [[109,1]] },
    // 64
    { hint: "The line must go on, and this is its only way out.",
      set: [[110,1]] },
    // 65
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[47,2]] },
    // 66
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[101,1]] },
    // 67
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[39,2]] },
    // 68
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[46,2]] },
    // 69
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[100,1]] },
    // 70
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[45,2]] },
    // 71
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[77,2]] },
    // 72
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[98,2]] },
    // 73
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 74
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[99,2]] },
    // 75
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[37,1]] },
    // 76
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[90,2]] },
    // 77
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[38,1]] },
    // 78
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[91,2]] },
    // 79
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[92,2]] },
    // 80
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[30,1]] },
    // 81
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[82,2]] },
    // 82
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[31,1]] },
    // 83
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[83,2]] },
    // 84
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[23,1]] },
    // 85
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[24,2],[84,2]] },
    // 86
    { hint: "The line must go on, and this is its only way out.",
      set: [[75,1]] },
    // 87
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[16,2],[17,2]] },
    // 88
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[25,1],[76,1]] },
    // 89
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[85,2]] },
    // 90
    { hint: "The line must go on, and this is its only way out.",
      set: [[32,1]] },
    // 91
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[18,2]] },
    // 92
    { hint: "The line must go on, and this is its only way out.",
      set: [[68,1]] },
    // 93
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[11,2]] },
    // 94
    { hint: "The line must go on, and this is its only way out.",
      set: [[69,1]] },
    // 95
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[73,2]] },
    // 96
    { hint: "The line must go on, and this is its only way out.",
      set: [[15,1]] },
    // 97
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[74,2]] },
    // 98
    { hint: "The line must go on, and this is its only way out.",
      set: [[22,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
