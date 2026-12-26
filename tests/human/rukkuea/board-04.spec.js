// Rukkuea, board 04 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('rukkuea', 4, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoicnVra3VlYSIsImQiOnsiciI6OCwiYyI6OCwiZyI6IjAuLi4xLjEuLi4wLjEuMS4wLi4uLi4xLi4uMS4uLjIuLjEuLjEuLjEuMi4uLjMuLjEuMi4uLi4wMTExLjMuLjEifX0',
  steps: [
    // 1
    { hint: "This 0 already has its shaded cells.",
      set: [[0,2],[8,2],[1,2]] },
    // 2
    { hint: "This 0 already has its shaded cells.",
      set: [[10,2],[2,2],[18,2],[9,2],[11,2]] },
    // 3
    { hint: "This 0 already has its shaded cells.",
      set: [[16,2],[24,2],[17,2]] },
    // 4
    { hint: "This 0 already has its shaded cells.",
      set: [[55,2],[47,2],[63,2],[54,2]] },
    // 5
    { hint: "This 1 needs more shaded cells in its plus shape.",
      set: [[62,1]] },
    // 6
    { hint: "Suppose D8 is a white cell.\nThen E8, E7 and F8 are shaded cells, since this 3 needs more shaded cells in its plus shape.\nNow the shaded area at E7 can not become a square. So D8 is a shaded cell.",
      set: [[59,1]] },
    // 7
    { hint: "This 1 already has its shaded cells.",
      set: [[58,2],[50,2],[57,2]] },
    // 8
    { hint: "Suppose A6 is a shaded cell.\nThen A7, A8 and B7 are white cells, since this 1 already has its shaded cells.\nNow a rule is broken at A8: This 1 needs more shaded cells in its plus shape. So A6 is a white cell.",
      set: [[40,2]] },
    // 9
    { hint: "Suppose A7 is a shaded cell.\nThen A8 and B7 are white cells, since this 1 already has its shaded cells.\nNow a rule is broken at B8: This 1 needs more shaded cells in its plus shape. So A7 is a white cell.",
      set: [[48,2]] },
    // 10
    { hint: "This 1 needs more shaded cells in its plus shape.",
      set: [[56,1]] },
    // 11
    { hint: "This 1 already has its shaded cells.",
      set: [[49,2]] },
    // 12
    { hint: "This 2 needs more shaded cells in its plus shape.",
      set: [[42,1],[51,1]] },
    // 13
    { hint: "Shaded areas are squares. This cell would make an L shape.",
      set: [[43,2]] },
    // 14
    { hint: "Suppose B4 is a shaded cell.\nThen B5, B6, A5 and C5 are white cells, since this 1 already has its shaded cells.\nNow a rule is broken at B6: This 2 needs more shaded cells in its plus shape. So B4 is a white cell.",
      set: [[25,2]] },
    // 15
    { hint: "Suppose A5 is a shaded cell.\nThen B5, B6 and C5 are white cells, since this 1 already has its shaded cells.\nNow a rule is broken at B6: This 2 needs more shaded cells in its plus shape. So A5 is a white cell.",
      set: [[32,2]] },
    // 16
    { hint: "Suppose C5 is a shaded cell.\nThen B5 and B6 are white cells, since this 1 already has its shaded cells.\nNow a rule is broken at B6: This 2 needs more shaded cells in its plus shape. So C5 is a white cell.",
      set: [[34,2]] },
    // 17
    { hint: "Suppose B5 is a white cell.\nThen B6 is a shaded cell, since this 1 needs more shaded cells in its plus shape.\nNow the shaded area at B6 can not become a square. So B5 is a shaded cell.",
      set: [[33,1]] },
    // 18
    { hint: "This 1 already has its shaded cells.",
      set: [[41,2]] },
    // 19
    { hint: "Suppose C4 is a shaded cell.\nThen D4 is a white cell, since this 1 already has its shaded cells.\nNow the square at C4 sees another square of the same size. So C4 is a white cell.",
      set: [[26,2]] },
    // 20
    { hint: "This 1 needs more shaded cells in its plus shape.",
      set: [[27,1]] },
    // 21
    { hint: "Suppose E5 is a shaded cell.\nThen E4, E6, D5 and F5 are white cells, since this 1 already has its shaded cells.\nNow the square at B5 sees another square of the same size. So E5 is a white cell.",
      set: [[36,2]] },
    // 22
    { hint: "Suppose E7 is a white cell.\nThen E8 and F8 are shaded cells, since this 3 needs more shaded cells in its plus shape.\nNow the shaded cells at D7, D8 and E8 can not become a square. So E7 is a shaded cell.",
      set: [[52,1]] },
    // 23
    { hint: "Shaded areas are squares. This cell would make an L shape.",
      set: [[44,2]] },
    // 24
    { hint: "Shaded areas are squares. Three shaded cells in a 2×2 block need the fourth.",
      set: [[60,1]] },
    // 25
    { hint: "This 3 already has its shaded cells.",
      set: [[61,2]] },
    // 26
    { hint: "Shaded areas are squares. This cell would make an L shape.",
      set: [[53,2]] },
    // 27
    { hint: "This 3 needs more shaded cells in its plus shape.",
      set: [[45,1],[37,1],[46,1]] },
    // 28
    { hint: "This 1 already has its shaded cells.",
      set: [[28,2],[35,2]] },
    // 29
    { hint: "Shaded areas are squares. Three shaded cells in a 2×2 block need the fourth.",
      set: [[38,1]] },
    // 30
    { hint: "This 1 already has its shaded cells.",
      set: [[39,2],[31,2]] },
    // 31
    { hint: "Suppose D3 is a shaded cell.\nThen E3 is a white cell, since shaded areas are squares. This cell would make an L shape.\nNow the shaded area at D3 can not become a square. So D3 is a white cell.",
      set: [[19,2]] },
    // 32
    { hint: "Suppose D1 is a shaded cell.\nThen E1, E2 and F1 are white cells, since this 1 already has its shaded cells.\nNow the square at D1 sees another square of the same size. So D1 is a white cell.",
      set: [[3,2]] },
    // 33
    { hint: "Suppose F4 is a shaded cell.\nThen G4 and G3 are white cells, since this 2 already has its shaded cells.\nNow the shaded cells at F4, F5 and G5 can not become a square. So F4 is a white cell.",
      set: [[29,2]] },
    // 34
    { hint: "Shaded areas are squares. This cell would make an L shape.",
      set: [[30,2]] },
    // 35
    { hint: "This 2 needs more shaded cells in its plus shape.",
      set: [[22,1]] },
    // 36
    { hint: "This 1 already has its shaded cells.",
      set: [[14,2],[6,2],[13,2],[15,2]] },
    // 37
    { hint: "This 1 already has its shaded cells.",
      set: [[21,2],[23,2]] },
    // 38
    { hint: "Suppose E3 is a shaded cell.\nThen E2 and E1 are white cells, since this 1 already has its shaded cells.\nNow the square at E3 sees another square of the same size. So E3 is a white cell.",
      set: [[20,2]] },
    // 39
    { hint: "Suppose F1 is a shaded cell.\nThen E1 and E2 are white cells, since this 1 already has its shaded cells.\nNow a rule is broken at E2: This 1 needs more shaded cells in its plus shape. So F1 is a white cell.",
      set: [[5,2]] },
    // 40
    { hint: "This 1 needs more shaded cells in its plus shape.",
      set: [[7,1]] },
    // 41
    { hint: "Suppose E1 is a shaded cell.\nThen E2 is a white cell, since this 1 already has its shaded cells.\nNow the square at E1 sees another square of the same size. So E1 is a white cell.",
      set: [[4,2]] },
    // 42
    { hint: "This 1 needs more shaded cells in its plus shape.",
      set: [[12,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
