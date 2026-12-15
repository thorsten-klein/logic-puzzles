// Linesweeper, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('linesweeper', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoibGluZXN3ZWVwZXIiLCJkIjp7InIiOjEwLCJjIjoxMCwiZyI6Ii4uLi4uMi4uLi4uLi4uLi4uLjIuLi4xLi4uLi4zLjEuLi4uLi4uLi4uLi4uMzMuLi4uLi40Li4uLi4uMy4uLi4uLi4uLi4uMy4uLjM2Li4uLi4uLi4uLi4uMS4uLi4uLi4uMS4ifX0',
  steps: [
    // 1
    { hint: "The loop never passes through a numbered cell.",
      set: [[4,2],[5,2],[95,2]] },
    // 2
    { hint: "The loop never passes through a numbered cell.",
      set: [[16,2],[17,2],[98,2],[108,2]] },
    // 3
    { hint: "The loop never passes through a numbered cell.",
      set: [[19,2],[20,2],[102,2],[112,2]] },
    // 4
    { hint: "The loop never passes through a numbered cell.",
      set: [[25,2],[26,2],[118,2]] },
    // 5
    { hint: "The loop never passes through a numbered cell.",
      set: [[27,2],[110,2],[120,2]] },
    // 6
    { hint: "The loop never passes through a numbered cell.",
      set: [[39,2],[40,2],[124,2],[134,2]] },
    // 7
    { hint: "The loop never passes through a numbered cell.",
      set: [[41,2],[125,2],[135,2]] },
    // 8
    { hint: "The loop never passes through a numbered cell.",
      set: [[46,2],[47,2],[132,2],[142,2]] },
    // 9
    { hint: "The loop never passes through a numbered cell.",
      set: [[53,2],[139,2],[149,2]] },
    // 10
    { hint: "The loop never passes through a numbered cell.",
      set: [[63,2],[64,2],[151,2],[161,2]] },
    // 11
    { hint: "The loop never passes through a numbered cell.",
      set: [[67,2],[68,2],[155,2],[165,2]] },
    // 12
    { hint: "The loop never passes through a numbered cell.",
      set: [[69,2],[156,2],[166,2]] },
    // 13
    { hint: "The loop never passes through a numbered cell.",
      set: [[80,2],[169,2],[179,2]] },
    // 14
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[89,2]] },
    // 15
    { hint: "The loop never passes through a numbered cell.",
      set: [[88,2],[178,2]] },
    // 16
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 17
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[8,2]] },
    // 18
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[99,2]] },
    // 19
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[109,2]] },
    // 20
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[119,2]] },
    // 21
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[3,2]] },
    // 22
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[94,2]] },
    // 23
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[2,2]] },
    // 24
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[93,2]] },
    // 25
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[1,2]] },
    // 26
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[92,2]] },
    // 27
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[10,2]] },
    // 28
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[11,2]] },
    // 29
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[12,2]] },
    // 30
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[103,2]] },
    // 31
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[13,2]] },
    // 32
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[104,2]] },
    // 33
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[18,2]] },
    // 34
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[100,2]] },
    // 35
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[21,2]] },
    // 36
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[113,2]] },
    // 37
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[28,2]] },
    // 38
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[29,2]] },
    // 39
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[122,2]] },
    // 40
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[36,2]] },
    // 41
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[130,2]] },
    // 42
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[0,2]] },
    // 43
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[90,2]] },
    // 44
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[91,2]] },
    // 45
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[9,2]] },
    // 46
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[101,2]] },
    // 47
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[111,2]] },
    // 48
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[121,2]] },
    // 49
    { hint: "This 1 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[30,1],[123,1]] },
    // 50
    { hint: "This 1 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[37,1],[131,1]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[38,1]] },
    // 52
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[133,2]] },
    // 53
    { hint: "This 3 already sees the loop in 3 cells. The loop avoids the other cells around it.",
      set: [[31,2],[32,2],[48,2],[49,2],[50,2],[115,2],[143,2],[144,2],[145,2]] },
    // 54
    { hint: "The line must go on, and this is its only way out.",
      set: [[114,1]] },
    // 55
    { hint: "The line must go on, and this is its only way out.",
      set: [[22,1]] },
    // 56
    { hint: "This 4 already sees the loop in 4 cells. The loop avoids the other cells around it.",
      set: [[54,2],[55,2],[56,2],[57,2],[141,2],[152,2],[153,2]] },
    // 57
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 58
    { hint: "The line must go on, and this is its only way out.",
      set: [[140,1]] },
    // 59
    { hint: "The line must go on, and this is its only way out.",
      set: [[150,1]] },
    // 60
    { hint: "The line must go on, and this is its only way out.",
      set: [[160,1]] },
    // 61
    { hint: "This 3 already sees the loop in 3 cells. The loop avoids the other cells around it.",
      set: [[65,2],[72,2],[73,2],[74,2],[162,2],[171,2],[172,2]] },
    // 62
    { hint: "The line must go on, and this is its only way out.",
      set: [[170,1]] },
    // 63
    { hint: "The line must go on, and this is its only way out.",
      set: [[81,1]] },
    // 64
    { hint: "The line must go on, and this is its only way out.",
      set: [[82,1]] },
    // 65
    { hint: "The line must go on, and this is its only way out.",
      set: [[83,1]] },
    // 66
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 67
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[96,2]] },
    // 68
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[97,2]] },
    // 69
    { hint: "This 2 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[14,1],[105,1]] },
    // 70
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[23,2]] },
    // 71
    { hint: "This 2 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[15,1],[107,1]] },
    // 72
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[106,2]] },
    // 73
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[34,2]] },
    // 74
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[35,2]] },
    // 75
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[128,2]] },
    // 76
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[129,2]] },
    // 77
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[44,2]] },
    // 78
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[33,1]] },
    // 79
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[43,1]] },
    // 80
    { hint: "The line must go on, and this is its only way out.",
      set: [[138,1]] },
    // 81
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[58,2]] },
    // 82
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[154,2]] },
    // 83
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[59,2]] },
    // 84
    { hint: "This 6 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[60,1],[146,1]] },
    // 85
    { hint: "This 3 already sees the loop in 3 cells. The loop avoids the other cells around it.",
      set: [[42,2],[126,2],[136,2]] },
    // 86
    { hint: "The line must go on, and this is its only way out.",
      set: [[116,1]] },
    // 87
    { hint: "The line must go on, and this is its only way out.",
      set: [[24,1]] },
    // 88
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[117,2]] },
    // 89
    { hint: "The line must go on, and this is its only way out.",
      set: [[127,1]] },
    // 90
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[137,2]] },
    // 91
    { hint: "The line must go on, and this is its only way out.",
      set: [[51,1]] },
    // 92
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[147,2]] },
    // 93
    { hint: "The line must go on, and this is its only way out.",
      set: [[52,1]] },
    // 94
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[148,2]] },
    // 95
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[62,2]] },
    // 96
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[159,2]] },
    // 97
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[71,2]] },
    // 98
    { hint: "This 3 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[61,1],[158,1]] },
    // 99
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[157,2]] },
    // 100
    { hint: "This 6 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[70,1],[167,1]] },
    // 101
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[168,2]] },
    // 102
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[79,2]] },
    // 103
    { hint: "This 1 already sees the loop in 1 cell. The loop avoids the other cells around it.",
      set: [[87,2],[177,2]] },
    // 104
    { hint: "The line must go on, and this is its only way out.",
      set: [[78,1]] },
    // 105
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[66,2]] },
    // 106
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[163,2]] },
    // 107
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[164,2]] },
    // 108
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[75,2]] },
    // 109
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[173,2]] },
    // 110
    { hint: "The line must go on, and this is its only way out.",
      set: [[84,1]] },
    // 111
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[76,2]] },
    // 112
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[174,2]] },
    // 113
    { hint: "The line must go on, and this is its only way out.",
      set: [[85,1]] },
    // 114
    { hint: "This 3 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[77,1],[175,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
