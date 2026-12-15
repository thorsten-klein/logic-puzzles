// Linesweeper, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('linesweeper', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoibGluZXN3ZWVwZXIiLCJkIjp7InIiOjksImMiOjksImciOiIuLjMuLi4uLi4uLi4uLjEuLi4uLjUuLi4uLi4uLi4uLi4uLi4uLjIuLjUuLi4uLi4uLi4uMy4uLjEuNC4uLi4uNS4uLi4uLi4uLi4uLi4xLi4ifX0',
  steps: [
    // 1
    { hint: "The loop never passes through a numbered cell.",
      set: [[1,2],[2,2],[74,2]] },
    // 2
    { hint: "The loop never passes through a numbered cell.",
      set: [[12,2],[13,2],[77,2],[86,2]] },
    // 3
    { hint: "The loop never passes through a numbered cell.",
      set: [[17,2],[18,2],[83,2],[92,2]] },
    // 4
    { hint: "The loop never passes through a numbered cell.",
      set: [[33,2],[34,2],[101,2],[110,2]] },
    // 5
    { hint: "The loop never passes through a numbered cell.",
      set: [[36,2],[37,2],[104,2],[113,2]] },
    // 6
    { hint: "The loop never passes through a numbered cell.",
      set: [[46,2],[47,2],[115,2],[124,2]] },
    // 7
    { hint: "The loop never passes through a numbered cell.",
      set: [[49,2],[50,2],[119,2],[128,2]] },
    // 8
    { hint: "The loop never passes through a numbered cell.",
      set: [[51,2],[52,2],[121,2],[130,2]] },
    // 9
    { hint: "The loop never passes through a numbered cell.",
      set: [[56,2],[57,2],[127,2],[136,2]] },
    // 10
    { hint: "The loop never passes through a numbered cell.",
      set: [[69,2],[70,2],[141,2]] },
    // 11
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[3,2]] },
    // 12
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[75,2]] },
    // 13
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[4,2]] },
    // 14
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[76,2]] },
    // 15
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[5,2]] },
    // 16
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[6,2]] },
    // 17
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[78,2]] },
    // 18
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[9,1]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[10,1]] },
    // 20
    { hint: "This 3 already sees the loop in 3 cells. The loop avoids the other cells around it.",
      set: [[0,2],[73,2]] },
    // 21
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[72,2]] },
    // 22
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[11,2]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[84,1]] },
    // 24
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[85,2]] },
    // 25
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[14,2]] },
    // 26
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[87,2]] },
    // 27
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[20,2]] },
    // 28
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[21,2]] },
    // 29
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[95,2]] },
    // 30
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[25,2]] },
    // 31
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[26,2]] },
    // 32
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[41,2]] },
    // 33
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[42,2]] },
    // 34
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[48,2]] },
    // 35
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[118,2]] },
    // 36
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[58,2]] },
    // 37
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[137,2]] },
    // 38
    { hint: "This 5 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[117,1],[126,1]] },
    // 39
    { hint: "The line must go on, and this is its only way out.",
      set: [[135,1]] },
    // 40
    { hint: "The line must go on, and this is its only way out.",
      set: [[64,1]] },
    // 41
    { hint: "The line must go on, and this is its only way out.",
      set: [[65,1]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[66,1]] },
    // 43
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[61,2]] },
    // 44
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[62,2]] },
    // 45
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[132,2]] },
    // 46
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[63,2]] },
    // 47
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[68,2]] },
    // 48
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[140,2]] },
    // 49
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[43,2]] },
    // 50
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[71,2]] },
    // 51
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[142,2]] },
    // 52
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[133,2]] },
    // 53
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[143,2]] },
    // 54
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[134,2]] },
    // 55
    { hint: "This 1 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[60,1],[131,1]] },
    // 56
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[44,2]] },
    // 57
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[112,2]] },
    // 58
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[40,2]] },
    // 59
    { hint: "The line must go on, and this is its only way out.",
      set: [[108,1]] },
    // 60
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[109,2]] },
    // 61
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[8,1]] },
    // 62
    { hint: "The line must go on, and this is its only way out.",
      set: [[81,1]] },
    // 63
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[82,2]] },
    // 64
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[16,2]] },
    // 65
    { hint: "The line must go on, and this is its only way out.",
      set: [[90,1]] },
    // 66
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[91,2]] },
    // 67
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[45,2]] },
    // 68
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[122,2]] },
    // 69
    { hint: "The line must go on, and this is its only way out.",
      set: [[53,1]] },
    // 70
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[38,2]] },
    // 71
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[39,2]] },
    // 72
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[106,2]] },
    // 73
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[54,2]] },
    // 74
    { hint: "The line must go on, and this is its only way out.",
      set: [[123,1]] },
    // 75
    { hint: "The line must go on, and this is its only way out.",
      set: [[114,1]] },
    // 76
    { hint: "The line must go on, and this is its only way out.",
      set: [[105,1]] },
    // 77
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[55,2]] },
    // 78
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[125,2]] },
    // 79
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[116,2]] },
    // 80
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[107,2]] },
    // 81
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[7,2]] },
    // 82
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[79,2]] },
    // 83
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[80,2]] },
    // 84
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[15,2]] },
    // 85
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[88,2]] },
    // 86
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[89,2]] },
    // 87
    { hint: "Leaving this edge empty leads to a dead end, so a line goes here.",
      set: [[19,1]] },
    // 88
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[93,2]] },
    // 89
    { hint: "The line must go on, and this is its only way out.",
      set: [[94,1]] },
    // 90
    { hint: "This 1 already sees the loop in 1 cell. The loop avoids the other cells around it.",
      set: [[22,2],[96,2]] },
    // 91
    { hint: "A line here leads to a dead end, so this edge gets a cross.",
      set: [[23,2]] },
    // 92
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[97,2]] },
    // 93
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[98,2]] },
    // 94
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[31,2]] },
    // 95
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[30,2]] },
    // 96
    { hint: "The line must go on, and this is its only way out.",
      set: [[29,1]] },
    // 97
    { hint: "The line must go on, and this is its only way out.",
      set: [[28,1]] },
    // 98
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[27,2],[103,2]] },
    // 99
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[102,2]] },
    // 100
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[35,2]] },
    // 101
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[111,2]] },
    // 102
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[120,2]] },
    // 103
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[129,2]] },
    // 104
    { hint: "This 5 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[24,1],[100,1]] },
    // 105
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[99,2]] },
    // 106
    { hint: "The line must go on, and this is its only way out.",
      set: [[32,1]] },
    // 107
    { hint: "This 1 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[59,1],[138,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
