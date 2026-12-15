// Nurimisaki, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nurimisaki', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibnVyaW1pc2FraSIsImQiOnsiciI6NSwiYyI6NSwiZyI6Ii4uLi4uLi4uLi4uLi4uLi4uMi40Mi4uLi4ifX0',
  steps: [
    // 1
    { hint: "Suppose E5 is a white cell.\nThen E3 and D4 are shaded cells, since a circle has exactly one white neighbour.\nThen D5 and C5 are white cells, since a white cell without a circle needs two white neighbours, and only these are left.\nThen C3 and B4 are shaded cells, since a circle has exactly one white neighbour.\nThen D3 is a shaded cell, since a white cell without a circle needs two white neighbours. This one can not get them.\nNow a rule is broken.\nThat is not possible, so E5 must be a shaded cell.",
      set: [[24,1]] },
    // 2
    { hint: "Suppose D5 is a white cell.\nThen D4 and C5 are white cells, since a white cell without a circle needs two white neighbours, and only these are left.\nNow a rule is broken at C4, D4, C5 and D5: No 2×2 block is all shaded.\nThat is not possible, so D5 must be a shaded cell.",
      set: [[23,1]] },
    // 3
    { hint: "Suppose E1 is a shaded cell.\nThen D4 and B4 are white cells, since the 4 can only see its white cells in one direction.\nNow a rule is broken at C4: A circle needs one white neighbour, and only this one is left.\nThat is not possible, so E1 must be a white cell.",
      set: [[4,2]] },
    // 4
    { hint: "A white cell without a circle needs two white neighbours, and only these are left.",
      set: [[9,2],[3,2]] },
    // 5
    { hint: "No 2×2 block is all white.",
      set: [[8,1]] },
    // 6
    { hint: "A white cell without a circle needs two white neighbours, and only these are left.",
      set: [[2,2]] },
    // 7
    { hint: "A white cell without a circle needs two white neighbours, and only these are left.",
      set: [[14,2]] },
    // 8
    { hint: "A circle has exactly one white neighbour.",
      set: [[18,1]] },
    // 9
    { hint: "Suppose C3 is a white cell.\nThen C5 and B4 are shaded cells, since a circle has exactly one white neighbour.\nThen B5 is a shaded cell, since a white cell without a circle needs two white neighbours. This one can not get them.\nThen A4 is a white cell, since a circle needs one white neighbour, and only this one is left.\nThen A3 is a white cell, since a white cell without a circle needs two white neighbours, and only these are left.\nThen C2 is a shaded cell, since the 2 sees exactly 2 white cells, so its line stops here.\nThen B1 is a white cell, since a white cell without a circle needs two white neighbours, and only these are left.\nNow a rule is broken.\nThat is not possible, so C3 must be a shaded cell.",
      set: [[12,1]] },
    // 10
    { hint: "A white cell without a circle needs two white neighbours. This one can not get them.",
      set: [[13,1]] },
    // 11
    { hint: "No 2×2 block is all shaded.",
      set: [[7,2]] },
    // 12
    { hint: "A white cell without a circle needs two white neighbours, and only these are left.",
      set: [[6,2]] },
    // 13
    { hint: "No 2×2 block is all white.",
      set: [[1,1]] },
    // 14
    { hint: "A white cell without a circle needs two white neighbours. This one can not get them.",
      set: [[0,1]] },
    // 15
    { hint: "Suppose A4 is a white cell.\nThen B5 is a shaded cell, since a circle has exactly one white neighbour.\nThen C5 is a shaded cell, since a white cell without a circle needs two white neighbours. This one can not get them.\nThen B4 is a white cell, since a circle needs one white neighbour, and only this one is left.\nNow a rule is broken.\nThat is not possible, so A4 must be a shaded cell.",
      set: [[15,1]] },
    // 16
    { hint: "A circle needs one white neighbour, and only this one is left.",
      set: [[21,2]] },
    // 17
    { hint: "The 2 sees exactly 2 white cells, so its line stops here.",
      set: [[22,1]] },
    // 18
    { hint: "A circle needs one white neighbour, and only this one is left.",
      set: [[16,2]] },
    // 19
    { hint: "Suppose A2 is a white cell.\nThen A3 is a white cell, since a white cell without a circle needs two white neighbours, and only these are left.\nThen B3 is a shaded cell, since no 2×2 block is all white.\nNow a rule is broken.\nThat is not possible, so A2 must be a shaded cell.",
      set: [[5,1]] },
    // 20
    { hint: "A white cell without a circle needs two white neighbours, and only these are left.",
      set: [[11,2]] },
    // 21
    { hint: "A white cell without a circle needs two white neighbours. This one can not get them.",
      set: [[10,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
