// Country Road, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('country-road', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoiY291bnRyeS1yb2FkIiwiZCI6eyJyIjo5LCJjIjo5LCJnIjoiMDAwMTAxMDEwMjAyMDIwMjAyMDAwYjBiMGIwYjAyMDIwMzAyMDAwYjBiMDYwNjAzMDMwMzAyMDAwYjBiMDcwNTA1MDMwNDAyMGIwYjBiMDcwNzA1MDQwNDAyMGEwYTBiMGIwNzA4MDIwMjAyMDIwOTA5MDkwOTA4MDIwMjAyMDIwMjAyMDIwODA4MDIwMjAyMDIwMjAyMDIwMjAyMDIwMjAyIiwibiI6Ii0xLC0xLDQsMiwtMSwtMSwtMSwtMSwtMSwtMSwtMSwxIn19',
  steps: [
    // 1
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[9,2]] },
    // 2
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 3
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[11,2]] },
    // 4
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[17,2]] },
    // 5
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[25,2]] },
    // 6
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[32,2]] },
    // 7
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[33,2]] },
    // 8
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[42,2]] },
    // 9
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[74,2]] },
    // 10
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[83,2]] },
    // 11
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[1,1],[2,1]] },
    // 12
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[3,1]] },
    // 13
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[75,2]] },
    // 14
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[84,2]] },
    // 15
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[4,1]] },
    // 16
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[76,2]] },
    // 17
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 18
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[80,2]] },
    // 19
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 20
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[79,2]] },
    // 21
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[12,2]] },
    // 22
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[85,2]] },
    // 23
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[77,1]] },
    // 25
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[78,2]] },
    // 26
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[13,1]] },
    // 27
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[86,2]] },
    // 28
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[14,1]] },
    // 29
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[87,2]] },
    // 30
    { hint: "The loop already enters and leaves this region. It crosses no more of its border.",
      set: [[15,2],[23,2],[31,2],[39,2],[45,2],[48,2],[53,2],[59,2],[61,2],[114,2],[115,2],[117,2],[127,2],[128,2],[129,2],[139,2],[140,2]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[88,1]] },
    // 32
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[89,2]] },
    // 33
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[98,2]] },
    // 34
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[107,2]] },
    // 35
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[116,2]] },
    // 36
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[126,2]] },
    // 37
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[38,1],[106,1]] },
    // 38
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[49,1],[118,1]] },
    // 39
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[40,1],[108,1]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[99,1]] },
    // 41
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[41,2],[109,2]] },
    // 42
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[100,2]] },
    // 43
    { hint: "The loop already enters and leaves this region. It crosses no more of its border.",
      set: [[8,2],[16,2],[18,2],[24,2],[26,2],[34,2],[43,2],[73,2],[111,2],[119,2],[120,2]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[0,1]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[81,1]] },
    // 47
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[82,2]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[90,1]] },
    // 49
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[91,2]] },
    // 50
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[92,2]] },
    // 51
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[101,2]] },
    // 52
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[110,2]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 54
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
    // 55
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[19,1],[93,1]] },
    // 56
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[35,1],[102,1]] },
    // 57
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[27,2]] },
    // 58
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[20,2]] },
    // 59
    { hint: "The line must go on, and this is its only way out.",
      set: [[94,1]] },
    // 60
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[103,2]] },
    // 61
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
    // 62
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[21,2]] },
    // 63
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[95,2]] },
    // 64
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[22,2]] },
    // 65
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[96,2]] },
    // 66
    { hint: "The line must go on, and this is its only way out.",
      set: [[97,1]] },
    // 67
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[30,2]] },
    // 68
    { hint: "The loop already enters and leaves this region. It crosses no more of its border.",
      set: [[29,2],[105,2]] },
    // 69
    { hint: "The line must go on, and this is its only way out.",
      set: [[104,1]] },
    // 70
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 71
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[36,2],[113,2]] },
    // 72
    { hint: "The line must go on, and this is its only way out.",
      set: [[112,1]] },
    // 73
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[44,1]] },
    // 74
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[121,2]] },
    // 75
    { hint: "The line must go on, and this is its only way out.",
      set: [[122,1]] },
    // 76
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[46,2]] },
    // 77
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[123,2]] },
    // 78
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[47,2]] },
    // 79
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[124,2]] },
    // 80
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[125,2]] },
    // 81
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[52,2]] },
    // 82
    { hint: "The line must go on, and this is its only way out.",
      set: [[130,1]] },
    // 83
    { hint: "The line must go on, and this is its only way out.",
      set: [[131,1]] },
    // 84
    { hint: "The line must go on, and this is its only way out.",
      set: [[60,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
