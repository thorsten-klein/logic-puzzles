// Nurimisaki, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('nurimisaki', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibnVyaW1pc2FraSIsImQiOnsiciI6NSwiYyI6NSwiZyI6Ii4uNS4uMC4uMC4uLi4uLi4uLi4uLi41LjAifX0',
  steps: [
    // 1
    { hint: "The 5 can only see its white cells in one direction.",
      set: [[7,2],[12,2],[17,2]] },
    // 2
    { hint: "No 2×2 block is all white.",
      set: [[3,1]] },
    // 3
    { hint: "No 2×2 block is all white.",
      set: [[13,1]] },
    // 4
    { hint: "A circle has exactly one white neighbour.",
      set: [[1,1]] },
    // 5
    { hint: "A circle has exactly one white neighbour.",
      set: [[9,1]] },
    // 6
    { hint: "A circle has exactly one white neighbour.",
      set: [[21,1],[23,1]] },
    // 7
    { hint: "A circle needs one white neighbour, and only this one is left.",
      set: [[19,2]] },
    // 8
    { hint: "A white cell without a circle needs two white neighbours. This one can not get them.",
      set: [[0,1]] },
    // 9
    { hint: "A white cell without a circle needs two white neighbours. This one can not get them.",
      set: [[4,1]] },
    // 10
    { hint: "A white cell without a circle needs two white neighbours. This one can not get them.",
      set: [[14,1]] },
    // 11
    { hint: "A white cell without a circle needs two white neighbours, and only these are left.",
      set: [[18,2]] },
    // 12
    { hint: "A white cell without a circle needs two white neighbours. This one can not get them.",
      set: [[20,1]] },
    // 13
    { hint: "Suppose B4 is a shaded cell.\nThen A4 is a white cell, since no 2×2 block is all shaded.\nNow A4 has no circle, but it can not get two white neighbours. So B4 is a white cell.",
      set: [[16,2]] },
    // 14
    { hint: "No 2×2 block is all white.",
      set: [[11,1]] },
    // 15
    { hint: "A white cell without a circle needs two white neighbours, and only these are left.",
      set: [[15,2]] },
    // 16
    { hint: "A white cell without a circle needs two white neighbours, and only these are left.",
      set: [[10,2]] },
    // 17
    { hint: "A circle has exactly one white neighbour.",
      set: [[6,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
