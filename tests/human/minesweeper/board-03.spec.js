// Minesweeper, board 03 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('minesweeper', 3, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoibWluZXN3ZWVwZXIiLCJkIjp7InIiOjEwLCJjIjoxMCwiZyI6IjEuLi4xLjIuMC4xLjIuLi4uMjIuLjIuLi4yLi4yLi4yLi4xMS4uLi4uMzQuLi4uMTIuLi4uLjExMS4uLjEzNC4uLi4yLjIuLi4uMS4uMi4uLi4yMi4yLjEuMS4xLi4uMi4uLjAifX0',
  steps: [
    // 1
    { hint: "A 0 has no mines around it. All cells around it are safe.",
      set: [[7,2],[9,2],[19,2]] },
    // 2
    { hint: "This 2 needs a mine in every open cell around it.",
      set: [[27,1],[29,1]] },
    // 3
    { hint: "This 2 already has its 2 mines. The other cells around it are safe.",
      set: [[37,2],[38,2],[39,2]] },
    // 4
    { hint: "A 0 has no mines around it. All cells around it are safe.",
      set: [[88,2],[98,2]] },
    // 5
    { hint: "Suppose A3 is a mine.\nThen B1 and B2 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nNow a rule is broken at B1, A2 and B2: This 1 already has its mine. The other cells around it are safe.\nThat is not possible, so A3 must be a safe cell.",
      set: [[20,2]] },
    // 6
    { hint: "Suppose D1 is a mine.\nThen F1, D2, E2 and F2 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nNow a rule is broken at F1, H1, F2, G2 and H2: This 2 already has its 2 mines. The other cells around it are safe.\nThat is not possible, so D1 must be a safe cell.",
      set: [[3,2]] },
    // 7
    { hint: "Suppose D2 is a mine.\nThen F1, E2 and F2 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nNow a rule is broken at F1, H1, F2, G2 and H2: This 2 already has its 2 mines. The other cells around it are safe.\nThat is not possible, so D2 must be a safe cell.",
      set: [[13,2]] },
    // 8
    { hint: "Suppose E2 is a mine.\nThen F1 and F2 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nNow a rule is broken at F1, H1, F2, G2 and H2: This 2 already has its 2 mines. The other cells around it are safe.\nThat is not possible, so E2 must be a safe cell.",
      set: [[14,2]] },
    // 9
    { hint: "Suppose G2 is a safe cell.\nThen F1, F2 and G3 are mines, since this 2 needs a mine in every open cell around it.\nThen E3 and G4 are safe cells, since this 2 already has its 2 mines. The other cells around it are safe.\nThen E5, F5 and G5 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nNow a rule is broken at D1, F1, D2, E2 and F2: This 1 already has its mine. The other cells around it are safe.\nThat is not possible, so G2 must be a mine.",
      set: [[16,1]] },
    // 10
    { hint: "This 2 already has its 2 mines. The other cells around it are safe.",
      set: [[26,2]] },
    // 11
    { hint: "Suppose E5 is a mine.\nThen D3, E3, D4, D5, F5, G4 and G5 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nThen C4, B6, C6 and D6 are mines, since this 4 needs a mine in every open cell around it.\nNow a rule is broken at D5, E5, F5, D6, F6, D7, E7 and F7: This 1 already has its mine. The other cells around it are safe.\nThat is not possible, so E5 must be a safe cell.",
      set: [[44,2]] },
    // 12
    { hint: "Suppose F5 is a mine.\nThen D3, E3, D4, D5, G4 and G5 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nThen C4, B6, C6 and D6 are mines, since this 4 needs a mine in every open cell around it.\nNow a rule is broken at D5, E5, F5, D6, F6, D7, E7 and F7: This 1 already has its mine. The other cells around it are safe.\nThat is not possible, so F5 must be a safe cell.",
      set: [[45,2]] },
    // 13
    { hint: "Suppose G10 is a mine.\nThen G8, I8, G9 and H10 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nThen J8 is a mine, since this 1 needs a mine in every open cell around it.\nThen G7 and I7 are mines, since this 2 needs a mine in every open cell around it.\nThen G5, E7, F7 and H6 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nThen I6 and J6 are safe cells, since this 2 already has its 2 mines. The other cells around it are safe.\nThen G4 is a mine, since this 1 needs a mine in every open cell around it.\nNow a rule is broken at H4, I4, J4, H5, J5, H6, I6 and J6: This 2 already has its 2 mines. The other cells around it are safe.\nThat is not possible, so G10 must be a safe cell.",
      set: [[96,2]] },
    // 14
    { hint: "Suppose F8 is a mine.\nThen D7, E7, F7, D8 and E9 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nThen G9 and E10 are mines, since this 2 needs a mine in every open cell around it.\nNow a rule is broken at E8, F8, G8, E9, G9, E10, F10 and G10: This 2 already has its 2 mines. The other cells around it are safe.\nThat is not possible, so F8 must be a safe cell.",
      set: [[75,2]] },
    // 15
    { hint: "Suppose G8 is a mine.\nThen I8, G9 and H10 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nThen J8 is a mine, since this 1 needs a mine in every open cell around it.\nThen E9 and E10 are mines, since this 2 needs a mine in every open cell around it.\nThen D7, E7, F7 and D8 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nThen C8, C10 and D10 are safe cells, since this 2 already has its 2 mines. The other cells around it are safe.\nNow a rule is broken at E8, F8, G8, E9, G9, E10, F10 and G10: This 2 already has its 2 mines. The other cells around it are safe.\nThat is not possible, so G8 must be a safe cell.",
      set: [[76,2]] },
    // 16
    { hint: "Suppose G5 is a mine.\nThen E3, G4, H6 and I6 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nThen J5 and J6 are mines, since this 2 needs a mine in every open cell around it.\nThen E7, F7 and G7 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nThen I7 and I8 are mines, since this 2 needs a mine in every open cell around it.\nNow a rule is broken at I6, J6, I7, I8 and J8: This 2 already has its 2 mines. The other cells around it are safe.\nThat is not possible, so G5 must be a safe cell.",
      set: [[46,2]] },
    // 17
    { hint: "Suppose F1 is a safe cell.\nThen F2 is a mine, since this 1 needs a mine in every open cell around it.\nThen E3 and G4 are safe cells, since this 2 already has its 2 mines. The other cells around it are safe.\nNow a rule is broken at E3, F3, G3, E4, G4, E5, F5 and G5: This 1 already has its mine. The other cells around it are safe.\nThat is not possible, so F1 must be a mine.",
      set: [[5,1]] },
    // 18
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[15,2]] },
    // 19
    { hint: "Suppose H6 is a mine.\nThen G4, I6, F7 and G7 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nThen E3 is a mine, since this 2 needs a mine in every open cell around it.\nThen D3, D4 and D5 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nThen C4, B6, C6 and D6 are mines, since this 4 needs a mine in every open cell around it.\nThen D7 and E7 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nNow a rule is broken at E5, F5, G5, E6, G6, E7, F7 and G7: This 1 already has its mine. The other cells around it are safe.\nThat is not possible, so H6 must be a safe cell.",
      set: [[57,2]] },
    // 20
    { hint: "Suppose E7 is a mine.\nThen D5, D6, D7, F7 and G7 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nNow a rule is broken at F5, G5, H5, F6, H6, F7, G7 and H7: This 1 already has its mine. The other cells around it are safe.\nThat is not possible, so E7 must be a safe cell.",
      set: [[64,2]] },
    // 21
    { hint: "Suppose J5 is a safe cell.\nThen I6 and J6 are mines, since this 2 needs a mine in every open cell around it.\nThen I7, I8 and J8 are safe cells, since this 2 already has its 2 mines. The other cells around it are safe.\nThen G7 and G9 are mines, since this 2 needs a mine in every open cell around it.\nThen H10 is a safe cell, since this 1 already has its mine. The other cells around it are safe.\nNow a rule is broken at I8, J8, I9, I10 and J10: This 1 already has its mine. The other cells around it are safe.\nThat is not possible, so J5 must be a mine.",
      set: [[49,1]] },
    // 22
    { hint: "Suppose G7 is a safe cell.\nThen F7 is a mine, since this 1 needs a mine in every open cell around it.\nThen D7, D8 and E9 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nThen G9 and E10 are mines, since this 2 needs a mine in every open cell around it.\nThen I8 and H10 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nThen J8 is a mine, since this 1 needs a mine in every open cell around it.\nThen D5 and D6 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nThen B6, C6, B8 and C8 are mines, since this 4 needs a mine in every open cell around it.\nThen I6 and I7 are mines, since this 2 needs a mine in every open cell around it.\nNow a rule is broken at I6, J6, I7, I8 and J8: This 2 already has its 2 mines. The other cells around it are safe.\nThat is not possible, so G7 must be a mine.",
      set: [[66,1]] },
    // 23
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[65,2]] },
    // 24
    { hint: "Suppose I7 is a mine.\nThen I6, I8 and G9 are safe cells, since this 2 already has its 2 mines. The other cells around it are safe.\nThen E9 and E10 are mines, since this 2 needs a mine in every open cell around it.\nThen H10, J8 and G4 are mines, since this 1 needs a mine in every open cell around it.\nThen J6 is a mine, since this 2 needs a mine in every open cell around it.\nNow a rule is broken at I6, J6, I7, I8 and J8: This 2 already has its 2 mines. The other cells around it are safe.\nThat is not possible, so I7 must be a safe cell.",
      set: [[68,2]] },
    // 25
    { hint: "Suppose H10 is a mine.\nThen I8 and G9 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nThen J8 is a mine, since this 1 needs a mine in every open cell around it.\nThen E9, E10 and I6 are mines, since this 2 needs a mine in every open cell around it.\nThen J6 is a safe cell, since this 2 already has its 2 mines. The other cells around it are safe.\nThen D7 and D8 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nNow a rule is broken at G7, H7, I7, G8, I8, G9, H9 and I9: This 2 already has its 2 mines. The other cells around it are safe.\nThat is not possible, so H10 must be a safe cell.",
      set: [[97,2]] },
    // 26
    { hint: "Suppose E3 is a safe cell.\nThen G4 is a mine, since this 2 needs a mine in every open cell around it.\nThen I6 is a safe cell, since this 1 already has its mine. The other cells around it are safe.\nThen J6 and I8 are mines, since this 2 needs a mine in every open cell around it.\nThen J8 and G9 are safe cells, since this 2 already has its 2 mines. The other cells around it are safe.\nThen E9 and E10 are mines, since this 2 needs a mine in every open cell around it.\nThen D7 and D8 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nThen C8, C10 and D10 are safe cells, since this 2 already has its 2 mines. The other cells around it are safe.\nThen B6, C6, D6 and B8 are mines, since this 4 needs a mine in every open cell around it.\nThen B9 is a mine, since this 2 needs a mine in every open cell around it.\nThen A9, A10 and D5 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nNow a rule is broken at A6, B6, B7, A8 and B8: This 1 already has its mine. The other cells around it are safe.\nThat is not possible, so E3 must be a mine.",
      set: [[24,1]] },
    // 27
    { hint: "This 2 already has its 2 mines. The other cells around it are safe.",
      set: [[36,2]] },
    // 28
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[23,2],[33,2],[43,2]] },
    // 29
    { hint: "This 4 needs a mine in every open cell around it.",
      set: [[32,1],[51,1],[52,1],[53,1]] },
    // 30
    { hint: "This 3 already has its 3 mines. The other cells around it are safe.",
      set: [[30,2],[40,2],[50,2]] },
    // 31
    { hint: "This 2 needs a mine in every open cell around it.",
      set: [[22,1]] },
    // 32
    { hint: "This 2 already has its 2 mines. The other cells around it are safe.",
      set: [[11,2]] },
    // 33
    { hint: "This 1 needs a mine in every open cell around it.",
      set: [[1,1]] },
    // 34
    { hint: "This 2 already has its 2 mines. The other cells around it are safe.",
      set: [[2,2]] },
    // 35
    { hint: "This 1 needs a mine in every open cell around it.",
      set: [[58,1]] },
    // 36
    { hint: "This 2 already has its 2 mines. The other cells around it are safe.",
      set: [[59,2]] },
    // 37
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[63,2]] },
    // 38
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[70,2],[71,2]] },
    // 39
    { hint: "This 3 needs a mine in every open cell around it.",
      set: [[72,1]] },
    // 40
    { hint: "This 4 already has its 4 mines. The other cells around it are safe.",
      set: [[73,2]] },
    // 41
    { hint: "This 2 already has its 2 mines. The other cells around it are safe.",
      set: [[78,2]] },
    // 42
    { hint: "This 2 needs a mine in every open cell around it.",
      set: [[79,1]] },
    // 43
    { hint: "This 1 needs a mine in every open cell around it.",
      set: [[84,1]] },
    // 44
    { hint: "This 2 needs a mine in every open cell around it.",
      set: [[86,1]] },
    // 45
    { hint: "This 2 already has its 2 mines. The other cells around it are safe.",
      set: [[92,2],[93,2],[94,2]] },
    // 46
    { hint: "This 2 needs a mine in every open cell around it.",
      set: [[81,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
