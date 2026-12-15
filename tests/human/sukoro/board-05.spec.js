// Sukoro, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sukoro', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoic3Vrb3JvIiwiZCI6eyJyIjo5LCJjIjo5LCJnIjoiLjEuLi4yLi4uLi4uLi4uLjEuLi4uMS4uLi4uLi4yMy40LjEuLi4xLi4uLi4uLi4uLi4yLjEuLi4uMS40Li4uLi4uLi4xLjIxLi4uLi4uLi4uIn19',
  steps: [
    // 1
    { hint: "This 1 already has 1 numbered neighbour. The other neighbours stay empty.",
      set: [[12,2],[20,2],[22,2]] },
    // 2
    { hint: "This 2 already has 2 numbered neighbours. The other neighbours stay empty.",
      set: [[28,2]] },
    // 3
    { hint: "This 4 needs a number in every open cell next to it.",
      set: [[23,1],[41,1],[31,1],[33,1]] },
    // 4
    { hint: "This 3 already has 3 numbered neighbours. The other neighbours stay empty.",
      set: [[39,2]] },
    // 5
    { hint: "This 1 already has 1 numbered neighbour. The other neighbours stay empty.",
      set: [[25,2],[43,2],[35,2]] },
    // 6
    { hint: "This 1 already has 1 numbered neighbour. The other neighbours stay empty.",
      set: [[47,2],[37,2]] },
    // 7
    { hint: "This 2 already has 2 numbered neighbours. The other neighbours stay empty.",
      set: [[49,2],[51,2]] },
    // 8
    { hint: "This 4 needs a number in every open cell next to it.",
      set: [[58,1],[60,1]] },
    // 9
    { hint: "This 1 already has 1 numbered neighbour. The other neighbours stay empty.",
      set: [[48,2],[66,2],[56,2]] },
    // 10
    { hint: "This 1 already has 1 numbered neighbour. The other neighbours stay empty.",
      set: [[77,2],[67,2],[69,2]] },
    // 11
    { hint: "This 1 already has 1 numbered neighbour. The other neighbours stay empty.",
      set: [[62,2],[80,2]] },
    // 12
    { hint: "Suppose C1 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a number.",
      set: [[2,1]] },
    // 13
    { hint: "This 1 already has 1 numbered neighbour. The other neighbours stay empty.",
      set: [[10,2],[0,2]] },
    // 14
    { hint: "Suppose D1 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be a number.",
      set: [[3,1]] },
    // 15
    { hint: "Suppose A2 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be an empty cell.",
      set: [[9,2]] },
    // 16
    { hint: "Suppose A3 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be an empty cell.",
      set: [[18,2]] },
    // 17
    { hint: "Suppose B3 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be an empty cell.",
      set: [[19,2]] },
    // 18
    { hint: "Suppose A4 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be an empty cell.",
      set: [[27,2]] },
    // 19
    { hint: "Suppose A5 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be an empty cell.",
      set: [[36,2]] },
    // 20
    { hint: "Suppose E5 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E5 must be an empty cell.",
      set: [[40,2]] },
    // 21
    { hint: "Suppose G5 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G5 must be a number.",
      set: [[42,1]] },
    // 22
    { hint: "Suppose G3 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G3 must be an empty cell.",
      set: [[24,2]] },
    // 23
    { hint: "Suppose A6 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A6 must be an empty cell.",
      set: [[45,2]] },
    // 24
    { hint: "Suppose B6 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B6 must be an empty cell.",
      set: [[46,2]] },
    // 25
    { hint: "Suppose A7 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A7 must be an empty cell.",
      set: [[54,2]] },
    // 26
    { hint: "Suppose B7 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B7 must be an empty cell.",
      set: [[55,2]] },
    // 27
    { hint: "Suppose A8 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A8 must be an empty cell.",
      set: [[63,2]] },
    // 28
    { hint: "Suppose B8 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B8 must be an empty cell.",
      set: [[64,2]] },
    // 29
    { hint: "Suppose C8 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C8 must be an empty cell.",
      set: [[65,2]] },
    // 30
    { hint: "Suppose A9 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A9 must be an empty cell.",
      set: [[72,2]] },
    // 31
    { hint: "Suppose B9 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B9 must be an empty cell.",
      set: [[73,2]] },
    // 32
    { hint: "Suppose C9 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C9 must be an empty cell.",
      set: [[74,2]] },
    // 33
    { hint: "Suppose D9 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D9 must be an empty cell.",
      set: [[75,2]] },
    // 34
    { hint: "Suppose E9 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E9 must be an empty cell.",
      set: [[76,2]] },
    // 35
    { hint: "Suppose E1 is an empty cell.\nThen F2 and G1 are numbers, since this 2 needs a number in every open cell next to it.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a number.",
      set: [[4,1]] },
    // 36
    { hint: "Suppose C2 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be a number.",
      set: [[11,1]] },
    // 37
    { hint: "Suppose E2 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E2 must be a number.",
      set: [[13,1]] },
    // 38
    { hint: "Suppose G1 is a number.\nThen F2 is an empty cell, since this 2 already has 2 numbered neighbours. The other neighbours stay empty.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G1 must be an empty cell.",
      set: [[6,2]] },
    // 39
    { hint: "This 2 needs a number in every open cell next to it.",
      set: [[14,1]] },
    // 40
    { hint: "Suppose G2 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G2 must be a number.",
      set: [[15,1]] },
    // 41
    { hint: "This 1 already has 1 numbered neighbour. The other neighbours stay empty.",
      set: [[7,2],[17,2]] },
    // 42
    { hint: "Suppose I1 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I1 must be an empty cell.",
      set: [[8,2]] },
    // 43
    { hint: "Suppose I3 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I3 must be an empty cell.",
      set: [[26,2]] },
    // 44
    { hint: "Suppose I6 is a number.\nThen H7 is an empty cell, since this 1 already has 1 numbered neighbour. The other neighbours stay empty.\nThen H9 is a number, since this 2 needs a number in every open cell next to it.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so I6 must be an empty cell.",
      set: [[53,2]] },
    // 45
    { hint: "This 1 needs a number in every open cell next to it.",
      set: [[61,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
