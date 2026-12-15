// Miti, board 03 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('miti', 3, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoibWl0aSIsImQiOnsibiI6OCwiZCI6IjAwMDAwMDAwMDAwMDAwMTAwMDEwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDEwMTAwMDAwMDAwMDAwMDAwMDAwMDAwMDEwMDAwMDAwMDAwMDEwMCJ9fQ',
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
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[9,1]] },
    // 18
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[66,2]] },
    // 19
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[10,1]] },
    // 20
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[67,2]] },
    // 21
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[11,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[68,1]] },
    // 23
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[12,1],[69,1]] },
    // 24
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[64,2]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[7,1]] },
    // 26
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[65,2]] },
    // 27
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[14,1],[72,1]] },
    // 28
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[15,1]] },
    // 29
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[73,2]] },
    // 30
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[16,1]] },
    // 31
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[74,2]] },
    // 32
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[71,1]] },
    // 33
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[13,2]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[70,1]] },
    // 35
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[22,1]] },
    // 36
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[79,1]] },
    // 37
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[20,2]] },
    // 38
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[80,1]] },
    // 39
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[21,2]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[81,1]] },
    // 41
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[87,2]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 43
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[34,1],[95,1]] },
    // 44
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[88,1]] },
    // 45
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[28,2]] },
    // 46
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[96,1]] },
    // 47
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[35,2]] },
    // 48
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[42,2]] },
    // 49
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[89,1]] },
    // 50
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[29,2]] },
    // 51
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[97,1]] },
    // 52
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[36,2]] },
    // 53
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[90,1]] },
    // 54
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[103,1]] },
    // 55
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[41,2]] },
    // 56
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[48,2]] },
    // 57
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[102,1]] },
    // 58
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[50,1]] },
    // 59
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[105,2]] },
    // 60
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 61
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[51,1]] },
    // 62
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[106,2]] },
    // 63
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[44,2],[107,2]] },
    // 64
    { hint: "The line must go on, and this is its only way out.",
      set: [[98,1]] },
    // 65
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[37,2]] },
    // 66
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[45,1],[99,1]] },
    // 67
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 68
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[53,1]] },
    // 69
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[108,2]] },
    // 70
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[54,2]] },
    // 71
    { hint: "The line must go on, and this is its only way out.",
      set: [[109,1]] },
    // 72
    { hint: "The line must go on, and this is its only way out.",
      set: [[110,1]] },
    // 73
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[47,2]] },
    // 74
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[19,2]] },
    // 75
    { hint: "The line must go on, and this is its only way out.",
      set: [[78,1]] },
    // 76
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[26,2],[86,2]] },
    // 77
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[77,1]] },
    // 78
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[18,2]] },
    // 79
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[82,2]] },
    // 80
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 81
    { hint: "The line must go on, and this is its only way out.",
      set: [[30,1]] },
    // 82
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[83,2]] },
    // 83
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[94,2]] },
    // 84
    { hint: "The line must go on, and this is its only way out.",
      set: [[33,1]] },
    // 85
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 86
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[85,2]] },
    // 87
    { hint: "The line must go on, and this is its only way out.",
      set: [[25,1]] },
    // 88
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[76,2]] },
    // 89
    { hint: "The line must go on, and this is its only way out.",
      set: [[17,1]] },
    // 90
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[75,2]] },
    // 91
    { hint: "The line must go on, and this is its only way out.",
      set: [[24,1]] },
    // 92
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[84,2]] },
    // 93
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[31,1]] },
    // 94
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[91,2]] },
    // 95
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
    // 96
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[32,1]] },
    // 97
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[92,2]] },
    // 98
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[93,2]] },
    // 99
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[39,1]] },
    // 100
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[100,2]] },
    // 101
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[101,2]] },
    // 102
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
