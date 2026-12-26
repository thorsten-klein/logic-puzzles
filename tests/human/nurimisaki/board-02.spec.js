// Nurimisaki, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nurimisaki', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibnVyaW1pc2FraSIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjAuLi4yLi4uLi4uLi4uLi4uLjAuMy4uLi40Li4uLi4uNC4uLiJ9fQ',
  steps: [
    // 1
    { hint: "Suppose A6 is a white cell.\nThen A5 and B6 are white cells, since a white cell without a circle needs two white neighbours, and only these are left.\nNow a rule is broken at A5, B5, A6 and B6: No 2×2 block is all white. So A6 is a shaded cell.",
      set: [[30,1]] },
    // 2
    { hint: "Suppose A5 is a white cell.\nThen B4, B6 and C5 are shaded cells, since a circle has exactly one white neighbour.\nNow the 4 at B5 can not see exactly 4 white cells. So A5 is a shaded cell.",
      set: [[24,1]] },
    // 3
    { hint: "Suppose B6 is a white cell.\nThen B4 and C5 are shaded cells, since a circle has exactly one white neighbour.\nNow the 4 at B5 can not see exactly 4 white cells. So B6 is a shaded cell.",
      set: [[31,1]] },
    // 4
    { hint: "Suppose C3 is a white cell.\nThen C5, B4 and D4 are shaded cells, since a circle has exactly one white neighbour.\nNow a rule is broken at B5: A circle needs one white neighbour, and only this one is left. So C3 is a shaded cell.",
      set: [[14,1]] },
    // 5
    { hint: "The 4 can only see its white cells in one direction.",
      set: [[33,2],[34,2],[35,2]] },
    // 6
    { hint: "A circle has exactly one white neighbour.",
      set: [[26,1]] },
    // 7
    { hint: "A circle needs one white neighbour, and only this one is left.",
      set: [[19,2]] },
    // 8
    { hint: "A circle has exactly one white neighbour.",
      set: [[12,1]] },
    // 9
    { hint: "A circle has exactly one white neighbour.",
      set: [[21,1]] },
    // 10
    { hint: "A white cell without a circle needs two white neighbours, and only these are left.",
      set: [[29,2]] },
    // 11
    { hint: "No 2×2 block is all white.",
      set: [[28,1]] },
    // 12
    { hint: "A white cell without a circle needs two white neighbours. This one can not get them.",
      set: [[27,1]] },
    // 13
    { hint: "No 2×2 block is all shaded.",
      set: [[22,2]] },
    // 14
    { hint: "A white cell without a circle needs two white neighbours, and only these are left.",
      set: [[16,2],[23,2]] },
    // 15
    { hint: "No 2×2 block is all white.",
      set: [[17,1]] },
    // 16
    { hint: "The 4 can only see its white cells in one direction.",
      set: [[13,2],[7,2]] },
    // 17
    { hint: "The 4 sees exactly 4 white cells, so its line stops here.",
      set: [[1,1]] },
    // 18
    { hint: "A circle needs one white neighbour, and only this one is left.",
      set: [[6,2]] },
    // 19
    { hint: "Suppose C2 is a shaded cell.\nNow A1 and E1 can no longer connect. So C2 is a white cell.",
      set: [[8,2]] },
    // 20
    { hint: "Suppose F1 is a white cell.\nThen E2 and D1 are shaded cells, since a circle has exactly one white neighbour.\nNow A1 and E1 can no longer connect. So F1 is a shaded cell.",
      set: [[5,1]] },
    // 21
    { hint: "A white cell without a circle needs two white neighbours. This one can not get them.",
      set: [[11,1]] },
    // 22
    { hint: "The 2 can only see its white cells in one direction.",
      set: [[3,2]] },
    // 23
    { hint: "A circle has exactly one white neighbour.",
      set: [[10,1]] },
    // 24
    { hint: "A white cell without a circle needs two white neighbours, and only these are left.",
      set: [[15,2]] },
    // 25
    { hint: "A white cell without a circle needs two white neighbours, and only these are left.",
      set: [[9,2]] },
    // 26
    { hint: "No 2×2 block is all white.",
      set: [[2,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
