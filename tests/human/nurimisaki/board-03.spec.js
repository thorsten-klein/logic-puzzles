// Nurimisaki, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nurimisaki', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibnVyaW1pc2FraSIsImQiOnsiciI6NiwiYyI6NiwiZyI6Ii4uLi4uLi4uLi4uLjAuLjQuLi4uLi4uNC4uLi4uLi4yLi4uMyJ9fQ',
  steps: [
    // 1
    { hint: "Suppose D2 is a white cell.\nThen D4, C3 and E3 are shaded cells, since a circle has exactly one white neighbour.\nNow a rule is broken.\nThat is not possible, so D2 must be a shaded cell.",
      set: [[9,1]] },
    // 2
    { hint: "Suppose E3 is a white cell.\nThen D4 and C3 are shaded cells, since a circle has exactly one white neighbour.\nNow a rule is broken.\nThat is not possible, so E3 must be a shaded cell.",
      set: [[16,1]] },
    // 3
    { hint: "Suppose F5 is a white cell.\nThen F3 and E4 are shaded cells, since a circle has exactly one white neighbour.\nThen E6 is a shaded cell, since a circle has exactly one white neighbour.\nNow a rule is broken.\nThat is not possible, so F5 must be a shaded cell.",
      set: [[29,1]] },
    // 4
    { hint: "A circle needs one white neighbour, and only this one is left.",
      set: [[34,2]] },
    // 5
    { hint: "The 3 can only see its white cells in one direction.",
      set: [[33,2]] },
    // 6
    { hint: "The 3 sees exactly 3 white cells, so its line stops here.",
      set: [[32,1]] },
    // 7
    { hint: "A white cell without a circle needs two white neighbours, and only these are left.",
      set: [[27,2]] },
    // 8
    { hint: "No 2×2 block is all white.",
      set: [[28,1]] },
    // 9
    { hint: "Suppose F3 is a shaded cell.\nThen E4 is a white cell, since a circle needs one white neighbour, and only this one is left.\nThen D4 is a white cell, since a white cell without a circle needs two white neighbours, and only these are left.\nThen C3 is a shaded cell, since a circle has exactly one white neighbour.\nThen C4 is a white cell, since the 4 can only see its white cells in one direction.\nThen C5 is a shaded cell, since no 2×2 block is all white.\nNow a rule is broken.\nThat is not possible, so F3 must be a white cell.",
      set: [[17,2]] },
    // 10
    { hint: "A circle has exactly one white neighbour.",
      set: [[22,1]] },
    // 11
    { hint: "A white cell without a circle needs two white neighbours, and only these are left.",
      set: [[11,2]] },
    // 12
    { hint: "The 4 can only see its white cells in one direction.",
      set: [[5,2]] },
    // 13
    { hint: "A white cell without a circle needs two white neighbours, and only these are left.",
      set: [[4,2]] },
    // 14
    { hint: "No 2×2 block is all white.",
      set: [[10,1]] },
    // 15
    { hint: "A white cell without a circle needs two white neighbours, and only these are left.",
      set: [[3,2]] },
    // 16
    { hint: "A white cell without a circle needs two white neighbours, and only these are left.",
      set: [[2,2]] },
    // 17
    { hint: "Suppose A2 is a white cell.\nThen A4 and B3 are shaded cells, since a circle has exactly one white neighbour.\nThen D4 is a white cell, since the 4 can only see its white cells in one direction.\nThen C3 is a shaded cell, since a circle has exactly one white neighbour.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be a shaded cell.",
      set: [[6,1]] },
    // 18
    { hint: "A white cell without a circle needs two white neighbours. This one can not get them.",
      set: [[0,1]] },
    // 19
    { hint: "Suppose B2 is a shaded cell.\nThen B1 is a white cell, since no 2×2 block is all shaded.\nNow a rule is broken.\nThat is not possible, so B2 must be a white cell.",
      set: [[7,2]] },
    // 20
    { hint: "Suppose B3 is a shaded cell.\nThen A4 is a white cell, since a circle needs one white neighbour, and only this one is left.\nThen B1 and C2 are white cells, since a white cell without a circle needs two white neighbours, and only these are left.\nNow a rule is broken at B1, C1, B2 and C2: No 2×2 block is all shaded.\nThat is not possible, so B3 must be a white cell.",
      set: [[13,2]] },
    // 21
    { hint: "A circle has exactly one white neighbour.",
      set: [[18,1]] },
    // 22
    { hint: "Suppose A5 is a white cell.\nThen A6 and B5 are white cells, since a white cell without a circle needs two white neighbours, and only these are left.\nNow a rule is broken at A5, B5, A6 and B6: No 2×2 block is all shaded.\nThat is not possible, so A5 must be a shaded cell.",
      set: [[24,1]] },
    // 23
    { hint: "A white cell without a circle needs two white neighbours. This one can not get them.",
      set: [[30,1]] },
    // 24
    { hint: "A circle needs one white neighbour, and only this one is left.",
      set: [[25,2]] },
    // 25
    { hint: "The 2 sees exactly 2 white cells, so its line stops here.",
      set: [[19,1]] },
    // 26
    { hint: "A white cell without a circle needs two white neighbours, and only these are left.",
      set: [[26,2]] },
    // 27
    { hint: "Suppose C3 is a shaded cell.\nThen D4 is a white cell, since a circle needs one white neighbour, and only this one is left.\nThen C4 is a shaded cell, since no 2×2 block is all white.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be a white cell.",
      set: [[14,2]] },
    // 28
    { hint: "No 2×2 block is all white.",
      set: [[8,1]] },
    // 29
    { hint: "A circle has exactly one white neighbour.",
      set: [[21,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
