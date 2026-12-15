// Sukoro, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sukoro', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic3Vrb3JvIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiLjEuLi4uLi4uNDEuMy4uLi4uMS4uLjEuLi4xMi4uLi4uLi4uIn19',
  steps: [
    // 1
    { hint: "This 4 needs a number in every open cell next to it.",
      set: [[3,1],[15,1],[8,1]] },
    // 2
    { hint: "This 1 already has 1 numbered neighbour. The other neighbours stay empty.",
      set: [[4,2],[16,2],[11,2]] },
    // 3
    { hint: "This 3 needs a number in every open cell next to it.",
      set: [[6,1],[13,1]] },
    // 4
    { hint: "This 1 already has 1 numbered neighbour. The other neighbours stay empty.",
      set: [[24,2],[19,2]] },
    // 5
    { hint: "This 1 already has 1 numbered neighbour. The other neighbours stay empty.",
      set: [[20,2],[32,2],[25,2]] },
    // 6
    { hint: "Suppose F1 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F1 must be an empty cell.",
      set: [[5,2]] },
    // 7
    { hint: "Suppose D4 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be a number.",
      set: [[21,1]] },
    // 8
    { hint: "This 1 already has 1 numbered neighbour. The other neighbours stay empty.",
      set: [[28,2],[23,2]] },
    // 9
    { hint: "This 2 already has 2 numbered neighbours. The other neighbours stay empty.",
      set: [[33,2]] },
    // 10
    { hint: "Suppose C3 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be an empty cell.",
      set: [[14,2]] },
    // 11
    { hint: "Suppose F3 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F3 must be an empty cell.",
      set: [[17,2]] },
    // 12
    { hint: "Suppose F5 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F5 must be an empty cell.",
      set: [[29,2]] },
    // 13
    { hint: "Suppose A6 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A6 must be an empty cell.",
      set: [[30,2]] },
    // 14
    { hint: "Suppose B6 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B6 must be an empty cell.",
      set: [[31,2]] },
    // 15
    { hint: "Suppose E6 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E6 must be an empty cell.",
      set: [[34,2]] },
    // 16
    { hint: "Suppose F6 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F6 must be an empty cell.",
      set: [[35,2]] },
    // 17
    { hint: "Suppose A1 is a number.\nThen B2 and C1 are empty cells, since this 1 already has 1 numbered neighbour. The other neighbours stay empty.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be an empty cell.",
      set: [[0,2]] },
    // 18
    { hint: "Suppose C1 is a number.\nThen B2 is an empty cell, since this 1 already has 1 numbered neighbour. The other neighbours stay empty.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be an empty cell.",
      set: [[2,2]] },
    // 19
    { hint: "This 1 needs a number in every open cell next to it.",
      set: [[7,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
