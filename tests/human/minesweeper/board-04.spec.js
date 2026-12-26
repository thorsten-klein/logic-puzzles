// Minesweeper, board 04 (size 12), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('minesweeper', 4, {
  size: 12,
  id: 'eyJ2IjoxLCJnIjoibWluZXN3ZWVwZXIiLCJkIjp7InIiOjEyLCJjIjoxMiwiZyI6Ii4xLi4xLi4xMC4xMS4uMy4uLi4uLi4uLjIuLi4uLjMyLjExLjIuLi4xMi4uLi4uLjEuMS4uMy4uMzQuLi4uMS4uMy4uLi4uMS4uMS4uMy4uLjMuLi4yLi4uLi4zLi4uMTEuMDEuMy4uMS4xMS4xMS4xLi4uLi4yLjExLi4uLi4xLi4zLi4uLi4yLjEuMS4zLiJ9fQ',
  steps: [
    // 1
    { hint: "A 0 has no mines around it. All cells around it are safe.",
      set: [[9,2],[19,2],[20,2],[21,2]] },
    // 2
    { hint: "A 0 has no mines around it. All cells around it are safe.",
      set: [[86,2],[87,2],[97,2],[111,2]] },
    // 3
    { hint: "Suppose B3 is a safe cell.\nThen B4 and B5 are mines, since this 2 needs a mine in every open cell around it.\nNow a rule is broken at B4 and B5: This 1 already has its mine. The other cells around it are safe. So B3 is a mine.",
      set: [[25,1]] },
    // 4
    { hint: "Suppose L3 is a mine.\nThen K2, L2, J4, K4 and L4 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nNow a rule is broken at J1, L1, J2, K2 and L2: This 1 needs a mine in every open cell around it. So L3 is a safe cell.",
      set: [[35,2]] },
    // 5
    { hint: "Suppose C4 is a mine.\nThen B4, D4, B5, D5, B6 and D6 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nNow a rule is broken at A3, B3, B4, A5 and B5: This 2 needs a mine in every open cell around it. So C4 is a safe cell.",
      set: [[38,2]] },
    // 6
    { hint: "Suppose D4 is a mine.\nThen B4, B5, D5, B6 and D6 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nNow a rule is broken at A3, B3, B4, A5 and B5: This 2 needs a mine in every open cell around it. So D4 is a safe cell.",
      set: [[39,2]] },
    // 7
    { hint: "Suppose J4 is a mine.\nThen K2, L2, K4 and L4 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nNow a rule is broken at J1, L1, J2, K2 and L2: This 1 needs a mine in every open cell around it. So J4 is a safe cell.",
      set: [[45,2]] },
    // 8
    { hint: "Suppose K4 is a mine.\nThen K2, L2 and L4 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nNow a rule is broken at J1, L1, J2, K2 and L2: This 1 needs a mine in every open cell around it. So K4 is a safe cell.",
      set: [[46,2]] },
    // 9
    { hint: "Suppose I4 is a safe cell.\nThen K5, I6, J6 and K6 are mines, since this 4 needs a mine in every open cell around it.\nNow a rule is broken at K5 and K6: This 1 already has its mine. The other cells around it are safe. So I4 is a mine.",
      set: [[44,1]] },
    // 10
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[22,2],[32,2]] },
    // 11
    { hint: "This 1 needs a mine in every open cell around it.",
      set: [[23,1]] },
    // 12
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[47,2]] },
    // 13
    { hint: "Suppose B5 is a mine.\nThen D5, B6, D6, B7 and D7 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nNow a rule is broken at B6, C6, D6, B7, D7, B8, C8 and D8: This 1 needs a mine in every open cell around it. So B5 is a safe cell.",
      set: [[49,2]] },
    // 14
    { hint: "This 2 needs a mine in every open cell around it.",
      set: [[37,1]] },
    // 15
    { hint: "This 2 already has its 2 mines. The other cells around it are safe.",
      set: [[12,2],[13,2]] },
    // 16
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[60,2],[61,2]] },
    // 17
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[51,2],[63,2]] },
    // 18
    { hint: "Suppose L5 is a mine.\nThen K5, K6, K7 and L7 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nNow a rule is broken at I4, J4, K4, I5, K5, I6, J6 and K6: This 4 needs a mine in every open cell around it. So L5 is a safe cell.",
      set: [[59,2]] },
    // 19
    { hint: "Suppose I6 is a safe cell.\nThen K5, J6 and K6 are mines, since this 4 needs a mine in every open cell around it.\nNow a rule is broken at K5 and K6: This 1 already has its mine. The other cells around it are safe. So I6 is a mine.",
      set: [[68,1]] },
    // 20
    { hint: "Suppose J6 is a safe cell.\nThen K5 and K6 are mines, since this 4 needs a mine in every open cell around it.\nNow a rule is broken at K5 and K6: This 1 already has its mine. The other cells around it are safe. So J6 is a mine.",
      set: [[69,1]] },
    // 21
    { hint: "This 3 already has its 3 mines. The other cells around it are safe.",
      set: [[43,2],[55,2],[67,2]] },
    // 22
    { hint: "Suppose F2 is a safe cell.\nThen G2, F3 and G4 are mines, since this 3 needs a mine in every open cell around it.\nNow a rule is broken at G2, G4 and I4: This 2 already has its 2 mines. The other cells around it are safe. So F2 is a mine.",
      set: [[17,1]] },
    // 23
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[3,2],[5,2],[15,2],[16,2]] },
    // 24
    { hint: "Suppose F3 is a safe cell.\nThen G2 and G4 are mines, since this 3 needs a mine in every open cell around it.\nNow a rule is broken at G2, G4 and I4: This 2 already has its 2 mines. The other cells around it are safe. So F3 is a mine.",
      set: [[29,1]] },
    // 25
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[27,2],[28,2],[52,2]] },
    // 26
    { hint: "This 3 needs a mine in every open cell around it.",
      set: [[2,1],[26,1]] },
    // 27
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[0,2]] },
    // 28
    { hint: "Suppose E6 is a safe cell.\nThen G4, G5 and G6 are mines, since this 3 needs a mine in every open cell around it.\nNow a rule is broken at F3, G4 and G5: This 2 already has its 2 mines. The other cells around it are safe. So E6 is a mine.",
      set: [[64,1]] },
    // 29
    { hint: "Suppose G6 is a safe cell.\nThen G4 and G5 are mines, since this 3 needs a mine in every open cell around it.\nNow a rule is broken at F3, G4 and G5: This 2 already has its 2 mines. The other cells around it are safe. So G6 is a mine.",
      set: [[66,1]] },
    // 30
    { hint: "Suppose K7 is a mine.\nThen K5, K6 and L7 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nNow a rule is broken at I4, J4, K4, I5, K5, I6, J6 and K6: This 4 needs a mine in every open cell around it. So K7 is a safe cell.",
      set: [[82,2]] },
    // 31
    { hint: "Suppose L7 is a mine.\nThen K5 and K6 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nNow a rule is broken at I4, J4, K4, I5, K5, I6, J6 and K6: This 4 needs a mine in every open cell around it. So L7 is a safe cell.",
      set: [[83,2]] },
    // 32
    { hint: "This 1 needs a mine in every open cell around it.",
      set: [[94,1]] },
    // 33
    { hint: "This 3 already has its 3 mines. The other cells around it are safe.",
      set: [[70,2],[80,2],[92,2],[93,2]] },
    // 34
    { hint: "This 4 needs a mine in every open cell around it.",
      set: [[58,1]] },
    // 35
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[105,2],[117,2],[119,2]] },
    // 36
    { hint: "This 2 needs a mine in every open cell around it.",
      set: [[129,1],[131,1]] },
    // 37
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[128,2],[139,2],[141,2]] },
    // 38
    { hint: "This 3 needs a mine in every open cell around it.",
      set: [[143,1]] },
    // 39
    { hint: "Suppose C11 is a mine.\nThen A10, A12, B12 and C12 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nNow a rule is broken at A10, B10, B11, A12 and B12: This 1 needs a mine in every open cell around it. So C11 is a safe cell.",
      set: [[122,2]] },
    // 40
    { hint: "This 1 needs a mine in every open cell around it.",
      set: [[108,1]] },
    // 41
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[84,2]] },
    // 42
    { hint: "This 2 needs a mine in every open cell around it.",
      set: [[72,1],[73,1]] },
    // 43
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[75,2]] },
    // 44
    { hint: "This 1 needs a mine in every open cell around it.",
      set: [[123,1]] },
    // 45
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[100,2],[113,2],[124,2],[125,2]] },
    // 46
    { hint: "This 1 needs a mine in every open cell around it.",
      set: [[88,1]] },
    // 47
    { hint: "This 3 already has its 3 mines. The other cells around it are safe.",
      set: [[76,2],[78,2],[89,2],[90,2]] },
    // 48
    { hint: "This 3 needs a mine in every open cell around it.",
      set: [[54,1]] },
    // 49
    { hint: "This 2 already has its 2 mines. The other cells around it are safe.",
      set: [[42,2]] },
    // 50
    { hint: "This 3 needs a mine in every open cell around it.",
      set: [[18,1]] },
    // 51
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[6,2]] },
    // 52
    { hint: "This 3 needs a mine in every open cell around it.",
      set: [[79,1],[102,1],[103,1]] },
    // 53
    { hint: "This 3 needs a mine in every open cell around it.",
      set: [[114,1]] },
    // 54
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[115,2],[116,2]] },
    // 55
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[132,2],[133,2]] },
    // 56
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[134,2]] },
    // 57
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[126,2]] },
    // 58
    { hint: "This 1 needs a mine in every open cell around it.",
      set: [[137,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
