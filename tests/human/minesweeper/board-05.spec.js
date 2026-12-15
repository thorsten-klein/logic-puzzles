// Minesweeper, board 05 (size 14), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('minesweeper', 5, {
  size: 14,
  id: 'eyJ2IjoxLCJnIjoibWluZXN3ZWVwZXIiLCJkIjp7InIiOjE0LCJjIjoxNCwiZyI6Ii4xLi4uMTMuLi4wLi4wMS4uMS4uMy4yLi4uLjEuLjEuLi4uLjIwLi4xLi4uLjIuLi4uLjEuMC4uLjIuLjAwLi4uMS4uLi4uLjIuLi4xLi4uLi4uMC4uNS4uLjIuLi4xLi4uMi4uLi4xLi4xLi4uLi4yLi4uLi4uMy4yLi4xLi4uLjAuMi4uLi4uMTEwLjEuLi4xLi4uLjAuLi4xMS4uLi4xMC4uMS4uLi4uLjIuLjEuLjIuLjAuLjAwLjIuLjEuLi4uLi4ifX0',
  steps: [
    // 1
    { hint: "This 3 needs a mine in every open cell around it.",
      set: [[7,1],[19,1],[21,1]] },
    // 2
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[4,2],[18,2]] },
    // 3
    { hint: "A 0 has no mines around it. All cells around it are safe.",
      set: [[9,2],[11,2],[23,2],[24,2],[25,2]] },
    // 4
    { hint: "A 0 has no mines around it. All cells around it are safe.",
      set: [[12,2],[26,2]] },
    // 5
    { hint: "This 3 already has its 3 mines. The other cells around it are safe.",
      set: [[33,2],[34,2],[35,2]] },
    // 6
    { hint: "This 2 already has its 2 mines. The other cells around it are safe.",
      set: [[8,2]] },
    // 7
    { hint: "This 1 needs a mine in every open cell around it.",
      set: [[41,1]] },
    // 8
    { hint: "A 0 has no mines around it. All cells around it are safe.",
      set: [[38,2],[50,2],[52,2]] },
    // 9
    { hint: "This 2 needs a mine in every open cell around it.",
      set: [[49,1]] },
    // 10
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[39,2],[54,2],[55,2]] },
    // 11
    { hint: "A 0 has no mines around it. All cells around it are safe.",
      set: [[66,2],[67,2],[68,2]] },
    // 12
    { hint: "This 1 needs a mine in every open cell around it.",
      set: [[64,1]] },
    // 13
    { hint: "A 0 has no mines around it. All cells around it are safe.",
      set: [[46,2],[47,2],[59,2],[73,2],[74,2],[75,2]] },
    // 14
    { hint: "A 0 has no mines around it. All cells around it are safe.",
      set: [[48,2],[62,2]] },
    // 15
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[78,2],[79,2],[80,2]] },
    // 16
    { hint: "A 0 has no mines around it. All cells around it are safe.",
      set: [[69,2],[82,2],[96,2],[97,2]] },
    // 17
    { hint: "A 0 has no mines around it. All cells around it are safe.",
      set: [[114,2],[115,2],[116,2],[128,2],[130,2],[142,2],[143,2],[144,2]] },
    // 18
    { hint: "A 0 has no mines around it. All cells around it are safe.",
      set: [[125,2],[152,2],[153,2]] },
    // 19
    { hint: "A 0 has no mines around it. All cells around it are safe.",
      set: [[135,2],[136,2],[149,2],[151,2],[163,2],[165,2]] },
    // 20
    { hint: "This 1 needs a mine in every open cell around it.",
      set: [[123,1]] },
    // 21
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[109,2],[110,2],[111,2]] },
    // 22
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[122,2]] },
    // 23
    { hint: "A 0 has no mines around it. All cells around it are safe.",
      set: [[146,2],[147,2],[148,2],[162,2],[175,2],[176,2]] },
    // 24
    { hint: "A 0 has no mines around it. All cells around it are safe.",
      set: [[166,2],[167,2],[179,2],[181,2],[193,2],[194,2],[195,2]] },
    // 25
    { hint: "This 1 needs a mine in every open cell around it.",
      set: [[178,1]] },
    // 26
    { hint: "A 0 has no mines around it. All cells around it are safe.",
      set: [[168,2],[169,2],[170,2],[182,2]] },
    // 27
    { hint: "This 1 needs a mine in every open cell around it.",
      set: [[140,1]] },
    // 28
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[126,2],[127,2],[156,2]] },
    // 29
    { hint: "This 2 needs a mine in every open cell around it.",
      set: [[99,1],[113,1]] },
    // 30
    { hint: "This 2 already has its 2 mines. The other cells around it are safe.",
      set: [[84,2],[85,2]] },
    // 31
    { hint: "This 5 needs a mine in every open cell around it.",
      set: [[71,1],[87,1],[100,1],[101,1]] },
    // 32
    { hint: "This 2 already has its 2 mines. The other cells around it are safe.",
      set: [[58,2]] },
    // 33
    { hint: "A 0 has no mines around it. All cells around it are safe.",
      set: [[185,2]] },
    // 34
    { hint: "Suppose C4 is a safe cell.\nThen D3 and E3 are mines, since this 2 needs a mine in every open cell around it.\nNow a rule is broken at C1, D1, E1, C2, E2, C3, D3 and E3: This 1 already has its mine. The other cells around it are safe.\nThat is not possible, so C4 must be a mine.",
      set: [[44,1]] },
    // 35
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[15,2],[16,2],[29,2],[31,2],[43,2]] },
    // 36
    { hint: "This 2 needs a mine in every open cell around it.",
      set: [[32,1]] },
    // 37
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[2,2],[3,2]] },
    // 38
    { hint: "This 1 needs a mine in every open cell around it.",
      set: [[0,1]] },
    // 39
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[28,2]] },
    // 40
    { hint: "This 2 already has its 2 mines. The other cells around it are safe.",
      set: [[42,2],[56,2],[70,2]] },
    // 41
    { hint: "Suppose G10 is a safe cell.\nThen F9 and G9 are mines, since this 2 needs a mine in every open cell around it.\nNow a rule is broken at E7, F7, G7, E8, G8, E9, F9 and G9: This 1 already has its mine. The other cells around it are safe.\nThat is not possible, so G10 must be a mine.",
      set: [[132,1]] },
    // 42
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[158,2],[159,2]] },
    // 43
    { hint: "This 1 needs a mine in every open cell around it.",
      set: [[173,1]] },
    // 44
    { hint: "This 2 needs a mine in every open cell around it.",
      set: [[157,1],[172,1]] },
    // 45
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[187,2],[188,2]] },
    // 46
    { hint: "This 1 needs a mine in every open cell around it.",
      set: [[190,1]] },
    // 47
    { hint: "This 2 already has its 2 mines. The other cells around it are safe.",
      set: [[191,2],[192,2]] },
    // 48
    { hint: "Suppose E7 is a mine.\nThen F7, E8, G8, F9 and G9 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nNow a rule is broken at E9, F9, G9, E10, G10, E11, F11 and G11: This 2 already has its 2 mines. The other cells around it are safe.\nThat is not possible, so E7 must be a safe cell.",
      set: [[88,2]] },
    // 49
    { hint: "Suppose E8 is a mine.\nThen F7, G8, F9 and G9 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nNow a rule is broken at E9, F9, G9, E10, G10, E11, F11 and G11: This 2 already has its 2 mines. The other cells around it are safe.\nThat is not possible, so E8 must be a safe cell.",
      set: [[102,2]] },
    // 50
    { hint: "Suppose G8 is a mine.\nThen F7, F9 and G9 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nNow a rule is broken at E9, F9, G9, E10, G10, E11, F11 and G11: This 2 already has its 2 mines. The other cells around it are safe.\nThat is not possible, so G8 must be a safe cell.",
      set: [[104,2]] },
    // 51
    { hint: "Suppose H5 is a mine.\nThen H6, F7 and H7 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nNow a rule is broken at F6, G6, H6, F7, H7, F8, G8 and H8: This 2 already has its 2 mines. The other cells around it are safe.\nThat is not possible, so H5 must be a safe cell.",
      set: [[63,2]] },
    // 52
    { hint: "Suppose H7 is a mine.\nThen H6 and F7 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nThen H8 is a mine, since this 2 needs a mine in every open cell around it.\nNow a rule is broken at H7, I7, J7, H8, J8, H9, I9 and J9: This 1 already has its mine. The other cells around it are safe.\nThat is not possible, so H7 must be a safe cell.",
      set: [[91,2]] },
    // 53
    { hint: "Suppose H8 is a safe cell.\nThen H6 and F7 are mines, since this 2 needs a mine in every open cell around it.\nThen F9 and G9 are safe cells, since this 1 already has its mine. The other cells around it are safe.\nNow a rule is broken at E9, F9, G9, E10, G10, E11, F11 and G11: This 2 already has its 2 mines. The other cells around it are safe.\nThat is not possible, so H8 must be a mine.",
      set: [[105,1]] },
    // 54
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[92,2],[93,2],[107,2],[120,2]] },
    // 55
    { hint: "This 2 needs a mine in every open cell around it.",
      set: [[108,1],[134,1]] },
    // 56
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[81,2],[95,2]] },
    // 57
    { hint: "This 3 already has its 3 mines. The other cells around it are safe.",
      set: [[118,2],[133,2]] },
    // 58
    { hint: "This 2 needs a mine in every open cell around it.",
      set: [[117,1]] },
    // 59
    { hint: "This 1 already has its mine. The other cells around it are safe.",
      set: [[89,2]] },
    // 60
    { hint: "This 1 needs a mine in every open cell around it.",
      set: [[77,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
