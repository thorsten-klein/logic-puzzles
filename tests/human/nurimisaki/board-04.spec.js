// Nurimisaki, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nurimisaki', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibnVyaW1pc2FraSIsImQiOnsiciI6NywiYyI6NywiZyI6Ii4uLi4uLi4uMC4wLjAuLi4uLi4uLi4uLi4uLi4zLi4wLi4uLi4uLi4uLjAuLjIuMy4ifX0',
  steps: [
    // 1
    { hint: "The 2 can only see its white cells in one direction.",
      set: [[44,2]] },
    // 2
    { hint: "A circle has exactly one white neighbour.",
      set: [[38,1],[46,1]] },
    // 3
    { hint: "The 2 sees exactly 2 white cells, so its line stops here.",
      set: [[43,1]] },
    // 4
    { hint: "A circle needs one white neighbour, and only this one is left.",
      set: [[35,2]] },
    // 5
    { hint: "A circle has exactly one white neighbour.",
      set: [[21,1],[29,1]] },
    // 6
    { hint: "A white cell without a circle needs two white neighbours, and only these are left.",
      set: [[37,2]] },
    // 7
    { hint: "The 3 can only see its white cells in one direction.",
      set: [[40,2],[33,2]] },
    // 8
    { hint: "A circle has exactly one white neighbour.",
      set: [[48,1]] },
    // 9
    { hint: "The 3 sees exactly 3 white cells, so its line stops here.",
      set: [[26,1]] },
    // 10
    { hint: "Suppose C5 is a shaded cell.\nThen B6 is a white cell, since a white cell without a circle needs two white neighbours, and only these are left.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C5 must be a white cell.",
      set: [[30,2]] },
    // 11
    { hint: "A circle has exactly one white neighbour.",
      set: [[24,1],[32,1]] },
    // 12
    { hint: "A white cell without a circle needs two white neighbours. This one can not get them.",
      set: [[25,1]] },
    // 13
    { hint: "A white cell without a circle needs two white neighbours, and only these are left.",
      set: [[34,2]] },
    // 14
    { hint: "No 2×2 block is all white.",
      set: [[41,1]] },
    // 15
    { hint: "A white cell without a circle needs two white neighbours, and only these are left.",
      set: [[27,2]] },
    // 16
    { hint: "A white cell without a circle needs two white neighbours, and only these are left.",
      set: [[20,2]] },
    // 17
    { hint: "A white cell without a circle needs two white neighbours. This one can not get them.",
      set: [[39,1]] },
    // 18
    { hint: "Suppose B6 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B6 must be a white cell.",
      set: [[36,2]] },
    // 19
    { hint: "Suppose C4 is a shaded cell.\nThen B4 is a shaded cell, since a white cell without a circle needs two white neighbours. This one can not get them.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be a white cell.",
      set: [[23,2]] },
    // 20
    { hint: "Suppose A1 is a white cell.\nThen A2 and B1 are white cells, since a white cell without a circle needs two white neighbours, and only these are left.\nNow a rule is broken at A1, B1, A2 and B2: No 2×2 block is all shaded.\nThat is not possible, so A1 must be a shaded cell.",
      set: [[0,1]] },
    // 21
    { hint: "Suppose G1 is a white cell.\nThen G2 and F1 are white cells, since a white cell without a circle needs two white neighbours, and only these are left.\nNow a rule is broken at F1, G1, F2 and G2: No 2×2 block is all shaded.\nThat is not possible, so G1 must be a shaded cell.",
      set: [[6,1]] },
    // 22
    { hint: "Suppose A3 is a white cell.\nThen A2 and B3 are white cells, since a white cell without a circle needs two white neighbours, and only these are left.\nNow a rule is broken at A2, B2, A3 and B3: No 2×2 block is all shaded.\nThat is not possible, so A3 must be a shaded cell.",
      set: [[14,1]] },
    // 23
    { hint: "A white cell without a circle needs two white neighbours. This one can not get them.",
      set: [[7,1]] },
    // 24
    { hint: "Suppose B3 is a shaded cell.\nThen B4 is a white cell, since no 2×2 block is all shaded.\nNow a rule is broken.\nThat is not possible, so B3 must be a white cell.",
      set: [[15,2]] },
    // 25
    { hint: "A circle has exactly one white neighbour.",
      set: [[1,1],[9,1]] },
    // 26
    { hint: "A white cell without a circle needs two white neighbours. This one can not get them.",
      set: [[2,1]] },
    // 27
    { hint: "Suppose C3 is a shaded cell.\nThen B4 is a white cell, since a white cell without a circle needs two white neighbours, and only these are left.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a white cell.",
      set: [[16,2]] },
    // 28
    { hint: "No 2×2 block is all white.",
      set: [[22,1]] },
    // 29
    { hint: "Suppose D3 is a shaded cell.\nThen E3 is a white cell, since no 2×2 block is all shaded.\nThen E2 and F3 are white cells, since a white cell without a circle needs two white neighbours, and only these are left.\nNow a rule is broken at E2, F2, E3 and F3: No 2×2 block is all shaded.\nThat is not possible, so D3 must be a white cell.",
      set: [[17,2]] },
    // 30
    { hint: "A circle has exactly one white neighbour.",
      set: [[3,1],[11,1]] },
    // 31
    { hint: "A white cell without a circle needs two white neighbours. This one can not get them.",
      set: [[4,1]] },
    // 32
    { hint: "A white cell without a circle needs two white neighbours. This one can not get them.",
      set: [[5,1]] },
    // 33
    { hint: "Suppose G2 is a white cell.\nThen F3 is a shaded cell, since no 2×2 block is all white.\nThen E3 is a white cell, since no 2×2 block is all shaded.\nNow a rule is broken.\nThat is not possible, so G2 must be a shaded cell.",
      set: [[13,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
