// Masyu, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('masyu', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoibWFzeXUiLCJkIjp7InIiOjksImMiOjksImsiOiIuLmIudy5iLi53Li4udy4uLi4uLi4uLncuLi4uLnd3Li4uYncuLi4uLi4uLi4uLi4uLi5iLi4uLi4uLmIuLi4uYi53Li4ud3cuLi4uLi4uLi4iLCJuIjoiMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "A black pearl goes straight for two cells on one side of each pair, and this side is blocked.",
      set: [[74,1],[83,1]] },
    // 2
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[9,2],[10,2]] },
    // 3
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[3,1],[4,1]] },
    // 4
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[76,2]] },
    // 5
    { hint: "A black pearl goes straight for two cells on one side of each pair, and this side is blocked.",
      set: [[78,1],[87,1]] },
    // 6
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[13,2],[14,2]] },
    // 7
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[72,1],[81,1]] },
    // 8
    { hint: "The line must go on, and this is its only way out.",
      set: [[0,1]] },
    // 9
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[8,2]] },
    // 10
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[11,1],[12,1]] },
    // 11
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[85,2]] },
    // 12
    { hint: "A black pearl goes straight for two cells on one side of each pair, and this side is blocked.",
      set: [[29,1],[30,1]] },
    // 13
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[96,2],[105,2]] },
    // 14
    { hint: "A black pearl turns, so it can not go straight on.",
      set: [[31,2]] },
    // 15
    { hint: "The loop must pass through this cell, and only these sides are open.",
      set: [[98,1],[107,1]] },
    // 16
    { hint: "A black pearl goes straight for two cells on one side of each pair, and this side is blocked.",
      set: [[123,1],[132,1]] },
    // 17
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[53,2],[54,2]] },
    // 18
    { hint: "The black pearl leaves the other way.",
      set: [[114,2]] },
    // 19
    { hint: "A black pearl goes straight for two cells on one side of each pair, and this side is blocked.",
      set: [[51,1],[52,1]] },
    // 20
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[121,2],[130,2]] },
    // 21
    { hint: "A black pearl goes straight for two cells on one side of each pair, and this side is blocked.",
      set: [[118,1],[127,1]] },
    // 22
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[48,2],[49,2]] },
    // 23
    { hint: "A black pearl turns, so it can not go straight on.",
      set: [[136,2]] },
    // 24
    { hint: "A black pearl goes straight for two cells on one side of each pair, and this side is blocked.",
      set: [[57,1],[58,1]] },
    // 25
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[56,2]] },
    // 26
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[128,2],[137,2]] },
    // 27
    { hint: "A white pearl goes straight through.",
      set: [[59,1]] },
    // 28
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[129,2],[138,2]] },
    // 29
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[134,1],[143,1]] },
    // 30
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[63,2]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[71,1]] },
    // 32
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[133,1],[142,1]] },
    // 33
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[62,2]] },
    // 34
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[70,2]] },
    // 35
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[55,2]] },
    // 36
    { hint: "The line must go on, and this is its only way out.",
      set: [[124,1]] },
    // 37
    { hint: "The line must go on, and this is its only way out.",
      set: [[125,1]] },
    // 38
    { hint: "A black pearl goes straight for two cells on one side of each pair, and this side is blocked.",
      set: [[44,1],[45,1]] },
    // 39
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[113,2],[122,2]] },
    // 40
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[46,2]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[131,1]] },
    // 42
    { hint: "A black pearl goes straight for two cells on one side of each pair, and this side is blocked.",
      set: [[140,1]] },
    // 43
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[60,2],[61,2]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[139,1]] },
    // 45
    { hint: "The line must go on, and this is its only way out.",
      set: [[141,1]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[69,1]] },
    // 47
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[68,2]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[67,1]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[66,1]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[65,1]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[64,1]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[135,1]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[126,1]] },
    // 54
    { hint: "The line must go on, and this is its only way out.",
      set: [[117,1]] },
    // 55
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[40,2]] },
    // 56
    { hint: "The line must go on, and this is its only way out.",
      set: [[108,1]] },
    // 57
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[47,2]] },
    // 58
    { hint: "The line must go on, and this is its only way out.",
      set: [[115,1]] },
    // 59
    { hint: "The line must go on, and this is its only way out.",
      set: [[116,1]] },
    // 60
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[39,2]] },
    // 61
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[1,2]] },
    // 62
    { hint: "The line must go on, and this is its only way out.",
      set: [[73,1]] },
    // 63
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 64
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[75,2]] },
    // 65
    { hint: "The line must go on, and this is its only way out.",
      set: [[82,1]] },
    // 66
    { hint: "The line must go on, and this is its only way out.",
      set: [[84,1]] },
    // 67
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[16,2]] },
    // 68
    { hint: "The line must go on, and this is its only way out.",
      set: [[90,1]] },
    // 69
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[5,2]] },
    // 70
    { hint: "The line must go on, and this is its only way out.",
      set: [[77,1]] },
    // 71
    { hint: "The line must go on, and this is its only way out.",
      set: [[6,1]] },
    // 72
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[86,2]] },
    // 73
    { hint: "A black pearl goes straight for two cells on one side of each pair, and this side is blocked.",
      set: [[7,1]] },
    // 74
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[79,2]] },
    // 75
    { hint: "The line must go on, and this is its only way out.",
      set: [[80,1]] },
    // 76
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[20,1],[21,1]] },
    // 77
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[95,2]] },
    // 78
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[22,2]] },
    // 79
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[18,2]] },
    // 80
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[15,1]] },
    // 81
    { hint: "The line must go on, and this is its only way out.",
      set: [[88,1]] },
    // 82
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[89,2]] },
    // 83
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 84
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[97,2]] },
    // 85
    { hint: "The line must go on, and this is its only way out.",
      set: [[106,1]] },
    // 86
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[38,2]] },
    // 87
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[37,2]] },
    // 88
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[17,1]] },
    // 89
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[91,2]] },
    // 90
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[92,2]] },
    // 91
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[25,1],[26,1]] },
    // 92
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[101,2]] },
    // 93
    { hint: "A white pearl goes straight through.",
      set: [[27,1]] },
    // 94
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[93,2],[102,2]] },
    // 95
    { hint: "The line must go on, and this is its only way out.",
      set: [[19,1]] },
    // 96
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[94,2]] },
    // 97
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[24,2]] },
    // 98
    { hint: "The line must go on, and this is its only way out.",
      set: [[99,1]] },
    // 99
    { hint: "The line must go on, and this is its only way out.",
      set: [[100,1]] },
    // 100
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[32,2]] },
    // 101
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[28,2]] },
    // 102
    { hint: "The line must go on, and this is its only way out.",
      set: [[103,1]] },
    // 103
    { hint: "The line must go on, and this is its only way out.",
      set: [[104,1]] },
    // 104
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 105
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[35,2],[112,2]] },
    // 106
    { hint: "The line must go on, and this is its only way out.",
      set: [[43,1]] },
    // 107
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[109,2]] },
    // 108
    { hint: "The line must go on, and this is its only way out.",
      set: [[33,1]] },
    // 109
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 110
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[110,2]] },
    // 111
    { hint: "The line must go on, and this is its only way out.",
      set: [[34,1]] },
    // 112
    { hint: "The line must go on, and this is its only way out.",
      set: [[111,1]] },
    // 113
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[42,2],[120,2]] },
    // 114
    { hint: "The line must go on, and this is its only way out.",
      set: [[119,1]] },
    // 115
    { hint: "The line must go on, and this is its only way out.",
      set: [[50,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
