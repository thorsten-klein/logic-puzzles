// Country Road, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('country-road', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiY291bnRyeS1yb2FkIiwiZCI6eyJyIjo3LCJjIjo3LCJnIjoiMDUwNTA1MDUwNTA1MDUwMjAyMDMwMzA0MDQwNTAyMDQwNDA0MDQwNTA1MDIwODA3MDcwNzA2MDYwMjA4MDgwODA5MDkwOTAxMDgwMDA5MDkwOTA5MDEwMTAwMDkwOTA5MDkiLCJuIjoiLTEsLTEsLTEsLTEsMiwtMSwtMSwtMSwtMSwzIn19',
  steps: [
    // 1
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[6,1]] },
    // 2
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[7,1]] },
    // 3
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[43,2],[50,2]] },
    // 4
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[0,2]] },
    // 5
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[42,2]] },
    // 6
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[1,2]] },
    // 7
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 8
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[51,2]] },
    // 9
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[8,1]] },
    // 10
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[44,2]] },
    // 11
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[2,2]] },
    // 12
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[9,1]] },
    // 13
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[45,2],[52,2]] },
    // 14
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[3,2]] },
    // 15
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[4,2]] },
    // 16
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[46,2]] },
    // 17
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[12,2]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[56,1]] },
    // 19
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[13,2]] },
    // 20
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[57,2]] },
    // 21
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[14,2]] },
    // 22
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[58,2]] },
    // 23
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[15,2]] },
    // 24
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[59,2]] },
    // 25
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[16,2]] },
    // 26
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[10,1]] },
    // 27
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[53,2]] },
    // 28
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[60,2]] },
    // 29
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[18,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[63,1]] },
    // 31
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[19,1],[64,1]] },
    // 32
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[17,1]] },
    // 33
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[20,1]] },
    // 34
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[65,2]] },
    // 35
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[21,1]] },
    // 36
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[66,2]] },
    // 37
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[24,2]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[70,1]] },
    // 39
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[30,2]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[77,1]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 42
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[31,2]] },
    // 43
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[25,1]] },
    // 44
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[71,2]] },
    // 45
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[78,2]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 47
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[26,1]] },
    // 48
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[72,2]] },
    // 49
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[32,1],[79,1]] },
    // 50
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[38,2]] },
    // 51
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[22,1]] },
    // 52
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[67,2]] },
    // 53
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 54
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[47,2]] },
    // 55
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[48,2]] },
    // 56
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[11,2]] },
    // 57
    { hint: "The line must go on, and this is its only way out.",
      set: [[54,1]] },
    // 58
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[55,2]] },
    // 59
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[61,2]] },
    // 60
    { hint: "The line must go on, and this is its only way out.",
      set: [[62,1]] },
    // 61
    { hint: "The loop already enters and leaves this region. It crosses no more of its border.",
      set: [[68,2],[69,2]] },
    // 62
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 63
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[29,2]] },
    // 64
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[76,2]] },
    // 65
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[28,2]] },
    // 66
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[75,2]] },
    // 67
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[34,2]] },
    // 68
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[35,2]] },
    // 69
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[82,2]] },
    // 70
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[83,2]] },
    // 71
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[41,2]] },
    // 72
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[40,2]] },
    // 73
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[27,1]] },
    // 74
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[73,2]] },
    // 75
    { hint: "The line must go on, and this is its only way out.",
      set: [[74,1]] },
    // 76
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[33,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
