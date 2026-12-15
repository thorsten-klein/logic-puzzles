// Minesweeper, board 02 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('minesweeper', 2, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibWluZXN3ZWVwZXIiLCJkIjp7InIiOjcsImMiOjcsImciOiIuLi4uLi4yLjIuMi4uLi4zLi40LjMuMi4zLjMyLi4uMi4uLjAuLi4xLjEuMTExLi4uIn19',
  steps: [
    // 1
    { hint: "This 3 needs a mine in every open cell around it.",
      set: [[12,1],[13,1],[19,1]] },
    // 2
    { hint: "This 2 already has its 2 mines. The other cells around it are safe.",
      set: [[5,2]] },
    // 3
    { hint: "A 0 has no mines around it. All cells around it are safe.",
      set: [[28,2],[29,2],[36,2],[42,2]] },
    // 4
    { hint: "This 1 needs a mine in every open cell around it.",
      set: [[37,1]] },
    // 5
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[38,2]] },
    // 6
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[46,2]] },
    // 7
    { hint: "Suppose D3 is a safe cell.\nThen E2 and E4 are mines, since this 4 needs a mine in every open cell around it.\nThen C4, C5 and E5 are safe cells, since this 2 already has its 2 mines. The other cells around it are safe.\nNow a rule is broken at C3, D3, E3, C4, E4, C5, D5 and E5: This 3 already has its 3 mines. The other cells around it are safe.\nThat is not possible, so D3 must be a mine.",
      set: [[17,1]] },
    // 8
    { hint: "Suppose F6 is a mine.\nThen E5, F5, F7, G5 and G7 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nNow a rule is broken at E3, F3, G3, E4, G4, E5, F5 and G5: This 3 already has its 3 mines. The other cells around it are safe.\nThat is not possible, so F6 must be a safe cell.",
      set: [[40,2]] },
    // 9
    { hint: "Suppose F7 is a mine.\nThen E5, F5, G5 and G7 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nNow a rule is broken at E3, F3, G3, E4, G4, E5, F5 and G5: This 3 already has its 3 mines. The other cells around it are safe.\nThat is not possible, so F7 must be a safe cell.",
      set: [[47,2]] },
    // 10
    { hint: "Suppose G7 is a mine.\nThen F5 and G5 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nThen E4 and E5 are mines, since this 3 needs a mine in every open cell around it.\nNow a rule is broken at F3, G3, F4, F5 and G5: This 2 already has its 2 mines. The other cells around it are safe.\nThat is not possible, so G7 must be a safe cell.",
      set: [[48,2]] },
    // 11
    { hint: "Suppose C4 is a mine.\nThen E4, C5 and E5 are safe cells, since this 2 already has its 2 mines. The other cells around it are safe.\nThen F5 is a mine, since this 1 needs a mine in every open cell around it.\nThen G5 is a safe cell, since this 1 already has its mine. The other cells around it are safe.\nThen E2 is a mine, since this 4 needs a mine in every open cell around it.\nThen C3 is a mine, since this 3 needs a mine in every open cell around it.\nNow a rule is broken at E3, F3, G3, E4, G4, E5, F5 and G5: This 3 already has its 3 mines. The other cells around it are safe.\nThat is not possible, so C4 must be a safe cell.",
      set: [[23,2]] },
    // 12
    { hint: "Suppose C5 is a mine.\nThen E4 and E5 are safe cells, since this 2 already has its 2 mines. The other cells around it are safe.\nThen F5 is a mine, since this 1 needs a mine in every open cell around it.\nThen G5 is a safe cell, since this 1 already has its mine. The other cells around it are safe.\nThen E2 is a mine, since this 4 needs a mine in every open cell around it.\nThen C3 is a mine, since this 3 needs a mine in every open cell around it.\nNow a rule is broken at E3, F3, G3, E4, G4, E5, F5 and G5: This 3 already has its 3 mines. The other cells around it are safe.\nThat is not possible, so C5 must be a safe cell.",
      set: [[30,2]] },
    // 13
    { hint: "Suppose E4 is a safe cell.\nThen E2 is a mine, since this 4 needs a mine in every open cell around it.\nThen C3 and E5 are mines, since this 3 needs a mine in every open cell around it.\nThen F5 is a safe cell, since this 1 already has its mine. The other cells around it are safe.\nThen G5 is a mine, since this 1 needs a mine in every open cell around it.\nNow a rule is broken at C1, D1, E1, C2, E2, C3, D3 and E3: This 2 already has its 2 mines. The other cells around it are safe.\nThat is not possible, so E4 must be a mine.",
      set: [[25,1]] },
    // 14
    { hint: "This 4 already has its 4 mines. The other cells around it are safe.",
      set: [[11,2]] },
    // 15
    { hint: "This 2 already has its 2 mines. The other cells around it are safe.",
      set: [[32,2]] },
    // 16
    { hint: "This 3 needs a mine in every open cell around it.",
      set: [[16,1]] },
    // 17
    { hint: "This 2 already has its 2 mines. The other cells around it are safe.",
      set: [[2,2],[3,2],[4,2],[9,2]] },
    // 18
    { hint: "This 1 needs a mine in every open cell around it.",
      set: [[33,1]] },
    // 19
    { hint: "This 3 already has its 3 mines. The other cells around it are safe.",
      set: [[34,2]] },
    // 20
    { hint: "Suppose A2 is a safe cell.\nThen A3 and A4 are mines, since this 3 needs a mine in every open cell around it.\nNow a rule is broken at A3, B3, C3, A4, C4, A5, B5 and C5: This 2 already has its 2 mines. The other cells around it are safe.\nThat is not possible, so A2 must be a mine.",
      set: [[7,1]] },
    // 21
    { hint: "This 2 already has its 2 mines. The other cells around it are safe.",
      set: [[0,2],[1,2],[14,2]] },
    // 22
    { hint: "This 3 needs a mine in every open cell around it.",
      set: [[21,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
