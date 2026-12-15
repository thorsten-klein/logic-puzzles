// Sukoro, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sukoro', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic3Vrb3JvIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiLjEzLi4uLi40Li4uLi4zLi4uLjIuLi4uLiJ9fQ',
  steps: [
    // 1
    { hint: "This 1 already has 1 numbered neighbour. The other neighbours stay empty.",
      set: [[6,2],[0,2]] },
    // 2
    { hint: "This 3 needs a number in every open cell next to it.",
      set: [[7,1],[3,1]] },
    // 3
    { hint: "This 4 needs a number in every open cell next to it.",
      set: [[13,1],[9,1]] },
    // 4
    { hint: "Suppose E1 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be an empty cell.",
      set: [[4,2]] },
    // 5
    { hint: "Suppose C3 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be an empty cell.",
      set: [[12,2]] },
    // 6
    { hint: "Suppose D4 is a number.\nThen E5 is an empty cell, since this 2 already has 2 numbered neighbours. The other neighbours stay empty.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be an empty cell.",
      set: [[18,2]] },
    // 7
    { hint: "This 2 needs a number in every open cell next to it.",
      set: [[24,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
