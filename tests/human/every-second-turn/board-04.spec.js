// Every Second Turn, board 04 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('every-second-turn', 4, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiZXZlcnktc2Vjb25kLXR1cm4iLCJkIjp7Im4iOjgsIm8iOiIxMDAwMTAxMDAwMTAwMDAwMDAwMDAwMDAwMDAxMDAwMDAxMDAwMDAwMDAwMDAxMDAwMTAwMDAwMDAwMDAwMDAxIiwiZSI6IiJ9fQ',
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
      set: [[4,1]] },
    // 6
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 7
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[3,2]] },
    // 8
    { hint: "The line must go on, and this is its only way out.",
      set: [[59,1]] },
    // 9
    { hint: "The line must go on, and this is its only way out.",
      set: [[60,1]] },
    // 10
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[1,1]] },
    // 11
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[57,2]] },
    // 12
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[58,2]] },
    // 13
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[61,1]] },
    // 15
    { hint: "The line must go on, and this is its only way out.",
      set: [[62,1]] },
    // 16
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[11,2]] },
    // 17
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[13,2]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[71,1]] },
    // 19
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[8,1]] },
    // 20
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[9,2]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[66,1]] },
    // 22
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[67,1]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[68,1]] },
    // 25
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[12,2]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[69,1]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[70,1]] },
    // 28
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[18,2]] },
    // 29
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[20,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[79,1]] },
    // 31
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[15,2]] },
    // 32
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[16,2]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[74,1]] },
    // 34
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[17,2]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[75,1]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[76,1]] },
    // 37
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[19,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[77,1]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[78,1]] },
    // 40
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[25,2]] },
    // 41
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[27,2]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[87,1]] },
    // 43
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[26,2]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[85,1]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[86,1]] },
    // 46
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[34,2]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[95,1]] },
    // 48
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[32,2]] },
    // 49
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[33,2]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[93,1]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[94,1]] },
    // 52
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[41,2]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[103,1]] },
    // 54
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[48,2]] },
    // 55
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[40,2]] },
    // 56
    { hint: "The line must go on, and this is its only way out.",
      set: [[102,1]] },
    // 57
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[110,2]] },
    // 58
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 59
    { hint: "The line must go on, and this is its only way out.",
      set: [[54,1]] },
    // 60
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[109,2]] },
    // 61
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 62
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[31,1]] },
    // 63
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[39,1]] },
    // 64
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[101,2]] },
    // 65
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
    // 66
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[108,2]] },
    // 67
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 68
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[24,2]] },
    // 69
    { hint: "The line must go on, and this is its only way out.",
      set: [[84,1]] },
    // 70
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[92,2]] },
    // 71
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 72
    { hint: "The line must go on, and this is its only way out.",
      set: [[64,1]] },
    // 73
    { hint: "The line must go on, and this is its only way out.",
      set: [[65,1]] },
    // 74
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[14,2]] },
    // 75
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 76
    { hint: "The line must go on, and this is its only way out.",
      set: [[73,1]] },
    // 77
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[22,2]] },
    // 78
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[21,2]] },
    // 79
    { hint: "The line must go on, and this is its only way out.",
      set: [[80,1]] },
    // 80
    { hint: "The line must go on, and this is its only way out.",
      set: [[81,1]] },
    // 81
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[23,1]] },
    // 82
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[82,2]] },
    // 83
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[83,2]] },
    // 84
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[28,2]] },
    // 85
    { hint: "The line must go on, and this is its only way out.",
      set: [[88,1]] },
    // 86
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[29,1]] },
    // 87
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[89,2]] },
    // 88
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[30,1]] },
    // 89
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[90,2]] },
    // 90
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[91,2]] },
    // 91
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[35,2]] },
    // 92
    { hint: "The line must go on, and this is its only way out.",
      set: [[96,1]] },
    // 93
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[36,1],[97,1]] },
    // 94
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[42,2]] },
    // 95
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[37,1]] },
    // 96
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[98,2]] },
    // 97
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[38,1]] },
    // 98
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[99,2]] },
    // 99
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[100,2]] },
    // 100
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 101
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[105,2]] },
    // 102
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 103
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 104
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[106,2]] },
    // 105
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 106
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[107,2]] },
    // 107
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
