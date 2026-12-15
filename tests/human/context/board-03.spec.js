// Context, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('context', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiY29udGV4dCIsImQiOnsiciI6OCwiYyI6OCwiZyI6IjEuLi4uLi4wLi4wMi4uMTEwLi4uLi4uLi4uLi4uLjAyMS4xLi4xMS4wLjEuLi4uLjIuLjIuLi4yLi4uLjIuLi4ifX0',
  steps: [
    // 1
    { hint: "Suppose C1 is a shaded cell.\nThen B1, D1 and C2 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so C1 must be a white cell.",
      set: [[2,2]] },
    // 2
    { hint: "Suppose G1 is a shaded cell.\nThen F1, H1 and G2 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so G1 must be a white cell.",
      set: [[6,2]] },
    // 3
    { hint: "Suppose H2 is a shaded cell.\nThen H1, G2 and H3 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so H2 must be a white cell.",
      set: [[15,2]] },
    // 4
    { hint: "Suppose A4 is a shaded cell.\nThen A3, B4 and A5 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so A4 must be a white cell.",
      set: [[24,2]] },
    // 5
    { hint: "Suppose A5 is a shaded cell.\nThen B5 and A6 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so A5 must be a white cell.",
      set: [[32,2]] },
    // 6
    { hint: "Suppose H4 is a shaded cell.\nThen H3, G4 and H5 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so H4 must be a white cell.",
      set: [[31,2]] },
    // 7
    { hint: "Suppose A2 is a shaded cell.\nThen A1, B2 and A3 are white cells, since shaded cells must never touch by a side.\nThen B1 is a white cell, since this white 1 needs exactly 1 shaded side neighbour.\nNow a rule is broken.\nThat is not possible, so A2 must be a white cell.",
      set: [[8,2]] },
    // 8
    { hint: "Suppose A1 is a shaded cell.\nThen B1 is a white cell, since shaded cells must never touch by a side.\nThen B2 is a shaded cell, since this shaded 1 needs exactly 1 shaded corner neighbour.\nThen C2 and B3 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so A1 must be a white cell.",
      set: [[0,2]] },
    // 9
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[1,1]] },
    // 10
    { hint: "Shaded cells must never touch by a side.",
      set: [[9,2]] },
    // 11
    { hint: "As a shaded cell this 0 could not be right, so it is white.",
      set: [[10,2]] },
    // 12
    { hint: "This white 0 needs exactly 0 shaded side neighbours.",
      set: [[18,2],[11,2]] },
    // 13
    { hint: "Suppose B3 is a shaded cell.\nThen A3 and B4 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so B3 must be a white cell.",
      set: [[17,2]] },
    // 14
    { hint: "Suppose E1 is a shaded cell.\nThen D1, F1 and E2 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so E1 must be a white cell.",
      set: [[4,2]] },
    // 15
    { hint: "Suppose E3 is a shaded cell.\nThen E2, D3, F3 and E4 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so E3 must be a white cell.",
      set: [[20,2]] },
    // 16
    { hint: "Suppose F4 is a shaded cell.\nThen F3, E4, G4 and F5 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so F4 must be a white cell.",
      set: [[29,2]] },
    // 17
    { hint: "Suppose G5 is a shaded cell.\nThen G4, F5, H5 and G6 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so G5 must be a white cell.",
      set: [[38,2]] },
    // 18
    { hint: "Suppose H3 is a white cell.\nThen H5 and G4 are shaded cells, since this white 2 needs exactly 2 shaded side neighbours.\nThen G3 and H6 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so H3 must be a shaded cell.",
      set: [[23,1]] },
    // 19
    { hint: "Shaded cells must never touch by a side.",
      set: [[22,2]] },
    // 20
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[7,2],[14,2]] },
    // 21
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[13,1]] },
    // 22
    { hint: "Shaded cells must never touch by a side.",
      set: [[5,2]] },
    // 23
    { hint: "Shaded cells must never touch by a side.",
      set: [[12,2]] },
    // 24
    { hint: "Shaded cells must never touch by a side.",
      set: [[21,2]] },
    // 25
    { hint: "This white 2 needs exactly 2 shaded side neighbours.",
      set: [[3,1],[19,1]] },
    // 26
    { hint: "Shaded cells must never touch by a side.",
      set: [[27,2]] },
    // 27
    { hint: "As a shaded cell this 0 could not be right, so it is white.",
      set: [[30,2]] },
    // 28
    { hint: "This white 2 needs exactly 2 shaded side neighbours.",
      set: [[39,1]] },
    // 29
    { hint: "Shaded cells must never touch by a side.",
      set: [[47,2]] },
    // 30
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[46,2],[37,2]] },
    // 31
    { hint: "As a shaded cell this 2 could not be right, so it is white.",
      set: [[55,2]] },
    // 32
    { hint: "This white 2 needs exactly 2 shaded side neighbours.",
      set: [[63,1],[54,1]] },
    // 33
    { hint: "Shaded cells must never touch by a side.",
      set: [[53,2]] },
    // 34
    { hint: "Shaded cells must never touch by a side.",
      set: [[62,2]] },
    // 35
    { hint: "As a shaded cell this 2 could not be right, so it is white.",
      set: [[60,2]] },
    // 36
    { hint: "Suppose F8 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F8 must be a white cell.",
      set: [[61,2]] },
    // 37
    { hint: "This white 2 needs exactly 2 shaded side neighbours.",
      set: [[52,1],[59,1]] },
    // 38
    { hint: "Shaded cells must never touch by a side.",
      set: [[44,2]] },
    // 39
    { hint: "Shaded cells must never touch by a side.",
      set: [[51,2]] },
    // 40
    { hint: "Shaded cells must never touch by a side.",
      set: [[58,2]] },
    // 41
    { hint: "This white 2 needs exactly 2 shaded side neighbours.",
      set: [[43,2],[50,2]] },
    // 42
    { hint: "Suppose E5 is a white cell.\nThen F6 is a shaded cell, since this white 1 needs exactly 1 shaded side neighbour.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be a shaded cell.",
      set: [[36,1]] },
    // 43
    { hint: "Shaded cells must never touch by a side.",
      set: [[28,2]] },
    // 44
    { hint: "Shaded cells must never touch by a side.",
      set: [[35,2]] },
    // 45
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[45,2]] },
    // 46
    { hint: "Suppose B6 is a shaded cell.\nThen B5, A6, C6 and B7 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so B6 must be a white cell.",
      set: [[41,2]] },
    // 47
    { hint: "As a shaded cell this 2 could not be right, so it is white.",
      set: [[48,2]] },
    // 48
    { hint: "Suppose B8 is a shaded cell.\nThen B7 and A8 are white cells, since shaded cells must never touch by a side.\nNow a rule is broken.\nThat is not possible, so B8 must be a white cell.",
      set: [[57,2]] },
    // 49
    { hint: "Suppose A8 is a white cell.\nThen A6 and B7 are shaded cells, since this white 2 needs exactly 2 shaded side neighbours.\nThen B5 is a white cell, since this white 1 needs exactly 1 shaded side neighbour.\nNow a rule is broken.\nThat is not possible, so A8 must be a shaded cell.",
      set: [[56,1]] },
    // 50
    { hint: "Suppose B5 is a shaded cell.\nThen B4 and C5 are white cells, since shaded cells must never touch by a side.\nThen A6 is a white cell, since this white 1 needs exactly 1 shaded side neighbour.\nThen C4 and C6 are white cells, since this white 1 needs exactly 1 shaded side neighbour.\nNow a rule is broken.\nThat is not possible, so B5 must be a white cell.",
      set: [[33,2]] },
    // 51
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[40,1]] },
    // 52
    { hint: "This shaded 0 needs exactly 0 shaded corner neighbours.",
      set: [[49,2]] },
    // 53
    { hint: "As a shaded cell this 1 could not be right, so it is white.",
      set: [[42,2]] },
    // 54
    { hint: "This white 1 needs exactly 1 shaded side neighbour.",
      set: [[34,1]] },
    // 55
    { hint: "Shaded cells must never touch by a side.",
      set: [[26,2]] },
    // 56
    { hint: "This shaded 1 needs exactly 1 shaded corner neighbour.",
      set: [[25,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
