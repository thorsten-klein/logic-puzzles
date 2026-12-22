// Rimotoejji, board 05 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('rimotoejji', 5, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoicmltb3RvZWpqaSIsImQiOnsibiI6OCwiYyI6IjAwNDAwMDAwMDUwMDAyNDAwMDMwMDAwMDAwMDAxMDAwNDUwMDA1MDAwMDAwMDAwMDMifX0',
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
      set: [[2,1]] },
    // 6
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[3,1]] },
    // 7
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[59,2]] },
    // 8
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[9,2]] },
    // 9
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[10,1],[67,1]] },
    // 10
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[4,1]] },
    // 11
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[60,2]] },
    // 12
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[13,2]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[71,1]] },
    // 14
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[20,2]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[79,1]] },
    // 16
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[27,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[87,1]] },
    // 18
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[28,2]] },
    // 19
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[80,1],[88,1]] },
    // 20
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[21,2]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 22
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[22,1]] },
    // 23
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[41,1]] },
    // 24
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[54,1]] },
    // 25
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[110,2]] },
    // 26
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[66,1]] },
    // 27
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[16,2]] },
    // 28
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[5,1]] },
    // 29
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[61,2]] },
    // 30
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[62,2]] },
    // 31
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[12,1],[70,1]] },
    // 32
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[11,1]] },
    // 33
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[68,2]] },
    // 34
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[69,2]] },
    // 35
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[15,1]] },
    // 36
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[74,2]] },
    // 37
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[17,1]] },
    // 38
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[75,2]] },
    // 39
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[18,1]] },
    // 40
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[76,2]] },
    // 41
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[19,2]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[77,1]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[78,1]] },
    // 44
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[26,2]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[86,1]] },
    // 46
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[23,1]] },
    // 47
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[82,2]] },
    // 48
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[25,1]] },
    // 49
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[85,2]] },
    // 50
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[32,1]] },
    // 51
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[24,1]] },
    // 52
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[83,2]] },
    // 53
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[84,2]] },
    // 54
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[33,1]] },
    // 55
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[93,2]] },
    // 56
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[34,2],[94,2]] },
    // 57
    { hint: "The line must go on, and this is its only way out.",
      set: [[95,1]] },
    // 58
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[103,2]] },
    // 59
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 60
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[35,1]] },
    // 61
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[96,2]] },
    // 62
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 63
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[105,2]] },
    // 64
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 65
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[39,1]] },
    // 66
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[73,2]] },
    // 67
    { hint: "The line must go on, and this is its only way out.",
      set: [[81,1]] },
    // 68
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[30,1]] },
    // 69
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[31,2]] },
    // 70
    { hint: "The line must go on, and this is its only way out.",
      set: [[91,1]] },
    // 71
    { hint: "The line must go on, and this is its only way out.",
      set: [[92,1]] },
    // 72
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[38,2],[100,2]] },
    // 73
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[29,1]] },
    // 74
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[89,2]] },
    // 75
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[90,2]] },
    // 76
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[1,2]] },
    // 77
    { hint: "The line must go on, and this is its only way out.",
      set: [[57,1]] },
    // 78
    { hint: "The line must go on, and this is its only way out.",
      set: [[58,1]] },
    // 79
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[8,2]] },
    // 80
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[7,2]] },
    // 81
    { hint: "The line must go on, and this is its only way out.",
      set: [[64,1]] },
    // 82
    { hint: "The line must go on, and this is its only way out.",
      set: [[65,1]] },
    // 83
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[14,2]] },
    // 84
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[36,1]] },
    // 85
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[97,2]] },
    // 86
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 87
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[106,2]] },
    // 88
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
    // 89
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[37,2]] },
    // 90
    { hint: "The line must go on, and this is its only way out.",
      set: [[98,1]] },
    // 91
    { hint: "The line must go on, and this is its only way out.",
      set: [[99,1]] },
    // 92
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[44,2]] },
    // 93
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[40,1]] },
    // 94
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[101,2]] },
    // 95
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[102,2]] },
    // 96
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 97
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[107,2]] },
    // 98
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 99
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 100
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[108,2]] },
    // 101
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
    // 102
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[109,2]] },
    // 103
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
