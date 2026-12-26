// Minesweeper, board 02 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('minesweeper', 2, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibWluZXN3ZWVwZXIiLCJkIjp7InIiOjcsImMiOjcsImciOiIuMTEuLi4wLi4xLjEuLjEuLjIuLi4uLi4uMi4yMC4uLjExLi4uMS4xLi4wLjAuLjAuIn19',
  steps: [
    // 1
    { hint: "A 0 has no mines around it. All cells around it are safe.",
      set: [[5,2],[12,2],[13,2]] },
    // 2
    { hint: "A 0 has no mines around it. All cells around it are safe.",
      set: [[21,2],[22,2],[29,2],[35,2],[36,2]] },
    // 3
    { hint: "A 0 has no mines around it. All cells around it are safe.",
      set: [[43,2]] },
    // 4
    { hint: "A 0 has no mines around it. All cells around it are safe.",
      set: [[38,2],[45,2]] },
    // 5
    { hint: "A 0 has no mines around it. All cells around it are safe.",
      set: [[40,2],[41,2],[46,2],[48,2]] },
    // 6
    { hint: "This 1 needs a mine in every open cell around it.",
      set: [[31,1]] },
    // 7
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[24,2],[26,2]] },
    // 8
    { hint: "This 1 needs a mine in every open cell around it.",
      set: [[34,1]] },
    // 9
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[30,2]] },
    // 10
    { hint: "Suppose D1 is a mine.\nThen E1, D2, E3 and F3 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nNow a rule is broken at D3, E3, F3, D4, F4, D5, E5 and F5: This 2 needs a mine in every open cell around it. So D1 is a safe cell.",
      set: [[3,2]] },
    // 11
    { hint: "Suppose E1 is a mine.\nThen D2, E3 and F3 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nNow a rule is broken at D3, E3, F3, D4, F4, D5, E5 and F5: This 2 needs a mine in every open cell around it. So E1 is a safe cell.",
      set: [[4,2]] },
    // 12
    { hint: "Suppose D2 is a mine.\nThen E3 and F3 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nNow a rule is broken at D3, E3, F3, D4, F4, D5, E5 and F5: This 2 needs a mine in every open cell around it. So D2 is a safe cell.",
      set: [[10,2]] },
    // 13
    { hint: "This 1 needs a mine in every open cell around it.",
      set: [[8,1]] },
    // 14
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[0,2],[7,2]] },
    // 15
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[15,2],[16,2]] },
    // 16
    { hint: "This 2 needs a mine in every open cell around it.",
      set: [[18,1],[23,1]] },
    // 17
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[19,2]] },
    // 18
    { hint: "This 2 needs a mine in every open cell around it.",
      set: [[20,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
