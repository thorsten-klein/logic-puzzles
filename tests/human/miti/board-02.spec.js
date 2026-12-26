// Miti, board 02 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('miti', 2, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoibWl0aSIsImQiOnsibiI6OCwiZCI6IjAwMTAwMDAwMDAwMDAwMTAwMDAwMDAwMDAwMTAxMDAwMDAwMDAwMDAxMDEwMTAwMDAwMDAwMDEwMDAwMDAwMDAwMDAwMTAwMDAwMDAwMDAwMCJ9fQ',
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
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[1,2]] },
    // 6
    { hint: "The line must go on, and this is its only way out.",
      set: [[57,1]] },
    // 7
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[2,1],[58,1]] },
    // 8
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[3,1]] },
    // 9
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[59,2]] },
    // 10
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[4,1]] },
    // 11
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[60,2]] },
    // 12
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[5,1]] },
    // 13
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[61,2]] },
    // 14
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[62,2]] },
    // 15
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[10,1]] },
    // 16
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[11,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[68,1]] },
    // 18
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[12,1],[69,1]] },
    // 19
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[64,1]] },
    // 20
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[7,2]] },
    // 21
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[71,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[13,1]] },
    // 23
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[70,2]] },
    // 24
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[20,1],[79,1]] },
    // 25
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[72,1]] },
    // 26
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[14,2]] },
    // 27
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[65,1]] },
    // 28
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[8,2]] },
    // 29
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[21,2],[73,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[15,1]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[80,1]] },
    // 32
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[22,1],[81,1]] },
    // 33
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[87,2]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 35
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[34,1],[95,1]] },
    // 36
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[88,1]] },
    // 37
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[28,2]] },
    // 38
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[96,2]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[35,1]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 41
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[103,1]] },
    // 42
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[41,2]] },
    // 43
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[48,2]] },
    // 44
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[102,1]] },
    // 45
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[50,1]] },
    // 46
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[105,2]] },
    // 47
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[51,1]] },
    // 48
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[106,2]] },
    // 49
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[43,1]] },
    // 50
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[97,2]] },
    // 51
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[52,1]] },
    // 52
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[107,2]] },
    // 53
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[44,1]] },
    // 54
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[98,2]] },
    // 55
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[36,1]] },
    // 56
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[89,2]] },
    // 57
    { hint: "The line must go on, and this is its only way out.",
      set: [[29,1]] },
    // 58
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[53,1]] },
    // 59
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[108,2]] },
    // 60
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[45,1]] },
    // 61
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[99,2]] },
    // 62
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[37,1]] },
    // 63
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[90,2]] },
    // 64
    { hint: "Three walls meet at this dot, so the road crosses no more borders here.",
      set: [[46,2],[109,2]] },
    // 65
    { hint: "The line must go on, and this is its only way out.",
      set: [[100,1]] },
    // 66
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[47,1],[101,1]] },
    // 67
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[110,2]] },
    // 68
    { hint: "The line must go on, and this is its only way out.",
      set: [[54,1]] },
    // 69
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[40,2]] },
    // 70
    { hint: "The line must go on, and this is its only way out.",
      set: [[94,1]] },
    // 71
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[33,2],[86,2]] },
    // 72
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[93,1]] },
    // 73
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[39,2]] },
    // 74
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[78,2]] },
    // 75
    { hint: "The line must go on, and this is its only way out.",
      set: [[19,1]] },
    // 76
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[18,2],[77,2]] },
    // 77
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 78
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[25,1],[76,1]] },
    // 79
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[17,2]] },
    // 80
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[24,2],[84,2]] },
    // 81
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[85,2]] },
    // 82
    { hint: "The line must go on, and this is its only way out.",
      set: [[32,1]] },
    // 83
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[75,1]] },
    // 84
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[9,2]] },
    // 85
    { hint: "The line must go on, and this is its only way out.",
      set: [[66,1]] },
    // 86
    { hint: "The line must go on, and this is its only way out.",
      set: [[67,1]] },
    // 87
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[16,2],[74,2]] },
    // 88
    { hint: "At most two walls meet at a point without a dot, so the road must cross the open borders here.",
      set: [[23,1]] },
    // 89
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[82,2]] },
    // 90
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[83,2]] },
    // 91
    { hint: "The line must go on, and this is its only way out.",
      set: [[30,1]] },
    // 92
    { hint: "Three walls meet at this dot, so the road must cross the open borders here.",
      set: [[31,1]] },
    // 93
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[91,2]] },
    // 94
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[92,2]] },
    // 95
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
