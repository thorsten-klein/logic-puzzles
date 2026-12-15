// Masyu, board 04 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('masyu', 4, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoibWFzeXUiLCJkIjp7InIiOjgsImMiOjgsImsiOiJiLi4uLi4uLi4udy53d3cuLi53Li4uLi4uLncudy53LncuLi4uLncuLi4uLi4uLi4uLi4uLncuLi4uYmIuLncuIiwibiI6IjAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[0,1],[56,1]] },
    // 2
    { hint: "A black pearl goes straight for two cells on one side of each pair, and this side is blocked.",
      set: [[64,1]] },
    // 3
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[7,2]] },
    // 4
    { hint: "A black pearl goes straight for two cells on one side of each pair, and this side is blocked.",
      set: [[1,1]] },
    // 5
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[57,2]] },
    // 6
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[80,1],[88,1]] },
    // 7
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[28,2]] },
    // 8
    { hint: "A black pearl goes straight for two cells on one side of each pair, and this side is blocked.",
      set: [[98,1],[106,1]] },
    // 9
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[43,2],[44,2]] },
    // 10
    { hint: "A black pearl goes straight for two cells on one side of each pair, and this side is blocked.",
      set: [[99,1],[107,1]] },
    // 11
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[45,2]] },
    // 12
    { hint: "A black pearl goes straight for two cells on one side of each pair, and this side is blocked.",
      set: [[49,1],[50,1]] },
    // 13
    { hint: "The line must go on, and this is its only way out.",
      set: [[104,1]] },
    // 14
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[105,2]] },
    // 15
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[51,2]] },
    // 16
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 17
    { hint: "A black pearl goes straight for two cells on one side of each pair, and this side is blocked.",
      set: [[53,1]] },
    // 18
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[108,2]] },
    // 19
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[54,1],[55,1]] },
    // 20
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[109,2]] },
    // 21
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[110,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[111,1]] },
    // 23
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[46,1],[47,1]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[100,1]] },
    // 25
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[101,2]] },
    // 26
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[2,1]] },
    // 27
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[58,2]] },
    // 28
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[8,1],[9,1]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[65,1]] },
    // 30
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[66,2]] },
    // 31
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[15,1],[16,1]] },
    // 32
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[14,2],[73,2]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 34
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[74,2]] },
    // 35
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[21,2]] },
    // 36
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[22,1],[23,1]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[81,1]] },
    // 38
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[82,2]] },
    // 39
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[67,2]] },
    // 40
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[3,2]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[59,1]] },
    // 42
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[10,2]] },
    // 43
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[60,1],[68,1]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[4,1]] },
    // 45
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[11,2]] },
    // 46
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[61,1],[69,1]] },
    // 47
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[5,2]] },
    // 48
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[12,2]] },
    // 49
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[62,1],[70,1]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[63,1]] },
    // 52
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[13,2]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[71,1]] },
    // 54
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[18,2]] },
    // 55
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[20,2]] },
    // 56
    { hint: "The line must go on, and this is its only way out.",
      set: [[79,1]] },
    // 57
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[19,1]] },
    // 58
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[77,2]] },
    // 59
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[78,2]] },
    // 60
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[26,1],[27,1]] },
    // 61
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[86,2]] },
    // 62
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[87,2]] },
    // 63
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[33,1],[34,1]] },
    // 64
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[94,2]] },
    // 65
    { hint: "The line must go on, and this is its only way out.",
      set: [[95,1]] },
    // 66
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[17,2]] },
    // 67
    { hint: "The line must go on, and this is its only way out.",
      set: [[75,1]] },
    // 68
    { hint: "The line must go on, and this is its only way out.",
      set: [[76,1]] },
    // 69
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[24,2],[83,2]] },
    // 70
    { hint: "A white pearl goes straight through.",
      set: [[84,1]] },
    // 71
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[25,2]] },
    // 72
    { hint: "The line must go on, and this is its only way out.",
      set: [[85,1]] },
    // 73
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[32,2],[93,2]] },
    // 74
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[29,1]] },
    // 75
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[89,2]] },
    // 76
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[30,1]] },
    // 77
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[90,2]] },
    // 78
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[31,1]] },
    // 79
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[91,2]] },
    // 80
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[92,2]] },
    // 81
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[35,1]] },
    // 82
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[96,2]] },
    // 83
    { hint: "The line must go on, and this is its only way out.",
      set: [[42,1]] },
    // 84
    { hint: "The line must go on, and this is its only way out.",
      set: [[97,1]] },
    // 85
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[36,2]] },
    // 86
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 87
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[38,2]] },
    // 88
    { hint: "The line must go on, and this is its only way out.",
      set: [[39,1]] },
    // 89
    { hint: "The line must go on, and this is its only way out.",
      set: [[40,1]] },
    // 90
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[102,2]] },
    // 91
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 92
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[103,2]] },
    // 93
    { hint: "The line must go on, and this is its only way out.",
      set: [[48,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
