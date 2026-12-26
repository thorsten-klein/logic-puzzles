// Nurimisaki, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nurimisaki', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibnVyaW1pc2FraSIsImQiOnsiciI6NywiYyI6NywiZyI6Ii4yLi4uLi4wLi4wLjAuLi4uLi4uLi4uLi4uLi4uNi4uLi4wLi4uLi4uLjAuLi4uMi4ifX0',
  steps: [
    // 1
    { hint: "The 6 can only see its white cells in one direction.",
      set: [[30,2],[31,2],[32,2],[33,2]] },
    // 2
    { hint: "A circle has exactly one white neighbour.",
      set: [[22,1],[36,1],[28,1]] },
    // 3
    { hint: "A circle has exactly one white neighbour.",
      set: [[27,1],[41,1]] },
    // 4
    { hint: "A white cell without a circle needs two white neighbours. This one can not get them.",
      set: [[21,1]] },
    // 5
    { hint: "A white cell without a circle needs two white neighbours. This one can not get them.",
      set: [[35,1]] },
    // 6
    { hint: "A circle needs one white neighbour, and only this one is left.",
      set: [[43,2]] },
    // 7
    { hint: "A white cell without a circle needs two white neighbours, and only these are left.",
      set: [[44,2]] },
    // 8
    { hint: "A white cell without a circle needs two white neighbours. This one can not get them.",
      set: [[48,1]] },
    // 9
    { hint: "The 2 can only see its white cells in one direction.",
      set: [[46,2]] },
    // 10
    { hint: "A circle has exactly one white neighbour.",
      set: [[40,1]] },
    // 11
    { hint: "The 2 sees exactly 2 white cells, so its line stops here.",
      set: [[45,1]] },
    // 12
    { hint: "A white cell without a circle needs two white neighbours, and only these are left.",
      set: [[37,2]] },
    // 13
    { hint: "No 2×2 block is all white.",
      set: [[38,1]] },
    // 14
    { hint: "A white cell without a circle needs two white neighbours, and only these are left.",
      set: [[39,2]] },
    // 15
    { hint: "Suppose G1 is a white cell.\nThen G2 and F1 are white cells, since a white cell without a circle needs two white neighbours, and only these are left.\nNow a rule is broken at F1, G1, F2 and G2: No 2×2 block is all white. So G1 is a shaded cell.",
      set: [[6,1]] },
    // 16
    { hint: "Suppose G2 is a white cell.\nThen F1, F3 and E2 are shaded cells, since a circle has exactly one white neighbour.\nNow B1 and F2 can no longer connect. So G2 is a shaded cell.",
      set: [[13,1]] },
    // 17
    { hint: "A white cell without a circle needs two white neighbours. This one can not get them.",
      set: [[20,1]] },
    // 18
    { hint: "Suppose B3 is a shaded cell.\nThen A3 is a white cell, since no 2×2 block is all shaded.\nNow A3 has no circle, but it can not get two white neighbours. So B3 is a white cell.",
      set: [[15,2]] },
    // 19
    { hint: "Suppose A1 is a white cell.\nThen A3 and B2 are shaded cells, since a circle has exactly one white neighbour.\nNow B3 has no circle, but it can not get two white neighbours. So A1 is a shaded cell.",
      set: [[0,1]] },
    // 20
    { hint: "The 2 can only see its white cells in one direction.",
      set: [[2,2]] },
    // 21
    { hint: "A circle has exactly one white neighbour.",
      set: [[8,1]] },
    // 22
    { hint: "A circle needs one white neighbour, and only this one is left.",
      set: [[14,2]] },
    // 23
    { hint: "A white cell without a circle needs two white neighbours, and only these are left.",
      set: [[16,2]] },
    // 24
    { hint: "The 2 sees exactly 2 white cells, so its line stops here.",
      set: [[3,1]] },
    // 25
    { hint: "A white cell without a circle needs two white neighbours, and only these are left.",
      set: [[9,2]] },
    // 26
    { hint: "No 2×2 block is all white.",
      set: [[17,1]] },
    // 27
    { hint: "A circle has exactly one white neighbour.",
      set: [[11,1]] },
    // 28
    { hint: "A white cell without a circle needs two white neighbours. This one can not get them.",
      set: [[4,1]] },
    // 29
    { hint: "A white cell without a circle needs two white neighbours. This one can not get them.",
      set: [[5,1]] },
    // 30
    { hint: "A circle needs one white neighbour, and only this one is left.",
      set: [[19,2]] },
    // 31
    { hint: "Suppose C4 is a shaded cell.\nNow B1 and F2 can no longer connect. So C4 is a white cell.",
      set: [[23,2]] },
    // 32
    { hint: "No 2×2 block is all white.",
      set: [[24,1]] },
    // 33
    { hint: "Suppose E4 is a shaded cell.\nThen E3 is a white cell, since no 2×2 block is all shaded.\nNow E3 has no circle, but it can not get two white neighbours. So E4 is a white cell.",
      set: [[25,2]] },
    // 34
    { hint: "No 2×2 block is all white.",
      set: [[26,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
