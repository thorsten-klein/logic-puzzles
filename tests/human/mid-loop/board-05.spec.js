// Mid-Loop, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('mid-loop', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoibWlkLWxvb3AiLCJkIjp7Im4iOjgsImMiOiIwMDAwMDAwMDAwMDAxMDAwMDAwMTAwMDAwMTAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDEwMDAwMDAwMDAwIiwiZSI6IjUsMTMsMjYsMjgsMzYsNDAsNDMsNTEsNzAsNzcsODAsOTMsMTAyLDEwNSJ9fQ',
  steps: [
    // 1
    { hint: "The loop passes every dot.",
      set: [[5,1]] },
    // 2
    { hint: "The loop passes every dot.",
      set: [[13,1]] },
    // 3
    { hint: "The loop passes every dot.",
      set: [[26,1]] },
    // 4
    { hint: "The loop passes every dot.",
      set: [[28,1]] },
    // 5
    { hint: "The loop passes every dot.",
      set: [[36,1]] },
    // 6
    { hint: "The loop passes every dot.",
      set: [[40,1]] },
    // 7
    { hint: "The loop passes every dot.",
      set: [[43,1]] },
    // 8
    { hint: "The loop passes every dot.",
      set: [[51,1]] },
    // 9
    { hint: "The loop passes every dot.",
      set: [[70,1]] },
    // 10
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[12,2],[62,2]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[63,1]] },
    // 13
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[71,2]] },
    // 14
    { hint: "The loop passes every dot.",
      set: [[77,1]] },
    // 15
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[25,2],[85,2]] },
    // 16
    { hint: "The loop passes every dot.",
      set: [[80,1]] },
    // 17
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[88,2]] },
    // 18
    { hint: "The loop passes every dot.",
      set: [[93,1]] },
    // 19
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[39,2],[101,2]] },
    // 20
    { hint: "The loop passes every dot.",
      set: [[102,1]] },
    // 21
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[41,2],[94,2]] },
    // 22
    { hint: "The loop passes every dot.",
      set: [[105,1]] },
    // 23
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[42,2],[97,2]] },
    // 24
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[4,1]] },
    // 25
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[61,2]] },
    // 26
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[3,2]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[60,1]] },
    // 28
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 29
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[11,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[68,1]] },
    // 31
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[69,2]] },
    // 32
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[21,1]] },
    // 33
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[72,2]] },
    // 34
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[81,2]] },
    // 35
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[22,1]] },
    // 36
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[73,2]] },
    // 37
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[23,2]] },
    // 38
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[27,2]] },
    // 39
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[29,2]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[89,1]] },
    // 41
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[35,2]] },
    // 42
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[96,2]] },
    // 43
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[104,2]] },
    // 44
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[49,2]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 46
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[106,2]] },
    // 47
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[18,2]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[19,1]] },
    // 49
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[20,2],[78,2]] },
    // 50
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[79,2]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[86,1]] },
    // 52
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[87,2]] },
    // 53
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[17,1]] },
    // 54
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[76,2]] },
    // 55
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[16,1]] },
    // 56
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[67,2],[75,2]] },
    // 57
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[15,2]] },
    // 58
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[14,2]] },
    // 59
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[64,2]] },
    // 60
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[65,2]] },
    // 61
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[0,2]] },
    // 62
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[56,2]] },
    // 63
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[7,2]] },
    // 64
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[1,2]] },
    // 65
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[57,2]] },
    // 66
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[8,2]] },
    // 67
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[2,2]] },
    // 68
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[58,2]] },
    // 69
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[59,2]] },
    // 70
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[9,2]] },
    // 71
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[66,2]] },
    // 72
    { hint: "The line must go on, and this is its only way out.",
      set: [[74,1]] },
    // 73
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[82,2]] },
    // 74
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[30,2]] },
    // 75
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[90,2]] },
    // 76
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[37,2]] },
    // 77
    { hint: "The line must go on, and this is its only way out.",
      set: [[98,1]] },
    // 78
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[44,2]] },
    // 79
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[46,1]] },
    // 80
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[47,1]] },
    // 81
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[109,2]] },
    // 82
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[48,2],[110,2]] },
    // 83
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[32,2]] },
    // 84
    { hint: "The line must go on, and this is its only way out.",
      set: [[33,1]] },
    // 85
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[34,2]] },
    // 86
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[95,2]] },
    // 87
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[103,2]] },
    // 88
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[111,2]] },
    // 89
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[55,2]] },
    // 90
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[54,2]] },
    // 91
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[53,2]] },
    // 92
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[24,2]] },
    // 93
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[83,2]] },
    // 94
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[84,2]] },
    // 95
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[31,2]] },
    // 96
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[91,2]] },
    // 97
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[92,2]] },
    // 98
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[38,2]] },
    // 99
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[99,2]] },
    // 100
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[100,2]] },
    // 101
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[45,2]] },
    // 102
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[107,2]] },
    // 103
    { hint: "The line must go on, and this is its only way out.",
      set: [[108,1]] },
    // 104
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
