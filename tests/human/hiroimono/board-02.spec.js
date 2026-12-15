// Hiroimono, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hiroimono', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiaGlyb2ltb25vIiwiZCI6eyJuIjo2LCJzIjoiMTAxMTAwMDAwMDAwMDAwMDAxMTAwMDAxMTAwMDEwMTAwMDEwIn19',
  steps: [
    // 1
    { hint: "No simple step is left. The trip starts at this stone.",
      set: [[17,1]] },
    // 2
    { hint: "From F3 the only stone in sight is F4. So stone 2 is F4.",
      set: [[23,2]] },
    // 3
    { hint: "From F4 the only stone in sight is A4. So stone 3 is A4.",
      set: [[18,3]] },
    // 4
    { hint: "Suppose stone 4 is A1. From there the only stone in sight is C1 (right). From there the only stone in sight is D1 (right). Then no stone is in sight from D1, but 4 stones are left.\nSo stone 4 is A5.",
      set: [[24,4]] },
    // 5
    { hint: "Suppose stone 5 is A6. From there the only stone in sight is E6 (right). From there the only stone in sight is E5 (up). Then no stone is in sight from E5, but 3 stones are left.\nSo stone 5 is E5.",
      set: [[28,5]] },
    // 6
    { hint: "From E5 the only stone in sight is E6. So stone 6 is E6.",
      set: [[34,6]] },
    // 7
    { hint: "From E6 the only stone in sight is A6. So stone 7 is A6.",
      set: [[30,7]] },
    // 8
    { hint: "From A6 the only stone in sight is A1. So stone 8 is A1.",
      set: [[0,8]] },
    // 9
    { hint: "From A1 the only stone in sight is C1. So stone 9 is C1.",
      set: [[2,9]] },
    // 10
    { hint: "From C1 the only stone in sight is D1. So stone 10 is D1.",
      set: [[3,10]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
