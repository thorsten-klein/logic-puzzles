// Rimotoejji, board 04 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('rimotoejji', 4, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoicmltb3RvZWpqaSIsImQiOnsibiI6OCwiYyI6IjAwMDQwMDAwMDAwMDAwMDAwMDIwMDUwMTAyMDAwMDEwMDAwMDAwMDAwMDUwMDAwMDUifX0',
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
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[3,1]] },
    // 6
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[4,1]] },
    // 7
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[60,2]] },
    // 8
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[23,2]] },
    // 9
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[25,2]] },
    // 10
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[30,2]] },
    // 11
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[16,2]] },
    // 12
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[32,2]] },
    // 13
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[39,2]] },
    // 14
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[42,2]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[96,1]] },
    // 16
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[43,1]] },
    // 17
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[48,2]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[103,1]] },
    // 19
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[47,1]] },
    // 20
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[50,1]] },
    // 21
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[105,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[97,1]] },
    // 23
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[35,2]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[88,1]] },
    // 25
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[51,1]] },
    // 26
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[106,2]] },
    // 27
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[53,1]] },
    // 28
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[54,1]] },
    // 29
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[109,2]] },
    // 30
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[110,2]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[102,1]] },
    // 32
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[41,2]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[95,1]] },
    // 34
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[58,1]] },
    // 35
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[64,1]] },
    // 37
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[1,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[57,1]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 40
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[59,2]] },
    // 41
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[5,1]] },
    // 42
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[61,2]] },
    // 43
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[62,2]] },
    // 44
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[9,2]] },
    // 45
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[10,1],[67,1]] },
    // 46
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[28,2]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[80,1]] },
    // 48
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[52,1]] },
    // 49
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[107,2]] },
    // 50
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[108,2]] },
    // 51
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[12,1]] },
    // 52
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[13,2]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[70,1]] },
    // 54
    { hint: "The line must go on, and this is its only way out.",
      set: [[71,1]] },
    // 55
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[14,2]] },
    // 56
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 57
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[21,2]] },
    // 58
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[20,2]] },
    // 59
    { hint: "The line must go on, and this is its only way out.",
      set: [[79,1]] },
    // 60
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[8,2]] },
    // 61
    { hint: "The line must go on, and this is its only way out.",
      set: [[65,1]] },
    // 62
    { hint: "The line must go on, and this is its only way out.",
      set: [[66,1]] },
    // 63
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[15,2]] },
    // 64
    { hint: "The line must go on, and this is its only way out.",
      set: [[73,1]] },
    // 65
    { hint: "The line must go on, and this is its only way out.",
      set: [[74,1]] },
    // 66
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[22,2]] },
    // 67
    { hint: "The line must go on, and this is its only way out.",
      set: [[81,1]] },
    // 68
    { hint: "The line must go on, and this is its only way out.",
      set: [[82,1]] },
    // 69
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[27,2]] },
    // 70
    { hint: "The line must go on, and this is its only way out.",
      set: [[87,1]] },
    // 71
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[34,2]] },
    // 72
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[29,2]] },
    // 73
    { hint: "The line must go on, and this is its only way out.",
      set: [[89,1]] },
    // 74
    { hint: "The line must go on, and this is its only way out.",
      set: [[90,1]] },
    // 75
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[36,2]] },
    // 76
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[98,2]] },
    // 77
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 78
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 79
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[99,2]] },
    // 80
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 81
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[38,2]] },
    // 82
    { hint: "The line must go on, and this is its only way out.",
      set: [[91,1]] },
    // 83
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[92,1],[100,1]] },
    // 84
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[46,2]] },
    // 85
    { hint: "The line must go on, and this is its only way out.",
      set: [[101,1]] },
    // 86
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[31,2]] },
    // 87
    { hint: "The line must go on, and this is its only way out.",
      set: [[83,1]] },
    // 88
    { hint: "The line must go on, and this is its only way out.",
      set: [[84,1]] },
    // 89
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[24,2]] },
    // 90
    { hint: "The line must go on, and this is its only way out.",
      set: [[75,1]] },
    // 91
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[17,2]] },
    // 92
    { hint: "The line must go on, and this is its only way out.",
      set: [[76,1]] },
    // 93
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[40,2]] },
    // 94
    { hint: "The line must go on, and this is its only way out.",
      set: [[93,1]] },
    // 95
    { hint: "The line must go on, and this is its only way out.",
      set: [[94,1]] },
    // 96
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[33,2]] },
    // 97
    { hint: "The line must go on, and this is its only way out.",
      set: [[85,1]] },
    // 98
    { hint: "The line must go on, and this is its only way out.",
      set: [[86,1]] },
    // 99
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[26,2]] },
    // 100
    { hint: "The line must go on, and this is its only way out.",
      set: [[77,1]] },
    // 101
    { hint: "The line must go on, and this is its only way out.",
      set: [[78,1]] },
    // 102
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[19,2]] },
    // 103
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[68,2]] },
    // 104
    { hint: "The line must go on, and this is its only way out.",
      set: [[11,1]] },
    // 105
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[69,2]] },
    // 106
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
