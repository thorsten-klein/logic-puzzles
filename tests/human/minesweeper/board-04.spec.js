// Minesweeper, board 04 (size 12), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('minesweeper', 4, {
  size: 12,
  id: 'eyJ2IjoxLCJnIjoibWluZXN3ZWVwZXIiLCJkIjp7InIiOjEyLCJjIjoxMiwiZyI6Ii4yLjEuLi4uLjEuLi41LjMyLjExMS4yLi4uLi4uLi4uMTEuMS40Li4uMy4uMC4zLi4xLi4zLi4yLjEuLjAxLi4uLjUzMi4uMy4uLjEuMi4uLi4uMjEuMC4xLi4uLi4uLi4yLjExLi4wLjIuMi4zLi4xLi4uLjAyLi4uMTIuLi4uMC4uLi4xLi4uLjIuLi4uMSJ9fQ',
  steps: [
    // 1
    { hint: "A 0 has no mines around it. All cells around it are safe.",
      set: [[31,2],[43,2],[45,2],[56,2]] },
    // 2
    { hint: "This 1 needs a mine in every open cell around it.",
      set: [[21,1]] },
    // 3
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[8,2],[10,2]] },
    // 4
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[7,2]] },
    // 5
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[34,2]] },
    // 6
    { hint: "This 3 needs a mine in every open cell around it.",
      set: [[47,1],[58,1],[59,1]] },
    // 7
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[23,2]] },
    // 8
    { hint: "This 2 needs a mine in every open cell around it.",
      set: [[11,1]] },
    // 9
    { hint: "This 2 needs a mine in every open cell around it.",
      set: [[42,1],[54,1]] },
    // 10
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[69,2],[70,2]] },
    // 11
    { hint: "A 0 has no mines around it. All cells around it are safe.",
      set: [[48,2],[72,2],[73,2]] },
    // 12
    { hint: "This 5 needs a mine in every open cell around it.",
      set: [[53,1],[65,1],[78,1],[79,1]] },
    // 13
    { hint: "This 3 already has its 3 mines. The other cells around it are safe.",
      set: [[28,2],[29,2],[30,2],[40,2]] },
    // 14
    { hint: "This 1 needs a mine in every open cell around it.",
      set: [[6,1]] },
    // 15
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[5,2],[17,2]] },
    // 16
    { hint: "This 2 needs a mine in every open cell around it.",
      set: [[4,1],[27,1]] },
    // 17
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[2,2],[14,2]] },
    // 18
    { hint: "This 2 needs a mine in every open cell around it.",
      set: [[0,1],[12,1]] },
    // 19
    { hint: "This 5 needs a mine in every open cell around it.",
      set: [[24,1],[25,1],[26,1]] },
    // 20
    { hint: "This 3 already has its 3 mines. The other cells around it are safe.",
      set: [[80,2]] },
    // 21
    { hint: "This 2 needs a mine in every open cell around it.",
      set: [[81,1]] },
    // 22
    { hint: "This 3 needs a mine in every open cell around it.",
      set: [[82,1]] },
    // 23
    { hint: "This 2 already has its 2 mines. The other cells around it are safe.",
      set: [[64,2],[76,2],[89,2],[90,2]] },
    // 24
    { hint: "A 0 has no mines around it. All cells around it are safe.",
      set: [[74,2],[85,2],[87,2],[98,2]] },
    // 25
    { hint: "This 1 needs a mine in every open cell around it.",
      set: [[96,1]] },
    // 26
    { hint: "This 1 needs a mine in every open cell around it.",
      set: [[101,1]] },
    // 27
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[111,2],[113,2]] },
    // 28
    { hint: "This 1 needs a mine in every open cell around it.",
      set: [[110,1]] },
    // 29
    { hint: "This 2 already has its 2 mines. The other cells around it are safe.",
      set: [[108,2]] },
    // 30
    { hint: "A 0 has no mines around it. All cells around it are safe.",
      set: [[91,2],[92,2],[102,2],[104,2],[114,2],[115,2],[116,2]] },
    // 31
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[124,2],[125,2]] },
    // 32
    { hint: "A 0 has no mines around it. All cells around it are safe.",
      set: [[106,2],[129,2],[130,2]] },
    // 33
    { hint: "This 2 needs a mine in every open cell around it.",
      set: [[93,1],[94,1]] },
    // 34
    { hint: "This 2 already has its 2 mines. The other cells around it are safe.",
      set: [[95,2]] },
    // 35
    { hint: "This 2 needs a mine in every open cell around it.",
      set: [[119,1]] },
    // 36
    { hint: "This 2 needs a mine in every open cell around it.",
      set: [[131,1]] },
    // 37
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[121,2],[134,2],[135,2]] },
    // 38
    { hint: "This 3 needs a mine in every open cell around it.",
      set: [[120,1]] },
    // 39
    { hint: "This 2 needs a mine in every open cell around it.",
      set: [[136,1]] },
    // 40
    { hint: "A 0 has no mines around it. All cells around it are safe.",
      set: [[127,2],[139,2],[140,2],[141,2]] },
    // 41
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[132,2]] },
    // 42
    { hint: "This 2 needs a mine in every open cell around it.",
      set: [[126,1],[137,1]] },
    // 43
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[142,2]] },
    // 44
    { hint: "Suppose A4 is a mine.\nThen C4 and C5 are safe cells, since this 4 already has its 4 mines. The other cells around it are safe.\nThen C6 is a safe cell, since this 1 already has its mine. The other cells around it are safe.\nNow a rule is broken at A5, B5, C5, A6, C6, A7, B7 and C7: This 1 already has its mine. The other cells around it are safe.\nThat is not possible, so A4 must be a safe cell.",
      set: [[36,2]] },
    // 45
    { hint: "Suppose C4 is a mine.\nThen C5 is a safe cell, since this 4 already has its 4 mines. The other cells around it are safe.\nThen C6 is a safe cell, since this 1 already has its mine. The other cells around it are safe.\nNow a rule is broken at A5, B5, C5, A6, C6, A7, B7 and C7: This 1 already has its mine. The other cells around it are safe.\nThat is not possible, so C4 must be a safe cell.",
      set: [[38,2]] },
    // 46
    { hint: "This 4 needs a mine in every open cell around it.",
      set: [[50,1]] },
    // 47
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[62,2]] },
    // 48
    { hint: "This 1 needs a mine in every open cell around it.",
      set: [[63,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
