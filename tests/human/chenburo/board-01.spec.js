// Chenburo, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('chenburo', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiY2hlbmJ1cm8iLCJkIjp7InIiOjUsImMiOjUsImciOiIuLi40Li4uLi4_Py4uLi4uLj8uLj8uLj8uIn19',
  steps: [
    // 1
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[4,2]] },
    // 2
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[8,2]] },
    // 3
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[15,2]] },
    // 4
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[18,2]] },
    // 5
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[22,2]] },
    // 6
    { hint: "Suppose C1 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a shaded cell.",
      set: [[2,1]] },
    // 7
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[1,1]] },
    // 8
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[5,1]] },
    // 9
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[0,2]] },
    // 10
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[6,2]] },
    // 11
    { hint: "Suppose C2 is a white cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a shaded cell.",
      set: [[7,1]] },
    // 12
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[12,2]] },
    // 13
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[19,1]] },
    // 14
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[21,1]] },
    // 15
    { hint: "This cell would join two blocks that each have a clue.",
      set: [[16,2]] },
    // 16
    { hint: "No simple step is left. A shaded cell goes here.",
      set: [[24,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
