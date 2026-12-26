// Linesweeper, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('linesweeper', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoibGluZXN3ZWVwZXIiLCJkIjp7InIiOjEwLCJjIjoxMCwiZyI6Ii4uLi4uLjEuLi4uLjEuLi4uLjMuLi4uLi4uLi4uLi4uLi41Li4uLi4wLi4uLi4uLi4uLjMuLi4uLi42LjAuLjQyLi4uNS4uLi4uLjMuMjQuLi40Li4uLi4uLi4uLi4uLi4uLi4ifX0',
  steps: [
    // 1
    { hint: "The loop never passes through a numbered cell.",
      set: [[5,2],[6,2],[96,2]] },
    // 2
    { hint: "The loop never passes through a numbered cell.",
      set: [[10,2],[11,2],[92,2],[102,2]] },
    // 3
    { hint: "The loop never passes through a numbered cell.",
      set: [[16,2],[17,2],[98,2],[108,2]] },
    // 4
    { hint: "The loop never passes through a numbered cell.",
      set: [[30,2],[31,2],[114,2],[124,2]] },
    // 5
    { hint: "The loop never passes through a numbered cell.",
      set: [[36,2],[120,2],[130,2]] },
    // 6
    { hint: "A 0 means the loop avoids every cell around it.",
      set: [[27,2],[28,2],[37,2],[45,2],[46,2],[110,2],[111,2],[121,2],[131,2],[140,2],[141,2]] },
    // 7
    { hint: "The loop never passes through a numbered cell.",
      set: [[52,2],[53,2],[138,2],[148,2]] },
    // 8
    { hint: "The loop never passes through a numbered cell.",
      set: [[54,2],[150,2]] },
    // 9
    { hint: "A 0 means the loop avoids every cell around it.",
      set: [[55,2],[63,2],[64,2],[151,2],[160,2],[161,2]] },
    // 10
    { hint: "The loop never passes through a numbered cell.",
      set: [[56,2],[57,2],[143,2],[153,2]] },
    // 11
    { hint: "This 3 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[142,1],[152,1]] },
    // 12
    { hint: "The loop never passes through a numbered cell.",
      set: [[58,2],[144,2],[154,2]] },
    // 13
    { hint: "The loop never passes through a numbered cell.",
      set: [[61,2],[62,2],[158,2]] },
    // 14
    { hint: "The loop never passes through a numbered cell.",
      set: [[67,2],[68,2],[155,2],[165,2]] },
    // 15
    { hint: "The loop never passes through a numbered cell.",
      set: [[69,2],[70,2],[157,2],[167,2]] },
    // 16
    { hint: "The loop never passes through a numbered cell.",
      set: [[71,2],[168,2]] },
    // 17
    { hint: "This 5 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[139,1],[149,1]] },
    // 18
    { hint: "The line must go on, and this is its only way out.",
      set: [[159,1]] },
    // 19
    { hint: "The line must go on, and this is its only way out.",
      set: [[169,1]] },
    // 20
    { hint: "This 5 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[60,1],[147,1]] },
    // 21
    { hint: "This 2 already sees the loop in 2 cells. The loop avoids the other cells around it.",
      set: [[77,2],[78,2],[79,2],[80,2],[156,2],[166,2],[176,2],[177,2],[178,2]] },
    // 22
    { hint: "The line must go on, and this is its only way out.",
      set: [[179,1]] },
    // 23
    { hint: "The line must go on, and this is its only way out.",
      set: [[89,1]] },
    // 24
    { hint: "The line must go on, and this is its only way out.",
      set: [[88,1]] },
    // 25
    { hint: "The line must go on, and this is its only way out.",
      set: [[87,1]] },
    // 26
    { hint: "The line must go on, and this is its only way out.",
      set: [[86,1]] },
    // 27
    { hint: "The loop never passes through a numbered cell.",
      set: [[73,2],[74,2],[162,2],[172,2]] },
    // 28
    { hint: "The line must go on, and this is its only way out.",
      set: [[65,1]] },
    // 29
    { hint: "This 4 already sees the loop in 4 cells. The loop avoids the other cells around it.",
      set: [[47,2],[48,2],[49,2],[66,2],[133,2],[134,2],[164,2]] },
    // 30
    { hint: "The line must go on, and this is its only way out.",
      set: [[132,1]] },
    // 31
    { hint: "The line must go on, and this is its only way out.",
      set: [[163,1]] },
    // 32
    { hint: "Suppose A1–B1 gets a line.\nThen B1–C1, C1–D1, D1–D2, D1–E1, B1–B2, B2–B3, A2–B2, D2–D3, D2–E2, A3–B3, B3–C3, C3–C4, C3–D3, D3–D4 and D3–E3 get a cross: this 1 already sees the loop in 1 cell. The loop avoids the other cells around it.\nNow the line can not go on from the cell at B1. So A1–B1 gets a cross.",
      set: [[0,2]] },
    // 33
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[90,2]] },
    // 34
    { hint: "Suppose D1–E1 gets a line.\nThen B1–B2, B1–C1, C1–D1, B2–B3, A2–B2, D1–D2, D2–D3, D2–E2, A3–B3, B3–C3, C3–C4, C3–D3, D3–D4 and D3–E3 get a cross: this 1 already sees the loop in 1 cell. The loop avoids the other cells around it.\nNow the line can not go on from the cell at D1. So D1–E1 gets a cross.",
      set: [[3,2]] },
    // 35
    { hint: "Suppose E1–F1 gets a line.\nThen H1–H2, H1–I1, F1–F2, F2–F3, E2–F2, F2–G2, G2–G3, G2–H2 and H2–H3 get a cross: this 1 already sees the loop in 1 cell. The loop avoids the other cells around it.\nNow the line can not go on from the cell at F1. So E1–F1 gets a cross.",
      set: [[4,2]] },
    // 36
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[94,2]] },
    // 37
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[95,2]] },
    // 38
    { hint: "Suppose H1–I1 gets a line.\nThen F2–F3, E2–F2, F2–G2, G2–G3, G2–H2, H1–H2 and H2–H3 get a cross: this 1 already sees the loop in 1 cell. The loop avoids the other cells around it.\nNow the line can not go on from the cell at H1. So H1–I1 gets a cross.",
      set: [[7,2]] },
    // 39
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[97,2]] },
    // 40
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[8,2]] },
    // 41
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[99,2]] },
    // 42
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[109,2]] },
    // 43
    { hint: "Suppose A2–B2 gets a line.\nThen B1–B2, B1–C1, C1–D1, D1–D2, D2–D3, D2–E2, B2–B3, A3–B3, B3–C3, C3–C4, C3–D3, D3–D4 and D3–E3 get a cross: this 1 already sees the loop in 1 cell. The loop avoids the other cells around it.\nNow the line can not go on from the cell at B2. So A2–B2 gets a cross.",
      set: [[9,2]] },
    // 44
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[100,2]] },
    // 45
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[18,2]] },
    // 46
    { hint: "Suppose D2–E2 gets a line.\nThen B1–B2, B1–C1, C1–D1, D1–D2, B2–B3, B3–C3, C3–C4, C3–D3, D2–D3, D3–D4 and D3–E3 get a cross: this 1 already sees the loop in 1 cell. The loop avoids the other cells around it.\nNow the line can not go on from the cell at D2. So D2–E2 gets a cross.",
      set: [[12,2]] },
    // 47
    { hint: "Suppose F7–G7 gets a line.\nThen F5–F6, F6–F7 and F6–G6 get a cross: this 2 already sees the loop in 2 cells. The loop avoids the other cells around it.\nNow the line can not go on from the cell at F7. So F7–G7 gets a cross.",
      set: [[59,2]] },
    // 48
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[145,2]] },
    // 49
    { hint: "The line must go on, and this is its only way out.",
      set: [[146,1]] },
    // 50
    { hint: "This 2 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[50,1],[135,1]] },
    // 51
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[51,2],[136,2]] },
    // 52
    { hint: "The line must go on, and this is its only way out.",
      set: [[137,1]] },
    // 53
    { hint: "This 6 already sees the loop in 6 cells. The loop avoids the other cells around it.",
      set: [[43,2],[44,2],[128,2]] },
    // 54
    { hint: "The line must go on, and this is its only way out.",
      set: [[129,1]] },
    // 55
    { hint: "This 3 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[76,1],[175,1]] },
    // 56
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[85,2]] },
    // 57
    { hint: "Suppose A9–B9 gets a line.\nThen B9–B10, A10–B10, B10–C10, C10–D10, D9–D10 and D10–E10 get a cross: this 4 already sees the loop in 4 cells. The loop avoids the other cells around it.\nNow the line can not go on from the cell at B9. So A9–B9 gets a cross.",
      set: [[72,2]] },
    // 58
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[170,2]] },
    // 59
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[171,2]] },
    // 60
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[81,2]] },
    // 61
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[82,2]] },
    // 62
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[83,2]] },
    // 63
    { hint: "This 4 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[84,1],[173,1]] },
    // 64
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[75,2]] },
    // 65
    { hint: "The line must go on, and this is its only way out.",
      set: [[174,1]] },
    // 66
    { hint: "Suppose G2–G3 gets a line.\nThen F2–F3, E2–F2, F2–G2, H2–H3 and G2–H2 get a cross: this 1 already sees the loop in 1 cell. The loop avoids the other cells around it.\nNow the line can not go on from the cell at G2. So G2–G3 gets a cross.",
      set: [[106,2]] },
    // 67
    { hint: "Suppose H2–H3 gets a line.\nThen F2–F3, E2–F2, F2–G2 and G2–H2 get a cross: this 1 already sees the loop in 1 cell. The loop avoids the other cells around it.\nNow the line can not go on from the cell at H2. So H2–H3 gets a cross.",
      set: [[107,2]] },
    // 68
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[15,2]] },
    // 69
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[14,2]] },
    // 70
    { hint: "This 1 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[13,1],[105,1]] },
    // 71
    { hint: "The line must go on, and this is its only way out.",
      set: [[104,1]] },
    // 72
    { hint: "This 3 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[26,1],[119,1]] },
    // 73
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[35,2]] },
    // 74
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[22,2]] },
    // 75
    { hint: "The line must go on, and this is its only way out.",
      set: [[21,1]] },
    // 76
    { hint: "This 1 already sees the loop in 1 cell. The loop avoids the other cells around it.",
      set: [[1,2],[2,2],[19,2],[20,2],[91,2],[93,2],[101,2],[103,2],[112,2]] },
    // 77
    { hint: "The line must go on, and this is its only way out.",
      set: [[113,1]] },
    // 78
    { hint: "This 5 already sees the loop in 5 cells. The loop avoids the other cells around it.",
      set: [[32,2],[38,2],[39,2],[40,2],[115,2],[123,2],[125,2]] },
    // 79
    { hint: "The line must go on, and this is its only way out.",
      set: [[23,1]] },
    // 80
    { hint: "The line must go on, and this is its only way out.",
      set: [[29,1]] },
    // 81
    { hint: "The line must go on, and this is its only way out.",
      set: [[122,1]] },
    // 82
    { hint: "The line must go on, and this is its only way out.",
      set: [[41,1]] },
    // 83
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[42,2]] },
    // 84
    { hint: "The line must go on, and this is its only way out.",
      set: [[126,1]] },
    // 85
    { hint: "The line must go on, and this is its only way out.",
      set: [[127,1]] },
    // 86
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[33,2]] },
    // 87
    { hint: "The line must go on, and this is its only way out.",
      set: [[116,1]] },
    // 88
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[24,2]] },
    // 89
    { hint: "This 3 needs the loop in every open cell around it. This cell has only two ways in and out.",
      set: [[25,1],[117,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
