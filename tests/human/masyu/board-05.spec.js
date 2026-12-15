// Masyu, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('masyu', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoibWFzeXUiLCJkIjp7InIiOjksImMiOjksImsiOiIudy4uLi4udy4uLi53Li53Li4uLi4uLi53dy53LncuYi4uLi4uLncuLi4udy4uLi4udy4udy4udy4uLncuLmJ3dy4uLi53Li4uLi4udy4uLi4iLCJuIjoiMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwIn19',
  steps: [
    // 1
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[0,1],[1,1]] },
    // 2
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 3
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[73,2]] },
    // 4
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[6,1],[7,1]] },
    // 5
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[79,2]] },
    // 6
    { hint: "The line must go on, and this is its only way out.",
      set: [[80,1]] },
    // 7
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[90,1],[99,1]] },
    // 8
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[24,2]] },
    // 9
    { hint: "A black pearl goes straight for two cells on one side of each pair, and this side is blocked.",
      set: [[54,1],[55,1]] },
    // 10
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[124,2],[133,2]] },
    // 11
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[46,1],[47,1]] },
    // 12
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[115,2]] },
    // 13
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[38,1],[39,1]] },
    // 14
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[106,2]] },
    // 15
    { hint: "A black pearl goes straight for two cells on one side of each pair, and this side is blocked.",
      set: [[134,1],[143,1]] },
    // 16
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[125,2]] },
    // 17
    { hint: "The line must go on, and this is its only way out.",
      set: [[116,1]] },
    // 18
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[107,2]] },
    // 19
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[63,2]] },
    // 20
    { hint: "The line must go on, and this is its only way out.",
      set: [[71,1]] },
    // 21
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[126,1],[135,1]] },
    // 22
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[56,2]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[64,1]] },
    // 24
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[127,1],[136,1]] },
    // 25
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[57,2]] },
    // 26
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[65,2]] },
    // 27
    { hint: "A white pearl goes straight through.",
      set: [[118,1]] },
    // 28
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[48,2],[49,2]] },
    // 29
    { hint: "The line must go on, and this is its only way out.",
      set: [[117,1]] },
    // 30
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[67,1],[68,1]] },
    // 31
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[139,2]] },
    // 32
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[40,2]] },
    // 33
    { hint: "The line must go on, and this is its only way out.",
      set: [[108,1]] },
    // 34
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[32,2]] },
    // 35
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[114,2]] },
    // 36
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[5,1]] },
    // 37
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[78,2]] },
    // 38
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[13,1],[14,1]] },
    // 39
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[87,2]] },
    // 40
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[21,1],[22,1]] },
    // 41
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[96,2]] },
    // 42
    { hint: "A white pearl goes straight through.",
      set: [[23,1]] },
    // 43
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[88,2],[97,2]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[15,1]] },
    // 45
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[89,2]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[98,1]] },
    // 47
    { hint: "The line must go on, and this is its only way out.",
      set: [[31,1]] },
    // 48
    { hint: "The line must go on, and this is its only way out.",
      set: [[30,1]] },
    // 49
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[77,2]] },
    // 50
    { hint: "The line must go on, and this is its only way out.",
      set: [[4,1]] },
    // 51
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[8,1]] },
    // 52
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[81,2]] },
    // 53
    { hint: "The line must go on, and this is its only way out.",
      set: [[16,1]] },
    // 54
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[12,2]] },
    // 55
    { hint: "The line must go on, and this is its only way out.",
      set: [[86,1]] },
    // 56
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[20,2],[95,2]] },
    // 57
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[41,1]] },
    // 58
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[109,2]] },
    // 59
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[45,1]] },
    // 60
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[123,2]] },
    // 61
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[25,1]] },
    // 62
    { hint: "A white pearl goes straight through.",
      set: [[26,1]] },
    // 63
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[92,2],[101,2]] },
    // 64
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[33,1],[34,1]] },
    // 65
    { hint: "The line must go on, and this is its only way out.",
      set: [[100,1]] },
    // 66
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[91,2]] },
    // 67
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[110,2]] },
    // 68
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[102,2]] },
    // 69
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[52,1]] },
    // 70
    { hint: "A white pearl goes straight through.",
      set: [[53,1]] },
    // 71
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[122,2],[131,2]] },
    // 72
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[132,2]] },
    // 73
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[61,1],[62,1]] },
    // 74
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[141,2]] },
    // 75
    { hint: "The line must go on, and this is its only way out.",
      set: [[142,1]] },
    // 76
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[70,2]] },
    // 77
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[69,2]] },
    // 78
    { hint: "The line must go on, and this is its only way out.",
      set: [[140,1]] },
    // 79
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[60,2]] },
    // 80
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[19,2]] },
    // 81
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[51,2]] },
    // 82
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[85,1]] },
    // 83
    { hint: "The line must go on, and this is its only way out.",
      set: [[94,1]] },
    // 84
    { hint: "A black pearl turns, so it can not go straight on.",
      set: [[103,2]] },
    // 85
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[104,2]] },
    // 86
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[2,1]] },
    // 87
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[74,2]] },
    // 88
    { hint: "No simple step is left. Here is one line of the loop.",
      set: [[3,1]] },
    // 89
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[75,2]] },
    // 90
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[76,2]] },
    // 91
    { hint: "The line must go on, and this is its only way out.",
      set: [[11,1]] },
    // 92
    { hint: "A white pearl goes straight through, and this way is blocked.",
      set: [[10,1]] },
    // 93
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[84,2]] },
    // 94
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[9,2]] },
    // 95
    { hint: "The line must go on, and this is its only way out.",
      set: [[82,1]] },
    // 96
    { hint: "The line must go on, and this is its only way out.",
      set: [[83,1]] },
    // 97
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[17,2]] },
    // 98
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
    // 99
    { hint: "The line must go on, and this is its only way out.",
      set: [[93,1]] },
    // 100
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[27,2]] },
    // 101
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
    // 102
    { hint: "The line must go on, and this is its only way out.",
      set: [[29,1]] },
    // 103
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[105,2]] },
    // 104
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 105
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[113,2]] },
    // 106
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
    // 107
    { hint: "The line must go on, and this is its only way out.",
      set: [[44,1]] },
    // 108
    { hint: "A white pearl goes straight through.",
      set: [[43,1]] },
    // 109
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[112,2],[121,2]] },
    // 110
    { hint: "The line must go on, and this is its only way out.",
      set: [[35,1]] },
    // 111
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[111,2]] },
    // 112
    { hint: "The line must go on, and this is its only way out.",
      set: [[130,1]] },
    // 113
    { hint: "The line must go on, and this is its only way out.",
      set: [[59,1]] },
    // 114
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[42,2]] },
    // 115
    { hint: "The line must go on, and this is its only way out.",
      set: [[119,1]] },
    // 116
    { hint: "The line must go on, and this is its only way out.",
      set: [[120,1]] },
    // 117
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[50,2]] },
    // 118
    { hint: "The line must go on, and this is its only way out.",
      set: [[128,1]] },
    // 119
    { hint: "The line must go on, and this is its only way out.",
      set: [[129,1]] },
    // 120
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[58,2],[138,2]] },
    // 121
    { hint: "The line must go on, and this is its only way out.",
      set: [[137,1]] },
    // 122
    { hint: "The line must go on, and this is its only way out.",
      set: [[66,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
