// EntryExit, board 04 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('entryexit', 4, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiZW50cnlleGl0IiwiZCI6eyJuIjo4LCJnIjoiMDMwNDA0MDQwNDA0MDQwNTAzMGQwZDBjMGMwYzBjMDUwMzBlMGUwZTBiMGIwYzA1MDMwMzAzMGUwYjA2MDUwNTAyMDIwMjAwMGIwNjA4MDgwMTAxMDAwMDBiMDYwNzA4MDEwMTBhMGEwYTA3MDcwODAxMDEwYTBhMGEwOTA5MDkifX0',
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
    { hint: "This region is already entered and left once. The loop crosses no more of its border.",
      set: [[57,2],[58,2],[59,2],[60,2],[61,2],[62,2]] },
    // 6
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 7
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 8
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 9
    { hint: "The line must go on, and this is its only way out.",
      set: [[4,1]] },
    // 10
    { hint: "The line must go on, and this is its only way out.",
      set: [[5,1]] },
    // 11
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[64,1]] },
    // 13
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[8,1],[65,1]] },
    // 14
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[9,1]] },
    // 15
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[66,2]] },
    // 16
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[10,1]] },
    // 17
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[67,2]] },
    // 18
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[11,1]] },
    // 19
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[68,2]] },
    // 20
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[12,1]] },
    // 21
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[69,2]] },
    // 22
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[13,2]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[70,1]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[71,1]] },
    // 25
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[14,2]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 27
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[15,1]] },
    // 28
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[73,2]] },
    // 29
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[16,1]] },
    // 30
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[74,2]] },
    // 31
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[17,2]] },
    // 32
    { hint: "The line must go on, and this is its only way out.",
      set: [[75,1]] },
    // 33
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[18,1],[76,1]] },
    // 34
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[20,2]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[79,1]] },
    // 36
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[21,1]] },
    // 37
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[80,2]] },
    // 38
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[28,1],[88,1]] },
    // 39
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[22,1]] },
    // 40
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[81,2]] },
    // 41
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[24,2]] },
    // 42
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[25,2]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[84,1]] },
    // 44
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[27,1]] },
    // 45
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[87,2]] },
    // 46
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[34,1],[95,1]] },
    // 47
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[29,1]] },
    // 48
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[89,2]] },
    // 49
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[33,2]] },
    // 50
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[41,2]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[103,1]] },
    // 52
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[48,2]] },
    // 53
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[43,2]] },
    // 54
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[47,1]] },
    // 55
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[46,2]] },
    // 56
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[53,1]] },
    // 57
    { hint: "This region is already entered and left once. The loop crosses no more of its border.",
      set: [[109,2],[110,2]] },
    // 58
    { hint: "The line must go on, and this is its only way out.",
      set: [[101,1]] },
    // 59
    { hint: "The line must go on, and this is its only way out.",
      set: [[102,1]] },
    // 60
    { hint: "The line must go on, and this is its only way out.",
      set: [[54,1]] },
    // 61
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[40,2]] },
    // 62
    { hint: "The line must go on, and this is its only way out.",
      set: [[94,1]] },
    // 63
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[86,2]] },
    // 64
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[31,2]] },
    // 65
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[32,2]] },
    // 66
    { hint: "The line must go on, and this is its only way out.",
      set: [[92,1]] },
    // 67
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[85,1],[93,1]] },
    // 68
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[39,2]] },
    // 69
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[35,2]] },
    // 70
    { hint: "The line must go on, and this is its only way out.",
      set: [[96,1]] },
    // 71
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[36,1],[97,1]] },
    // 72
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[42,2]] },
    // 73
    { hint: "The line must go on, and this is its only way out.",
      set: [[105,1]] },
    // 74
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[50,2]] },
    // 75
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[51,1],[106,1]] },
    // 76
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[90,2]] },
    // 77
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[19,1]] },
    // 78
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[77,2]] },
    // 79
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[78,2]] },
    // 80
    { hint: "The line must go on, and this is its only way out.",
      set: [[26,1]] },
    // 81
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[23,2]] },
    // 82
    { hint: "The line must go on, and this is its only way out.",
      set: [[82,1]] },
    // 83
    { hint: "The line must go on, and this is its only way out.",
      set: [[83,1]] },
    // 84
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[30,2]] },
    // 85
    { hint: "The line must go on, and this is its only way out.",
      set: [[91,1]] },
    // 86
    { hint: "This region is already entered and left once. The loop crosses no more of its border.",
      set: [[38,2],[98,2],[99,2]] },
    // 87
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 88
    { hint: "The line must go on, and this is its only way out.",
      set: [[100,1]] },
    // 89
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 90
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[107,2]] },
    // 91
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 92
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[108,2]] },
    // 93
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
