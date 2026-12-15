// Nurimisaki, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nurimisaki', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibnVyaW1pc2FraSIsImQiOnsiciI6NywiYyI6NywiZyI6Ii4uLjMuLi4uLi4uLjAuLi4uLjMuMC4uLi4uLi4uLi4uLi4uLi4wLi4uLi4uLi41LjMifX0',
  steps: [
    // 1
    { hint: "Suppose G1 is a white cell.\nThen G2 and F1 are white cells, since a white cell without a circle needs two white neighbours, and only these are left.\nNow a rule is broken at F1, G1, F2 and G2: No 2×2 block is all shaded.\nThat is not possible, so G1 must be a shaded cell.",
      set: [[6,1]] },
    // 2
    { hint: "Suppose G6 is a shaded cell.\nThen F7 is a white cell, since a circle needs one white neighbour, and only this one is left.\nThen E6 and D7 are shaded cells, since a circle has exactly one white neighbour.\nNow a rule is broken.\nThat is not possible, so G6 must be a white cell.",
      set: [[41,2]] },
    // 3
    { hint: "A circle has exactly one white neighbour.",
      set: [[47,1]] },
    // 4
    { hint: "The 3 can only see its white cells in one direction.",
      set: [[34,2]] },
    // 5
    { hint: "The 3 sees exactly 3 white cells, so its line stops here.",
      set: [[27,1]] },
    // 6
    { hint: "A white cell without a circle needs two white neighbours, and only these are left.",
      set: [[33,2]] },
    // 7
    { hint: "No 2×2 block is all white.",
      set: [[40,1]] },
    // 8
    { hint: "Suppose F1 is a white cell.\nThen F3, E2 and G2 are shaded cells, since a circle has exactly one white neighbour.\nNow a rule is broken at G3: A circle needs one white neighbour, and only this one is left.\nThat is not possible, so F1 must be a shaded cell.",
      set: [[5,1]] },
    // 9
    { hint: "Suppose E1 is a white cell.\nThen D2 and C1 are shaded cells, since a circle has exactly one white neighbour.\nThen E2 is a white cell, since a white cell without a circle needs two white neighbours, and only these are left.\nThen F3 is a shaded cell, since no 2×2 block is all white.\nThen G2 is a shaded cell, since a circle has exactly one white neighbour.\nThen E4 and D3 are shaded cells, since a circle has exactly one white neighbour.\nNow a rule is broken at G3: A circle needs one white neighbour, and only this one is left.\nThat is not possible, so E1 must be a shaded cell.",
      set: [[4,1]] },
    // 10
    { hint: "Suppose G2 is a white cell.\nThen F3 is a shaded cell, since no 2×2 block is all white.\nThen E2 is a shaded cell, since a circle has exactly one white neighbour.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G2 must be a shaded cell.",
      set: [[13,1]] },
    // 11
    { hint: "A circle needs one white neighbour, and only this one is left.",
      set: [[19,2]] },
    // 12
    { hint: "No 2×2 block is all white.",
      set: [[11,1]] },
    // 13
    { hint: "A circle has exactly one white neighbour.",
      set: [[25,1],[17,1]] },
    // 14
    { hint: "The 3 can only see its white cells in one direction.",
      set: [[2,2],[1,2]] },
    // 15
    { hint: "A circle has exactly one white neighbour.",
      set: [[10,1]] },
    // 16
    { hint: "The 3 sees exactly 3 white cells, so its line stops here.",
      set: [[0,1]] },
    // 17
    { hint: "A white cell without a circle needs two white neighbours, and only these are left.",
      set: [[8,2]] },
    // 18
    { hint: "No 2×2 block is all white.",
      set: [[9,1]] },
    // 19
    { hint: "No 2×2 block is all shaded.",
      set: [[16,2]] },
    // 20
    { hint: "A white cell without a circle needs two white neighbours, and only these are left.",
      set: [[23,2],[15,2]] },
    // 21
    { hint: "No 2×2 block is all white.",
      set: [[22,1]] },
    // 22
    { hint: "The 5 can only see its white cells in one direction.",
      set: [[45,2],[44,2],[43,2],[42,2]] },
    // 23
    { hint: "No 2×2 block is all white.",
      set: [[36,1]] },
    // 24
    { hint: "No 2×2 block is all white.",
      set: [[38,1]] },
    // 25
    { hint: "A circle has exactly one white neighbour.",
      set: [[30,1]] },
    // 26
    { hint: "A circle has exactly one white neighbour.",
      set: [[39,1]] },
    // 27
    { hint: "A white cell without a circle needs two white neighbours, and only these are left.",
      set: [[24,2]] },
    // 28
    { hint: "A white cell without a circle needs two white neighbours, and only these are left.",
      set: [[31,2]] },
    // 29
    { hint: "A white cell without a circle needs two white neighbours. This one can not get them.",
      set: [[29,1]] },
    // 30
    { hint: "A white cell without a circle needs two white neighbours, and only these are left.",
      set: [[32,2]] },
    // 31
    { hint: "A white cell without a circle needs two white neighbours, and only these are left.",
      set: [[35,2]] },
    // 32
    { hint: "A white cell without a circle needs two white neighbours, and only these are left.",
      set: [[28,2]] },
    // 33
    { hint: "A white cell without a circle needs two white neighbours, and only these are left.",
      set: [[21,2]] },
    // 34
    { hint: "A white cell without a circle needs two white neighbours, and only these are left.",
      set: [[14,2]] },
    // 35
    { hint: "No 2×2 block is all white.",
      set: [[7,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
