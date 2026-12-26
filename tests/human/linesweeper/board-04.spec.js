// Linesweeper, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('linesweeper', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoibGluZXN3ZWVwZXIiLCJkIjp7InIiOjksImMiOjksImciOiIuLi4uLi4uNC4zLi4uLi4uLi4zLi4uLjMuNy4uLi4uMS4uLi4uLi4zLjUuLi4uLi4uLi4uLjAuLi4uLi4uLi4uNS4uLjIxLi4uMi4uLi4uLi4ifX0',
  steps: [
    // 1
    { hint: "The loop never passes through a numbered cell.",
      set: [[6,2],[7,2],[79,2]] },
    // 2
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[80,2]] },
    // 3
    { hint: "This 4 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[5,1],[78,1]] },
    // 4
    { hint: "This 4 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[15,1],[89,1]] },
    // 5
    { hint: "The loop never passes through a numbered cell.",
      set: [[8,2],[72,2],[81,2]] },
    // 6
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[0,2]] },
    // 7
    { hint: "The loop never passes through a numbered cell.",
      set: [[16,2],[90,2]] },
    // 8
    { hint: "This 3 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[1,1],[73,1]] },
    // 9
    { hint: "The loop never passes through a numbered cell.",
      set: [[20,2],[21,2],[86,2],[95,2]] },
    // 10
    { hint: "The loop never passes through a numbered cell.",
      set: [[22,2],[23,2],[88,2],[97,2]] },
    // 11
    { hint: "The line must go on, and this is its only way out.",
      set: [[14,1]] },
    // 12
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[13,2],[87,2]] },
    // 13
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[96,2]] },
    // 14
    { hint: "The line must go on, and this is its only way out.",
      set: [[98,1]] },
    // 15
    { hint: "The loop never passes through a numbered cell.",
      set: [[27,2],[28,2],[94,2],[103,2]] },
    // 16
    { hint: "The loop never passes through a numbered cell.",
      set: [[34,2],[35,2],[102,2],[111,2]] },
    // 17
    { hint: "The loop never passes through a numbered cell.",
      set: [[36,2],[37,2],[104,2],[113,2]] },
    // 18
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[29,2]] },
    // 19
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[112,2]] },
    // 20
    { hint: "This 7 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[30,1],[105,1]] },
    // 21
    { hint: "The loop never passes through a numbered cell.",
      set: [[47,2],[116,2],[125,2]] },
    // 22
    { hint: "A 0 means the loop avoids every cell around it.",
      set: [[38,2],[39,2],[46,2],[54,2],[55,2],[106,2],[107,2],[115,2],[124,2],[133,2],[134,2]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[31,1]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[114,1]] },
    // 25
    { hint: "The loop never passes through a numbered cell.",
      set: [[56,2],[57,2],[127,2],[136,2]] },
    // 26
    { hint: "The loop never passes through a numbered cell.",
      set: [[60,2],[61,2],[131,2],[140,2]] },
    // 27
    { hint: "The loop never passes through a numbered cell.",
      set: [[62,2],[132,2],[141,2]] },
    // 28
    { hint: "The loop never passes through a numbered cell.",
      set: [[64,2],[65,2]] },
    // 29
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[135,2]] },
    // 30
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[126,2]] },
    // 31
    { hint: "This 5 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[48,1],[117,1]] },
    // 32
    { hint: "This 5 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[66,1],[137,1]] },
    // 33
    { hint: "Suppose D3–E3 gets a line.\nThen E1–E2, E2–E3, D2–E2, E2–F2 and F1–F2 get a cross: this 3 already sees the loop in 3 cells. The loop avoids the other cells around it.\nNow the line can not go on from the cell at E3. So D3–E3 gets a cross.",
      set: [[19,2]] },
    // 34
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[85,2]] },
    // 35
    { hint: "Suppose C4–D4 gets a line.\nThen D2–D3, D3–D4 and C3–D3 get a cross: this 1 already sees the loop in 1 cell. The loop avoids the other cells around it.\nNow the line can not go on from the cell at D4. So C4–D4 gets a cross.",
      set: [[26,2]] },
    // 36
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[93,2]] },
    // 37
    { hint: "This 1 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[18,1],[84,1]] },
    // 38
    { hint: "Suppose H8–I8 gets a line.\nThen F6–F7, E7–F7, F7–G7, G6–G7, E9–F9, F9–G9, G9–H9, H8–H9 and H9–I9 get a cross: this 1 already sees the loop in 1 cell. The loop avoids the other cells around it.\nNow the line can not go on from the cell at H8. So H8–I8 gets a cross.",
      set: [[63,2]] },
    // 39
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[142,2]] },
    // 40
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[143,2]] },
    // 41
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[71,2]] },
    // 42
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[70,2]] },
    // 43
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[69,2]] },
    // 44
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[68,2]] },
    // 45
    { hint: "Suppose F1–F2 gets a line.\nThen E1–E2, D2–E2 and E2–F2 get a cross: this 3 already sees the loop in 3 cells. The loop avoids the other cells around it.\nNow the line can not go on from the cell at F2. So F1–F2 gets a cross.",
      set: [[77,2]] },
    // 46
    { hint: "The line must go on, and this is its only way out.",
      set: [[4,1]] },
    // 47
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[12,2]] },
    // 48
    { hint: "This 3 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[11,1],[76,1]] },
    // 49
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[3,2]] },
    // 50
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[10,2],[75,2]] },
    // 51
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[2,2]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[74,1]] },
    // 53
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[9,2]] },
    // 54
    { hint: "The line must go on, and this is its only way out.",
      set: [[82,1]] },
    // 55
    { hint: "The line must go on, and this is its only way out.",
      set: [[83,1]] },
    // 56
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[17,2],[92,2]] },
    // 57
    { hint: "The line must go on, and this is its only way out.",
      set: [[91,1]] },
    // 58
    { hint: "This 3 already sees the loop in 3 cells. The loop avoids the other cells around it.",
      set: [[24,2],[99,2]] },
    // 59
    { hint: "Suppose G6–G7 gets a line.\nThen F6–F7, E7–F7 and F7–G7 get a cross: this 1 already sees the loop in 1 cell. The loop avoids the other cells around it.\nNow the line can not go on from the cell at G7. So G6–G7 gets a cross.",
      set: [[123,2]] },
    // 60
    { hint: "The line must go on, and this is its only way out.",
      set: [[45,1]] },
    // 61
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[53,2]] },
    // 62
    { hint: "This 1 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[52,1],[122,1]] },
    // 63
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[44,2]] },
    // 64
    { hint: "This 5 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[43,1],[121,1]] },
    // 65
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[51,2],[130,2]] },
    // 66
    { hint: "This 2 already sees the loop in 2 cells. The loop avoids the other cells around it.",
      set: [[59,2],[67,2],[139,2]] },
    // 67
    { hint: "The line must go on, and this is its only way out.",
      set: [[138,1]] },
    // 68
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[58,2]] },
    // 69
    { hint: "The line must go on, and this is its only way out.",
      set: [[128,1]] },
    // 70
    { hint: "The line must go on, and this is its only way out.",
      set: [[129,1]] },
    // 71
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[50,2]] },
    // 72
    { hint: "The line must go on, and this is its only way out.",
      set: [[120,1]] },
    // 73
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[42,2]] },
    // 74
    { hint: "Suppose B4–C4 gets a line.\nThen C4–C5, C5–C6, B5–C5, C6–C7 and B6–C6 get a cross: this 3 already sees the loop in 3 cells. The loop avoids the other cells around it.\nNow the line can not go on from the cell at C4. So B4–C4 gets a cross.",
      set: [[25,2]] },
    // 75
    { hint: "The line must go on, and this is its only way out.",
      set: [[100,1]] },
    // 76
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[101,2]] },
    // 77
    { hint: "Suppose B5–C5 gets a line.\nThen C5–C6, C6–C7 and B6–C6 get a cross: this 3 already sees the loop in 3 cells. The loop avoids the other cells around it.\nNow the line can not go on from the cell at C5. So B5–C5 gets a cross.",
      set: [[33,2]] },
    // 78
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[110,2]] },
    // 79
    { hint: "This 3 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[41,1],[119,1]] },
    // 80
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[49,2]] },
    // 81
    { hint: "The line must go on, and this is its only way out.",
      set: [[118,1]] },
    // 82
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[40,2],[109,2]] },
    // 83
    { hint: "The line must go on, and this is its only way out.",
      set: [[32,1]] },
    // 84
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
