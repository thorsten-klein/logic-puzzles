// Rukkuea, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('rukkuea', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoicnVra3VlYSIsImQiOnsiciI6OSwiYyI6OSwiZyI6Ii4uLjAuLjEuMTAuLi4uMC4uLi4uLi4uMC4xLi4uNS4uLi4uLi4uLi4uLi4xLi4uLjIuLjIuLjAuLi4uLi4uMy4uLi4xLi4uLjAuMy4uLi40LiJ9fQ',
  steps: [
    // 1
    { hint: "This 0 already has its shaded cells.",
      set: [[3,2],[12,2],[2,2],[4,2]] },
    // 2
    { hint: "This 0 already has its shaded cells.",
      set: [[9,2],[0,2],[18,2],[10,2]] },
    // 3
    { hint: "This 0 already has its shaded cells.",
      set: [[14,2],[5,2],[23,2],[13,2],[15,2]] },
    // 4
    { hint: "This 0 already has its shaded cells.",
      set: [[32,2],[22,2],[24,2]] },
    // 5
    { hint: "This 5 needs more shaded cells in its plus shape.",
      set: [[29,1],[20,1],[38,1],[28,1],[30,1]] },
    // 6
    { hint: "This 0 already has its shaded cells.",
      set: [[54,2],[45,2],[63,2],[55,2]] },
    // 7
    { hint: "This 0 already has its shaded cells.",
      set: [[72,2],[73,2]] },
    // 8
    { hint: "This 3 needs more shaded cells in its plus shape.",
      set: [[74,1],[65,1],[75,1]] },
    // 9
    { hint: "This 4 needs more shaded cells in its plus shape.",
      set: [[79,1],[70,1],[78,1],[80,1]] },
    // 10
    { hint: "Shaded areas are squares. Three shaded cells in a 2×2 block need the fourth.",
      set: [[19,1]] },
    // 11
    { hint: "Shaded areas are squares. This cell would make an L shape.",
      set: [[11,2]] },
    // 12
    { hint: "Shaded areas are squares. This cell would make an L shape.",
      set: [[27,2]] },
    // 13
    { hint: "Shaded areas are squares. Three shaded cells in a 2×2 block need the fourth.",
      set: [[21,1]] },
    // 14
    { hint: "Shaded areas are squares. This cell would make an L shape.",
      set: [[31,2]] },
    // 15
    { hint: "Shaded areas are squares. Three shaded cells in a 2×2 block need the fourth.",
      set: [[37,1]] },
    // 16
    { hint: "Shaded areas are squares. This cell would make an L shape.",
      set: [[36,2]] },
    // 17
    { hint: "Shaded areas are squares. Three shaded cells in a 2×2 block need the fourth.",
      set: [[39,1]] },
    // 18
    { hint: "Shaded areas are squares. This cell would make an L shape.",
      set: [[40,2]] },
    // 19
    { hint: "Shaded areas are squares. This cell would make an L shape.",
      set: [[64,2]] },
    // 20
    { hint: "Shaded areas are squares. Three shaded cells in a 2×2 block need the fourth.",
      set: [[66,1]] },
    // 21
    { hint: "This 1 already has its shaded cells.",
      set: [[67,2],[58,2],[76,2],[68,2]] },
    // 22
    { hint: "Shaded areas are squares. Three shaded cells in a 2×2 block need the fourth.",
      set: [[69,1]] },
    // 23
    { hint: "Shaded areas are squares. This cell would make an L shape.",
      set: [[77,2]] },
    // 24
    { hint: "Shaded areas are squares. Three shaded cells in a 2×2 block need the fourth.",
      set: [[71,1]] },
    // 25
    { hint: "Suppose C6 is a shaded cell.\nThen D6, D7 and E6 are white cells, since this 2 already has its shaded cells.\nNow the shaded area at B3 can not become a square. So C6 is a white cell.",
      set: [[47,2]] },
    // 26
    { hint: "Shaded areas are squares. This cell would make an L shape.",
      set: [[46,2]] },
    // 27
    { hint: "Shaded areas are squares. This cell would make an L shape.",
      set: [[48,2]] },
    // 28
    { hint: "Suppose C7 is a shaded cell.\nThen D7 is a shaded cell, since shaded areas are squares. Three shaded cells in a 2×2 block need the fourth.\nNow the shaded area at C7 can not become a square. So C7 is a white cell.",
      set: [[56,2]] },
    // 29
    { hint: "Shaded areas are squares. This cell would make an L shape.",
      set: [[57,2]] },
    // 30
    { hint: "This 2 needs more shaded cells in its plus shape.",
      set: [[49,1]] },
    // 31
    { hint: "Suppose H7 is a white cell.\nThen I7 and I6 are shaded cells, since this 3 needs more shaded cells in its plus shape.\nNow the shaded area at I6 can not become a square. So H7 is a shaded cell.",
      set: [[61,1]] },
    // 32
    { hint: "Shaded areas are squares. Three shaded cells in a 2×2 block need the fourth.",
      set: [[60,1]] },
    // 33
    { hint: "Shaded areas are squares. This cell would make an L shape.",
      set: [[59,2]] },
    // 34
    { hint: "Shaded areas are squares. Three shaded cells in a 2×2 block need the fourth.",
      set: [[62,1]] },
    // 35
    { hint: "This 3 already has its shaded cells.",
      set: [[53,2]] },
    // 36
    { hint: "Shaded areas are squares. This cell would make an L shape.",
      set: [[52,2]] },
    // 37
    { hint: "Shaded areas are squares. This cell would make an L shape.",
      set: [[51,2]] },
    // 38
    { hint: "Suppose F6 is a shaded cell.\nThen F5 is a white cell, since shaded areas are squares. This cell would make an L shape.\nNow the shaded area at E6 can not become a square. So F6 is a white cell.",
      set: [[50,2]] },
    // 39
    { hint: "This 2 needs more shaded cells in its plus shape.",
      set: [[42,1]] },
    // 40
    { hint: "This 1 already has its shaded cells.",
      set: [[43,2],[34,2],[44,2]] },
    // 41
    { hint: "Suppose G4 is a shaded cell.\nThen F5 is a white cell, since shaded areas are squares. This cell would make an L shape.\nNow the shaded area at G4 can not become a square. So G4 is a white cell.",
      set: [[33,2]] },
    // 42
    { hint: "Suppose F5 is a shaded cell.\nNow the shaded area at F5 can not become a square. So F5 is a white cell.",
      set: [[41,2]] },
    // 43
    { hint: "Suppose G1 is a shaded cell.\nThen H1 is a white cell, since this 1 already has its shaded cells.\nNow the square at G1 sees another square of the same size. So G1 is a white cell.",
      set: [[6,2]] },
    // 44
    { hint: "This 1 needs more shaded cells in its plus shape.",
      set: [[7,1]] },
    // 45
    { hint: "This 1 already has its shaded cells.",
      set: [[8,2],[17,2]] },
    // 46
    { hint: "Suppose H2 is a shaded cell.\nThen H3 and I3 are white cells, since this 1 already has its shaded cells.\nNow the shaded area at H1 can not become a square. So H2 is a white cell.",
      set: [[16,2]] },
    // 47
    { hint: "Suppose B1 is a shaded cell.\nNow the square at B1 sees another square of the same size. So B1 is a white cell.",
      set: [[1,2]] },
    // 48
    { hint: "Suppose H3 is a shaded cell.\nThen I3 is a white cell, since this 1 already has its shaded cells.\nNow the square at H1 sees another square of the same size. So H3 is a white cell.",
      set: [[25,2]] },
    // 49
    { hint: "This 1 needs more shaded cells in its plus shape.",
      set: [[26,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
