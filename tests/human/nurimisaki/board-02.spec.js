// Nurimisaki, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nurimisaki', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibnVyaW1pc2FraSIsImQiOnsiciI6NiwiYyI6NiwiZyI6Ii4uLjAuLjIuMC4uLi4uLi4uLi4uLi4uLi4uMy4zLjAuLi4uLiJ9fQ',
  steps: [
    // 1
    { hint: "Suppose C6 is a white cell.\nThen C4, B5 and D5 are shaded cells, since a circle has exactly one white neighbour.\nNow a rule is broken.\nThat is not possible, so C6 must be a shaded cell.",
      set: [[32,1]] },
    // 2
    { hint: "Suppose D6 is a white cell.\nThen D5 and E6 are white cells, since a white cell without a circle needs two white neighbours, and only these are left.\nNow a rule is broken at D5, E5, D6 and E6: No 2×2 block is all shaded.\nThat is not possible, so D6 must be a shaded cell.",
      set: [[33,1]] },
    // 3
    { hint: "Suppose C4 is a white cell.\nThen B5 and D5 are shaded cells, since a circle has exactly one white neighbour.\nThen B6 is a shaded cell, since a white cell without a circle needs two white neighbours. This one can not get them.\nThen A5 is a white cell, since a circle needs one white neighbour, and only this one is left.\nThen A4 is a white cell, since a white cell without a circle needs two white neighbours, and only these are left.\nThen A1 is a white cell, since the 2 can only see its white cells in one direction.\nThen A3 and B2 are shaded cells, since a circle has exactly one white neighbour.\nThen B1 and C1 are white cells, since a white cell without a circle needs two white neighbours, and only these are left.\nThen D2 is a shaded cell, since no 2×2 block is all white.\nThen E1 is a shaded cell, since a circle has exactly one white neighbour.\nThen C3 is a shaded cell, since a circle has exactly one white neighbour.\nThen F1 and B3 are shaded cells, since a white cell without a circle needs two white neighbours. This one can not get them.\nThen B4 is a white cell, since a white cell without a circle needs two white neighbours, and only these are left.\nNow a rule is broken.\nThat is not possible, so C4 must be a shaded cell.",
      set: [[20,1]] },
    // 4
    { hint: "Suppose B2 is a white cell.\nThen A1 and A3 are shaded cells, since a circle has exactly one white neighbour.\nThen C1, C3 and D2 are shaded cells, since a circle has exactly one white neighbour.\nThen E1 is a white cell, since a circle needs one white neighbour, and only this one is left.\nThen B1 is a shaded cell, since a white cell without a circle needs two white neighbours. This one can not get them.\nNow a rule is broken.\nThat is not possible, so B2 must be a shaded cell.",
      set: [[7,1]] },
    // 5
    { hint: "Suppose F5 is a white cell.\nThen E4, E6 and D5 are shaded cells, since a circle has exactly one white neighbour.\nThen B5 is a white cell, since a circle needs one white neighbour, and only this one is left.\nThen D4 and F6 are shaded cells, since a white cell without a circle needs two white neighbours. This one can not get them.\nThen F4 and F3 are white cells, since a white cell without a circle needs two white neighbours, and only these are left.\nThen A5 is a white cell, since the 3 can only see its white cells in one direction.\nThen B6 is a shaded cell, since no 2×2 block is all white.\nNow a rule is broken.\nThat is not possible, so F5 must be a shaded cell.",
      set: [[29,1]] },
    // 6
    { hint: "A white cell without a circle needs two white neighbours. This one can not get them.",
      set: [[35,1]] },
    // 7
    { hint: "A white cell without a circle needs two white neighbours. This one can not get them.",
      set: [[34,1]] },
    // 8
    { hint: "Suppose E3 is a shaded cell.\nThen D5 is a white cell, since the 3 can only see its white cells in one direction.\nThen E4 is a shaded cell, since a circle has exactly one white neighbour.\nThen F4 is a shaded cell, since a white cell without a circle needs two white neighbours. This one can not get them.\nThen F3 is a white cell, since no 2×2 block is all shaded.\nNow a rule is broken.\nThat is not possible, so E3 must be a white cell.",
      set: [[16,2]] },
    // 9
    { hint: "Suppose F4 is a white cell.\nThen F3 and E4 are white cells, since a white cell without a circle needs two white neighbours, and only these are left.\nNow a rule is broken at E3, F3, E4 and F4: No 2×2 block is all shaded.\nThat is not possible, so F4 must be a shaded cell.",
      set: [[23,1]] },
    // 10
    { hint: "Suppose A5 is a shaded cell.\nThen B6 is a white cell, since a circle needs one white neighbour, and only this one is left.\nThen B5 is a white cell, since a white cell without a circle needs two white neighbours, and only these are left.\nThen D5 is a shaded cell, since a circle has exactly one white neighbour.\nThen E4 is a white cell, since a circle needs one white neighbour, and only this one is left.\nNow a rule is broken.\nThat is not possible, so A5 must be a white cell.",
      set: [[24,2]] },
    // 11
    { hint: "A circle has exactly one white neighbour.",
      set: [[31,1]] },
    // 12
    { hint: "Suppose A4 is a white cell.\nThen A1 is a white cell, since the 2 can only see its white cells in one direction.\nThen A3 is a shaded cell, since a circle has exactly one white neighbour.\nThen B1 and C1 are white cells, since a white cell without a circle needs two white neighbours, and only these are left.\nThen D2 is a shaded cell, since no 2×2 block is all white.\nThen E1 is a shaded cell, since a circle has exactly one white neighbour.\nThen C3 is a shaded cell, since a circle has exactly one white neighbour.\nThen F1 and B3 are shaded cells, since a white cell without a circle needs two white neighbours. This one can not get them.\nThen B4 is a white cell, since no 2×2 block is all shaded.\nThen B5 is a shaded cell, since no 2×2 block is all white.\nThen D5 is a white cell, since a circle needs one white neighbour, and only this one is left.\nThen E4 is a shaded cell, since a circle has exactly one white neighbour.\nNow a rule is broken.\nThat is not possible, so A4 must be a shaded cell.",
      set: [[18,1]] },
    // 13
    { hint: "A white cell without a circle needs two white neighbours, and only these are left.",
      set: [[25,2]] },
    // 14
    { hint: "A circle has exactly one white neighbour.",
      set: [[27,1]] },
    // 15
    { hint: "A circle needs one white neighbour, and only this one is left.",
      set: [[22,2]] },
    // 16
    { hint: "The 3 sees exactly 3 white cells, so its line stops here.",
      set: [[10,1]] },
    // 17
    { hint: "Suppose B4 is a shaded cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be a white cell.",
      set: [[19,2]] },
    // 18
    { hint: "A white cell without a circle needs two white neighbours, and only these are left.",
      set: [[13,2]] },
    // 19
    { hint: "Suppose E1 is a shaded cell.\nThen F1 is a shaded cell, since a white cell without a circle needs two white neighbours. This one can not get them.\nThen F2 is a white cell, since no 2×2 block is all shaded.\nNow a rule is broken.\nThat is not possible, so E1 must be a white cell.",
      set: [[4,2]] },
    // 20
    { hint: "A circle has exactly one white neighbour.",
      set: [[9,1],[2,1]] },
    // 21
    { hint: "A circle needs one white neighbour, and only this one is left.",
      set: [[14,2]] },
    // 22
    { hint: "A white cell without a circle needs two white neighbours. This one can not get them.",
      set: [[1,1]] },
    // 23
    { hint: "A white cell without a circle needs two white neighbours. This one can not get them.",
      set: [[0,1]] },
    // 24
    { hint: "A circle needs one white neighbour, and only this one is left.",
      set: [[12,2]] },
    // 25
    { hint: "A white cell without a circle needs two white neighbours, and only these are left.",
      set: [[5,2]] },
    // 26
    { hint: "A white cell without a circle needs two white neighbours, and only these are left.",
      set: [[11,2]] },
    // 27
    { hint: "A white cell without a circle needs two white neighbours, and only these are left.",
      set: [[17,2]] },
    // 28
    { hint: "Suppose D3 is a shaded cell.\nThen D4 is a shaded cell, since a white cell without a circle needs two white neighbours. This one can not get them.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be a white cell.",
      set: [[15,2]] },
    // 29
    { hint: "No 2×2 block is all white.",
      set: [[21,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
