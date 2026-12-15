// Every Second Turn, board 03 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('every-second-turn', 3, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiZXZlcnktc2Vjb25kLXR1cm4iLCJkIjp7Im4iOjgsIm8iOiIwMDAwMDAwMTEwMDEwMDAwMDEwMDAxMDAwMDEwMDAwMDAwMDAwMTAwMTAwMDAwMDAwMDAwMTAxMDEwMDAwMDAwIiwiZSI6IiJ9fQ',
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
      set: [[1,1]] },
    // 6
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[57,2]] },
    // 7
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 8
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[58,2]] },
    // 9
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[3,1]] },
    // 10
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[59,2]] },
    // 11
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[4,1]] },
    // 12
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[60,2]] },
    // 13
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[5,1]] },
    // 14
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[61,2]] },
    // 15
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[62,2]] },
    // 16
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[7,1]] },
    // 17
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[64,2]] },
    // 18
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[14,1],[72,1]] },
    // 19
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[12,1]] },
    // 20
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[15,2]] },
    // 21
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[21,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[80,1]] },
    // 23
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[28,2]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[88,1]] },
    // 25
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[35,1]] },
    // 26
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[96,2]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 28
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[105,2]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 30
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[29,1]] },
    // 31
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[8,1]] },
    // 32
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[65,2]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[73,1]] },
    // 34
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[9,2]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[66,1]] },
    // 36
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[10,1],[67,1]] },
    // 37
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[16,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[74,1]] },
    // 39
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[22,2]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[81,1]] },
    // 41
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[89,2]] },
    // 42
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[23,1]] },
    // 43
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[82,2]] },
    // 44
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[30,1]] },
    // 45
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[90,2]] },
    // 46
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[36,1]] },
    // 47
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[97,2]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 49
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[106,2]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
    // 51
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[37,1]] },
    // 52
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[98,2]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 54
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[91,2]] },
    // 55
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[107,2]] },
    // 56
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 57
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[31,1]] },
    // 58
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[83,2]] },
    // 59
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[38,1]] },
    // 60
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[99,2]] },
    // 61
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 62
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[92,2]] },
    // 63
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[108,2]] },
    // 64
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 65
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[32,1]] },
    // 66
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[84,2]] },
    // 67
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[11,1]] },
    // 68
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[68,2]] },
    // 69
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[69,2]] },
    // 70
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[13,2]] },
    // 71
    { hint: "The line must go on, and this is its only way out.",
      set: [[70,1]] },
    // 72
    { hint: "The line must go on, and this is its only way out.",
      set: [[71,1]] },
    // 73
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[17,1]] },
    // 74
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[75,2]] },
    // 75
    { hint: "The line must go on, and this is its only way out.",
      set: [[24,1]] },
    // 76
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[18,1]] },
    // 77
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[76,2]] },
    // 78
    { hint: "The line must go on, and this is its only way out.",
      set: [[25,1]] },
    // 79
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[19,2]] },
    // 80
    { hint: "The line must go on, and this is its only way out.",
      set: [[77,1]] },
    // 81
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[26,2],[85,2]] },
    // 82
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[20,2]] },
    // 83
    { hint: "The line must go on, and this is its only way out.",
      set: [[78,1]] },
    // 84
    { hint: "The line must go on, and this is its only way out.",
      set: [[79,1]] },
    // 85
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[27,2]] },
    // 86
    { hint: "The line must go on, and this is its only way out.",
      set: [[86,1]] },
    // 87
    { hint: "The line must go on, and this is its only way out.",
      set: [[87,1]] },
    // 88
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[34,2]] },
    // 89
    { hint: "The line must go on, and this is its only way out.",
      set: [[95,1]] },
    // 90
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[33,2]] },
    // 91
    { hint: "The line must go on, and this is its only way out.",
      set: [[93,1]] },
    // 92
    { hint: "The line must go on, and this is its only way out.",
      set: [[94,1]] },
    // 93
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[39,2]] },
    // 94
    { hint: "The line must go on, and this is its only way out.",
      set: [[100,1]] },
    // 95
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[46,2]] },
    // 96
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[41,2]] },
    // 97
    { hint: "The line must go on, and this is its only way out.",
      set: [[103,1]] },
    // 98
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[48,2]] },
    // 99
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[40,2]] },
    // 100
    { hint: "The line must go on, and this is its only way out.",
      set: [[101,1]] },
    // 101
    { hint: "The line must go on, and this is its only way out.",
      set: [[102,1]] },
    // 102
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[109,2]] },
    // 103
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 104
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[110,2]] },
    // 105
    { hint: "The line must go on, and this is its only way out.",
      set: [[54,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
