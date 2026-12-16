// Masyu, board 04 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('masyu', 4, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoibWFzeXUiLCJkIjp7InIiOjgsImMiOjgsImsiOiIudy4uLncuLi4uLi4uLi53Yi4uLi53Li4uLi53dy4udy53Li4uLi4uLi5iLi53Li53d3cuLi4uLi4uLi4udy5iIiwibiI6IjAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[55,1],[111,1]] },
    // 2
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[0,1],[1,1]] },
    // 3
    { hint: "The line must go on, and this is its only way out.",
      set: [[56,1]] },
    // 4
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[57,2]] },
    // 5
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[4,1],[5,1]] },
    // 6
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[61,2]] },
    // 7
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[63,1],[71,1]] },
    // 8
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
    // 9
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[62,2]] },
    // 10
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[13,2]] },
    // 11
    { hint: "A black pearl goes straight for two cells on one side of each pair, and this side is blocked.",
      set: [[14,1],[15,1]] },
    // 12
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[65,2],[73,2]] },
    // 13
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[79,1],[87,1]] },
    // 14
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[20,2]] },
    // 15
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[27,2]] },
    // 16
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[96,1],[104,1]] },
    // 17
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[42,2]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[49,1]] },
    // 19
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[97,1],[105,1]] },
    // 20
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[43,2]] },
    // 21
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[50,2]] },
    // 22
    { hint: "A black pearl goes straight for two cells on one side of each pair, and this side is blocked.",
      set: [[37,1],[38,1]] },
    // 23
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[91,2],[99,2]] },
    // 24
    { hint: "The black pearl leaves the other way.",
      set: [[36,2]] },
    // 25
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[98,1],[106,1]] },
    // 26
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[90,2]] },
    // 27
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[44,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
    // 29
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[53,1],[54,1]] },
    // 30
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[109,2]] },
    // 31
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[110,2]] },
    // 32
    { hint: "A black pearl goes straight through the next cell.",
      set: [[103,1]] },
    // 33
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[48,2]] },
    // 34
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[35,2]] },
    // 35
    { hint: "The line must go on, and this is its only way out.",
      set: [[88,1]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[89,1]] },
    // 37
    { hint: "A white pearl goes straight through.",
      set: [[81,1]] },
    // 38
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[28,2],[29,2]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[80,1]] },
    // 40
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[21,2]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 42
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[64,2]] },
    // 43
    { hint: "The line must go on, and this is its only way out.",
      set: [[7,1]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[8,1]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[22,1]] },
    // 46
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[58,2]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 48
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[74,2]] },
    // 49
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[3,2]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[59,1]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[60,1]] },
    // 52
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[9,2]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[66,1]] },
    // 54
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[16,2]] },
    // 55
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[23,2]] },
    // 56
    { hint: "The line must go on, and this is its only way out.",
      set: [[82,1]] },
    // 57
    { hint: "The line must go on, and this is its only way out.",
      set: [[30,1]] },
    // 58
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[75,1],[83,1]] },
    // 59
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[24,2]] },
    // 60
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2]] },
    // 61
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[76,1],[84,1]] },
    // 62
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[25,2]] },
    // 63
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[67,2]] },
    // 64
    { hint: "The line must go on, and this is its only way out.",
      set: [[10,1]] },
    // 65
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[11,2],[68,2]] },
    // 66
    { hint: "The line must go on, and this is its only way out.",
      set: [[17,1]] },
    // 67
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[18,2]] },
    // 68
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[69,1],[77,1]] },
    // 69
    { hint: "The line must go on, and this is its only way out.",
      set: [[12,1]] },
    // 70
    { hint: "The line must go on, and this is its only way out.",
      set: [[70,1]] },
    // 71
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[19,2]] },
    // 72
    { hint: "The line must go on, and this is its only way out.",
      set: [[78,1]] },
    // 73
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[26,2]] },
    // 74
    { hint: "The line must go on, and this is its only way out.",
      set: [[85,1]] },
    // 75
    { hint: "The line must go on, and this is its only way out.",
      set: [[86,1]] },
    // 76
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[33,2]] },
    // 77
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[32,2]] },
    // 78
    { hint: "The line must go on, and this is its only way out.",
      set: [[92,1]] },
    // 79
    { hint: "The line must go on, and this is its only way out.",
      set: [[93,1]] },
    // 80
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[39,2],[100,2]] },
    // 81
    { hint: "A white pearl goes straight through.",
      set: [[101,1]] },
    // 82
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[40,2]] },
    // 83
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[34,1]] },
    // 84
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[94,2]] },
    // 85
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[95,2]] },
    // 86
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 87
    { hint: "The line must go on, and this is its only way out.",
      set: [[102,1]] },
    // 88
    { hint: "The line must go on, and this is its only way out.",
      set: [[47,1]] },
    // 89
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[46,2]] },
    // 90
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[45,1]] },
    // 91
    { hint: "The line must go on, and this is its only way out.",
      set: [[107,1]] },
    // 92
    { hint: "The line must go on, and this is its only way out.",
      set: [[108,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
