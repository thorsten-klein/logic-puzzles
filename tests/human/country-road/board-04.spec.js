// Country Road, board 04 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('country-road', 4, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiY291bnRyeS1yb2FkIiwiZCI6eyJyIjo4LCJjIjo4LCJnIjoiMDgwODA4MDgwODA4MDgwODA2MDYwNzA3MDgwODA4MDgwNjA2MDcwODA4MDgwODA4MDYwNzA3MDAwMDAxMDEwODA1MDAwMDAwMDAwMTAxMDgwNTAwMDAwMDAwMDAwMTA4MDUwNTAwMDAwMjAyMDIwODA0MDQwNDAzMDMwMjAyMDgiLCJuIjoiMywtMSwtMSwtMSwtMSwtMSwtMSwtMSwxIn19',
  steps: [
    // 1
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[0,2]] },
    // 2
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[56,2]] },
    // 3
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[7,1],[64,1]] },
    // 4
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[1,2]] },
    // 5
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[57,2]] },
    // 6
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[2,2]] },
    // 7
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[58,2]] },
    // 8
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[3,2]] },
    // 9
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[59,2]] },
    // 10
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[4,2]] },
    // 11
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[60,2]] },
    // 12
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 13
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[61,2]] },
    // 14
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 15
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[62,2]] },
    // 16
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[63,2]] },
    // 17
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[9,1]] },
    // 18
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[11,2]] },
    // 19
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[67,1]] },
    // 21
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[68,2]] },
    // 22
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[8,2]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[65,1]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[66,1]] },
    // 25
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[14,2]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 27
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[16,2]] },
    // 28
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[12,2]] },
    // 29
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[69,2]] },
    // 30
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[13,2]] },
    // 31
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[70,2]] },
    // 32
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[71,2]] },
    // 33
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[17,2]] },
    // 34
    { hint: "The line must go on, and this is its only way out.",
      set: [[75,1]] },
    // 35
    { hint: "The loop already enters and leaves this region. It crosses no more of its border.",
      set: [[27,2],[34,2],[41,2],[48,2],[55,2],[76,2],[77,2],[78,2]] },
    // 36
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[18,2]] },
    // 37
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[19,2]] },
    // 38
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[20,2]] },
    // 39
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[79,2]] },
    // 40
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[87,2]] },
    // 41
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[95,2]] },
    // 42
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[103,2]] },
    // 43
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[111,2]] },
    // 44
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[26,1],[86,1]] },
    // 45
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[54,1],[110,1]] },
    // 46
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[21,2]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[80,1]] },
    // 48
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[23,2]] },
    // 49
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[24,1]] },
    // 50
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[83,2]] },
    // 51
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[25,2]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[84,1]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[85,1]] },
    // 54
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[33,2]] },
    // 55
    { hint: "The line must go on, and this is its only way out.",
      set: [[94,1]] },
    // 56
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[28,2]] },
    // 57
    { hint: "The line must go on, and this is its only way out.",
      set: [[88,1]] },
    // 58
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[15,2]] },
    // 59
    { hint: "The line must go on, and this is its only way out.",
      set: [[73,1]] },
    // 60
    { hint: "The line must go on, and this is its only way out.",
      set: [[74,1]] },
    // 61
    { hint: "The loop already enters and leaves this region. It crosses no more of its border.",
      set: [[81,2],[82,2]] },
    // 62
    { hint: "The line must go on, and this is its only way out.",
      set: [[22,1]] },
    // 63
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[29,2]] },
    // 64
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[89,2]] },
    // 65
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[30,2]] },
    // 66
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[90,2]] },
    // 67
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[31,2]] },
    // 68
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[91,2]] },
    // 69
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[32,1]] },
    // 70
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[92,2]] },
    // 71
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[93,2]] },
    // 72
    { hint: "The loop already enters and leaves this region. It crosses no more of its border.",
      set: [[35,2],[40,2],[43,2],[45,2],[97,2],[100,2],[101,2],[106,2],[107,2]] },
    // 73
    { hint: "The line must go on, and this is its only way out.",
      set: [[96,1]] },
    // 74
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[36,2]] },
    // 75
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[39,2]] },
    // 76
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[38,2]] },
    // 77
    { hint: "The line must go on, and this is its only way out.",
      set: [[102,1]] },
    // 78
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[47,2]] },
    // 79
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[42,1],[105,1]] },
    // 80
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[104,2]] },
    // 81
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[49,2]] },
    // 82
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
    // 83
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
    // 84
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 85
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[46,1],[108,1]] },
    // 86
    { hint: "The line must go on, and this is its only way out.",
      set: [[109,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
