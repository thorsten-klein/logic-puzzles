// Minesweeper, board 03 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('minesweeper', 3, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoibWluZXN3ZWVwZXIiLCJkIjp7InIiOjEwLCJjIjoxMCwiZyI6Ii4uMS4zLi4uLi4uMC4uLjMuLjAuLi4uMi4uLi4uLi4uLjEuLi4uLjAzLi4xLi4xLi4uMjMuLjEuLjEuMS4uMy4uNDIuLi4yLi4uLi4uLi4uLi4uMS4uLjIyLi4xLi4wMi4uMi4ifX0',
  steps: [
    // 1
    { hint: "A 0 has no mines around it. All cells around it are safe.",
      set: [[0,2],[1,2],[10,2],[12,2],[20,2],[21,2],[22,2]] },
    // 2
    { hint: "A 0 has no mines around it. All cells around it are safe.",
      set: [[7,2],[8,2],[9,2],[17,2],[19,2],[27,2],[28,2],[29,2]] },
    // 3
    { hint: "A 0 has no mines around it. All cells around it are safe.",
      set: [[38,2],[48,2],[49,2]] },
    // 4
    { hint: "This 3 needs a mine in every open cell around it.",
      set: [[30,1],[31,1],[41,1]] },
    // 5
    { hint: "A 0 has no mines around it. All cells around it are safe.",
      set: [[84,2],[85,2],[93,2]] },
    // 6
    { hint: "This 2 needs a mine in every open cell around it.",
      set: [[86,1],[96,1]] },
    // 7
    { hint: "This 2 already has its 2 mines. The other cells around it are safe.",
      set: [[76,2],[77,2],[78,2],[97,2]] },
    // 8
    { hint: "This 2 needs a mine in every open cell around it.",
      set: [[89,1],[99,1]] },
    // 9
    { hint: "This 2 already has its 2 mines. The other cells around it are safe.",
      set: [[79,2]] },
    // 10
    { hint: "Suppose F1 is a safe cell.\nThen D1, D2 and E2 are mines, since this 3 needs a mine in every open cell around it.\nNow a rule is broken at D1 and D2: This 1 already has its mine. The other cells around it are safe. So F1 is a mine.",
      set: [[5,1]] },
    // 11
    { hint: "Suppose E2 is a safe cell.\nThen D1 and D2 are mines, since this 3 needs a mine in every open cell around it.\nNow a rule is broken at D1 and D2: This 1 already has its mine. The other cells around it are safe. So E2 is a mine.",
      set: [[14,1]] },
    // 12
    { hint: "Suppose F4 is a mine.\nThen G4, H4, F5, H5, F6 and G6 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nNow a rule is broken at E6, F6, G6, E7, G7, E8, F8 and G8: This 4 needs a mine in every open cell around it. So F4 is a safe cell.",
      set: [[35,2]] },
    // 13
    { hint: "Suppose G4 is a mine.\nThen H4, F5, H5, F6 and G6 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nNow a rule is broken at E6, F6, G6, E7, G7, E8, F8 and G8: This 4 needs a mine in every open cell around it. So G4 is a safe cell.",
      set: [[36,2]] },
    // 14
    { hint: "Suppose H4 is a mine.\nThen F5, H5, F6 and G6 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nNow a rule is broken at E6, F6, G6, E7, G7, E8, F8 and G8: This 4 needs a mine in every open cell around it. So H4 is a safe cell.",
      set: [[37,2]] },
    // 15
    { hint: "Suppose E5 is a mine.\nThen F5, D6, F6, D7 and E7 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nNow a rule is broken at E6, F6, G6, E7, G7, E8, F8 and G8: This 4 needs a mine in every open cell around it. So E5 is a safe cell.",
      set: [[44,2]] },
    // 16
    { hint: "Suppose F5 is a mine.\nThen H5, F6 and G6 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nNow a rule is broken at E6, F6, G6, E7, G7, E8, F8 and G8: This 4 needs a mine in every open cell around it. So F5 is a safe cell.",
      set: [[45,2]] },
    // 17
    { hint: "Suppose H5 is a mine.\nThen F6 and G6 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nNow a rule is broken at E6, F6, G6, E7, G7, E8, F8 and G8: This 4 needs a mine in every open cell around it. So H5 is a safe cell.",
      set: [[47,2]] },
    // 18
    { hint: "Suppose D6 is a mine.\nThen F6, D7 and E7 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nNow a rule is broken at E6, F6, G6, E7, G7, E8, F8 and G8: This 4 needs a mine in every open cell around it. So D6 is a safe cell.",
      set: [[53,2]] },
    // 19
    { hint: "Suppose G6 is a safe cell.\nThen F6, E7, E8 and F8 are mines, since this 4 needs a mine in every open cell around it.\nNow a rule is broken at F6 and E7: This 1 already has its mine. The other cells around it are safe. So G6 is a mine.",
      set: [[56,1]] },
    // 20
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[55,2]] },
    // 21
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[58,2],[67,2],[68,2]] },
    // 22
    { hint: "This 1 needs a mine in every open cell around it.",
      set: [[69,1]] },
    // 23
    { hint: "This 4 needs a mine in every open cell around it.",
      set: [[64,1],[74,1],[75,1]] },
    // 24
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[63,2]] },
    // 25
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[72,2],[73,2],[82,2],[92,2]] },
    // 26
    { hint: "This 3 needs a mine in every open cell around it.",
      set: [[52,1],[61,1],[71,1]] },
    // 27
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[32,2],[34,2],[42,2]] },
    // 28
    { hint: "This 1 needs a mine in every open cell around it.",
      set: [[24,1]] },
    // 29
    { hint: "This 3 already has its 3 mines. The other cells around it are safe.",
      set: [[6,2],[16,2],[25,2],[26,2]] },
    // 30
    { hint: "This 2 already has its 2 mines. The other cells around it are safe.",
      set: [[13,2]] },
    // 31
    { hint: "This 1 needs a mine in every open cell around it.",
      set: [[3,1]] },
    // 32
    { hint: "This 2 already has its 2 mines. The other cells around it are safe.",
      set: [[60,2]] },
    // 33
    { hint: "This 2 already has its 2 mines. The other cells around it are safe.",
      set: [[80,2],[81,2]] },
    // 34
    { hint: "This 1 needs a mine in every open cell around it.",
      set: [[90,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
