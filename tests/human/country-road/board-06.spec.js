// Country Road, board 06 (size 7, Special rule: the loop may skip regions), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('country-road', 6, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiY291bnRyeS1yb2FkIiwiZCI6eyJyIjo3LCJjIjo3LCJnIjoiMDgwODA4MDgwODA1MDUwODA4MDgwNDA0MDUwNTA4MDgwMzAzMDQwNTA2MDgwODAyMDIwOTA5MDYwODA4MDgwMjA5MDkwNjAxMDEwMTAyMDkwNjA2MDEwMDAwMDAwNzA3MGEiLCJuIjoiLTEsLTEsLTEsLTEsLTEsLTEsLTEsLTEsMCwwLC0xIiwicyI6MX19',
  steps: [
    // 1
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[0,2]] },
    // 2
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[42,2]] },
    // 3
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[1,2]] },
    // 4
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[43,2]] },
    // 5
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[2,2]] },
    // 6
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[44,2]] },
    // 7
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[3,2]] },
    // 8
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[45,2]] },
    // 9
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[4,2]] },
    // 10
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[46,2]] },
    // 11
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[5,1],[47,1]] },
    // 12
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
    // 13
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 14
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[49,2]] },
    // 15
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 16
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[50,2]] },
    // 17
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[8,2]] },
    // 18
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[51,2]] },
    // 19
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[9,1],[52,1]] },
    // 20
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[11,2]] },
    // 21
    { hint: "The line must go on, and this is its only way out.",
      set: [[55,1]] },
    // 22
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[54,1]] },
    // 25
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[15,2]] },
    // 26
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[17,2]] },
    // 27
    { hint: "The line must go on, and this is its only way out.",
      set: [[62,1]] },
    // 28
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[12,2]] },
    // 29
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[56,2]] },
    // 30
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[13,2]] },
    // 31
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[57,2]] },
    // 32
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[14,1],[58,1]] },
    // 33
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[59,2]] },
    // 34
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[16,1]] },
    // 35
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[60,2]] },
    // 36
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[61,2]] },
    // 37
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[18,2]] },
    // 38
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[63,2]] },
    // 39
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[19,2]] },
    // 40
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[64,2]] },
    // 41
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[20,1]] },
    // 42
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[65,2]] },
    // 43
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[21,2]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[66,1]] },
    // 45
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[22,2]] },
    // 46
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[67,2]] },
    // 47
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[23,2]] },
    // 48
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[68,2]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[69,1]] },
    // 50
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[24,2]] },
    // 51
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[70,2]] },
    // 52
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[30,1],[77,1]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 54
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[78,2]] },
    // 55
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 56
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[25,2]] },
    // 57
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[71,2]] },
    // 58
    { hint: "The line must go on, and this is its only way out.",
      set: [[31,1]] },
    // 59
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[79,2]] },
    // 60
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
    // 61
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[26,2]] },
    // 62
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[72,2]] },
    // 63
    { hint: "The line must go on, and this is its only way out.",
      set: [[32,1]] },
    // 64
    { hint: "The loop already enters and leaves this region. It crosses no more of its border.",
      set: [[27,2],[33,2],[80,2]] },
    // 65
    { hint: "The line must go on, and this is its only way out.",
      set: [[73,1]] },
    // 66
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
    // 67
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[28,2]] },
    // 68
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[74,2]] },
    // 69
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[29,2]] },
    // 70
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[75,2]] },
    // 71
    { hint: "The line must go on, and this is its only way out.",
      set: [[76,1]] },
    // 72
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[34,2]] },
    // 73
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[81,2]] },
    // 74
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 75
    { hint: "Skipped cells may not touch across a region border, so the loop visits this cell.",
      set: [[35,1],[82,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
