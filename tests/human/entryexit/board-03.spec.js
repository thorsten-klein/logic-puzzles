// EntryExit, board 03 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('entryexit', 3, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiZW50cnlleGl0IiwiZCI6eyJuIjo4LCJnIjoiMGIwYzBjMGQwZDBkMGQwZDBiMGIwYTAxMDEwMDAwMGUwNjA2MGEwMTAxMDEwZjBlMDYwNzBhMGEwYTAyMGUwZTA1MDcwNzA3MDkwMjAyMDIwNTA1MDUwNzA5MDkwODAyMDQwNTA1MDgwODA4MDgwMzA0MDQwNDAzMDMwMzAzMDMifX0',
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
      set: [[3,1]] },
    // 8
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[4,1]] },
    // 9
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[60,2]] },
    // 10
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[5,1]] },
    // 11
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[61,2]] },
    // 12
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[62,2]] },
    // 13
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[7,1]] },
    // 14
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[64,2]] },
    // 15
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[14,1],[72,1]] },
    // 16
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[12,1]] },
    // 17
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[13,2]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[70,1]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[71,1]] },
    // 20
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[15,2]] },
    // 21
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[19,2]] },
    // 22
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[10,1]] },
    // 23
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[18,1]] },
    // 24
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[20,2]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[78,1]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[79,1]] },
    // 27
    { hint: "This region is already entered and left once. The loop crosses no more of its border.",
      set: [[26,2],[86,2],[87,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[27,1]] },
    // 29
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[34,1],[95,1]] },
    // 30
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 31
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[58,2]] },
    // 32
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[59,2]] },
    // 33
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[21,2]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[80,1]] },
    // 35
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[8,1]] },
    // 36
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[65,2]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[73,1]] },
    // 38
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[9,2]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[66,1]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[67,1]] },
    // 41
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[11,1]] },
    // 42
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[68,2]] },
    // 43
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[69,2]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[77,1]] },
    // 45
    { hint: "This region is already entered and left once. The loop crosses no more of its border.",
      set: [[16,2],[75,2],[76,2]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[74,1]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[17,1]] },
    // 48
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[22,2]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[81,1]] },
    // 50
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[28,2]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[88,1]] },
    // 52
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[23,1]] },
    // 53
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[82,2]] },
    // 54
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[24,1]] },
    // 55
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[83,2]] },
    // 56
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[25,2]] },
    // 57
    { hint: "The line must go on, and this is its only way out.",
      set: [[84,1]] },
    // 58
    { hint: "The line must go on, and this is its only way out.",
      set: [[85,1]] },
    // 59
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[32,2]] },
    // 60
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[29,1]] },
    // 61
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[89,2]] },
    // 62
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[30,1]] },
    // 63
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[90,2]] },
    // 64
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[31,2]] },
    // 65
    { hint: "The line must go on, and this is its only way out.",
      set: [[91,1]] },
    // 66
    { hint: "The line must go on, and this is its only way out.",
      set: [[92,1]] },
    // 67
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[33,1]] },
    // 68
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[93,2]] },
    // 69
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[94,2]] },
    // 70
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[35,1]] },
    // 71
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[96,2]] },
    // 72
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 73
    { hint: "This region is already entered and left once. The loop crosses no more of its border.",
      set: [[37,2],[44,2],[105,2],[106,2]] },
    // 74
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[36,1],[98,1]] },
    // 75
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[97,2]] },
    // 76
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 77
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 78
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
    // 79
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[38,2]] },
    // 80
    { hint: "The line must go on, and this is its only way out.",
      set: [[99,1]] },
    // 81
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[107,2]] },
    // 82
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 83
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 84
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[108,2]] },
    // 85
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 86
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[39,1]] },
    // 87
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[100,2]] },
    // 88
    { hint: "The line must go on, and this is its only way out.",
      set: [[46,1]] },
    // 89
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[109,2]] },
    // 90
    { hint: "The line must go on, and this is its only way out.",
      set: [[54,1]] },
    // 91
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[110,2]] },
    // 92
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[40,1]] },
    // 93
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[101,2]] },
    // 94
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 95
    { hint: "This region is already entered and left once. The loop crosses no more of its border.",
      set: [[41,2],[48,2]] },
    // 96
    { hint: "The line must go on, and this is its only way out.",
      set: [[102,1]] },
    // 97
    { hint: "The line must go on, and this is its only way out.",
      set: [[103,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
