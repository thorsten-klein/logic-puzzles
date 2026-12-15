// Sukoro, board 04 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sukoro', 4, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoic3Vrb3JvIiwiZCI6eyJyIjo4LCJjIjo4LCJnIjoiLi4uLi4uLi4uLi4uLjEuMi4uLi4uLi4uLi4uLi4yMzEuLi4uMS4uLi4uMS4uMi4uLi4uLi4zMjEuLjEyLi4uLiJ9fQ',
  steps: [
    // 1
    { hint: "This 1 already has 1 numbered neighbour. The other neighbours stay empty.",
      set: [[23,2],[39,2]] },
    // 2
    { hint: "This 2 needs a number in every open cell next to it.",
      set: [[7,1],[14,1]] },
    // 3
    { hint: "This 1 already has 1 numbered neighbour. The other neighbours stay empty.",
      set: [[5,2],[21,2],[12,2]] },
    // 4
    { hint: "This 2 already has 2 numbered neighbours. The other neighbours stay empty.",
      set: [[46,2],[62,2]] },
    // 5
    { hint: "This 1 already has 1 numbered neighbour. The other neighbours stay empty.",
      set: [[47,2],[63,2]] },
    // 6
    { hint: "This 1 already has 1 numbered neighbour. The other neighbours stay empty.",
      set: [[50,2],[57,2]] },
    // 7
    { hint: "Suppose G1 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G1 must be an empty cell.",
      set: [[6,2]] },
    // 8
    { hint: "Suppose G3 is an empty cell.\nThen G5 is a number, since this 3 needs a number in every open cell next to it.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G3 must be a number.",
      set: [[22,1]] },
    // 9
    { hint: "This 3 already has 3 numbered neighbours. The other neighbours stay empty.",
      set: [[38,2]] },
    // 10
    { hint: "Suppose E4 is a number.\nThen F5 is an empty cell, since this 2 already has 2 numbered neighbours. The other neighbours stay empty.\nThen E6 and D5 are empty cells, since this 1 already has 1 numbered neighbour. The other neighbours stay empty.\nNow a rule is broken at F5, F7, E6 and G6: This 2 already has 2 numbered neighbours. The other neighbours stay empty.\nThat is not possible, so E4 must be an empty cell.",
      set: [[28,2]] },
    // 11
    { hint: "This 2 needs a number in every open cell next to it.",
      set: [[37,1]] },
    // 12
    { hint: "This 1 already has 1 numbered neighbour. The other neighbours stay empty.",
      set: [[44,2],[35,2]] },
    // 13
    { hint: "Suppose D6 is an empty cell.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D6 must be a number.",
      set: [[43,1]] },
    // 14
    { hint: "This 1 already has 1 numbered neighbour. The other neighbours stay empty.",
      set: [[34,2],[41,2]] },
    // 15
    { hint: "Suppose A1 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A1 must be an empty cell.",
      set: [[0,2]] },
    // 16
    { hint: "Suppose B1 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be an empty cell.",
      set: [[1,2]] },
    // 17
    { hint: "Suppose C1 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be an empty cell.",
      set: [[2,2]] },
    // 18
    { hint: "Suppose D1 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D1 must be an empty cell.",
      set: [[3,2]] },
    // 19
    { hint: "Suppose E1 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be an empty cell.",
      set: [[4,2]] },
    // 20
    { hint: "Suppose A2 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A2 must be an empty cell.",
      set: [[8,2]] },
    // 21
    { hint: "Suppose B2 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B2 must be an empty cell.",
      set: [[9,2]] },
    // 22
    { hint: "Suppose C2 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C2 must be an empty cell.",
      set: [[10,2]] },
    // 23
    { hint: "Suppose D2 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D2 must be an empty cell.",
      set: [[11,2]] },
    // 24
    { hint: "Suppose A3 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A3 must be an empty cell.",
      set: [[16,2]] },
    // 25
    { hint: "Suppose B3 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B3 must be an empty cell.",
      set: [[17,2]] },
    // 26
    { hint: "Suppose C3 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C3 must be an empty cell.",
      set: [[18,2]] },
    // 27
    { hint: "Suppose D3 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D3 must be an empty cell.",
      set: [[19,2]] },
    // 28
    { hint: "Suppose E3 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E3 must be an empty cell.",
      set: [[20,2]] },
    // 29
    { hint: "Suppose A4 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A4 must be an empty cell.",
      set: [[24,2]] },
    // 30
    { hint: "Suppose B4 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B4 must be an empty cell.",
      set: [[25,2]] },
    // 31
    { hint: "Suppose C4 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C4 must be an empty cell.",
      set: [[26,2]] },
    // 32
    { hint: "Suppose D4 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D4 must be an empty cell.",
      set: [[27,2]] },
    // 33
    { hint: "Suppose A5 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A5 must be an empty cell.",
      set: [[32,2]] },
    // 34
    { hint: "Suppose B5 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B5 must be an empty cell.",
      set: [[33,2]] },
    // 35
    { hint: "Suppose A6 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A6 must be an empty cell.",
      set: [[40,2]] },
    // 36
    { hint: "Suppose A7 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A7 must be an empty cell.",
      set: [[48,2]] },
    // 37
    { hint: "Suppose B7 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B7 must be an empty cell.",
      set: [[49,2]] },
    // 38
    { hint: "Suppose A8 is a number.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so A8 must be an empty cell.",
      set: [[56,2]] },
    // 39
    { hint: "Suppose D7 is an empty cell.\nThen E8 is a number, since this 2 needs a number in every open cell next to it.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so D7 must be a number.",
      set: [[51,1]] },
    // 40
    { hint: "This 2 already has 2 numbered neighbours. The other neighbours stay empty.",
      set: [[60,2]] },
    // 41
    { hint: "Suppose E7 is an empty cell.\nThen F8 is a number, since this 3 needs a number in every open cell next to it.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E7 must be a number.",
      set: [[52,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
