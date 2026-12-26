// Sukoro, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sukoro', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoic3Vrb3JvIiwiZCI6eyJyIjo3LCJjIjo3LCJnIjoiLjEuLi4uLi4zMS4xLi4uLi4uMy4uLjQzLi4uLi4uLi4uLi4uMi40LjEuLi4uLi4uLiJ9fQ',
  steps: [
    // 1
    { hint: "This 1 already has 1 numbered neighbour. The other neighbours stay empty.",
      set: [[0,2],[2,2]] },
    // 2
    { hint: "This 1 already has 1 numbered neighbour. The other neighbours stay empty.",
      set: [[16,2],[10,2]] },
    // 3
    { hint: "This 1 already has 1 numbered neighbour. The other neighbours stay empty.",
      set: [[4,2],[12,2]] },
    // 4
    { hint: "This 4 needs a number in every open cell next to it.",
      set: [[15,1],[29,1],[21,1]] },
    // 5
    { hint: "This 3 already has 3 numbered neighbours. The other neighbours stay empty.",
      set: [[7,2]] },
    // 6
    { hint: "This 3 needs a number in every open cell next to it.",
      set: [[30,1],[24,1]] },
    // 7
    { hint: "This 4 needs a number in every open cell next to it.",
      set: [[31,1],[45,1],[37,1],[39,1]] },
    // 8
    { hint: "This 2 already has 2 numbered neighbours. The other neighbours stay empty.",
      set: [[43,2],[35,2]] },
    // 9
    { hint: "This 1 already has 1 numbered neighbour. The other neighbours stay empty.",
      set: [[33,2],[47,2],[41,2]] },
    // 10
    { hint: "Suppose D1 is a number.\nNow B1 and D1 can no longer connect. So D1 is an empty cell.",
      set: [[3,2]] },
    // 11
    { hint: "Suppose A3 is a number.\nNow B2 and B3 are neighbours with the same number. So A3 is an empty cell.",
      set: [[14,2]] },
    // 12
    { hint: "Suppose A5 is a number.\nNow A4 and A5 are neighbours with the same number. So A5 is an empty cell.",
      set: [[28,2]] },
    // 13
    { hint: "Suppose E5 is a number.\nNow C5 and D5 are neighbours with the same number. So E5 is an empty cell.",
      set: [[32,2]] },
    // 14
    { hint: "Suppose A7 is a number.\nNow B1 and A7 can no longer connect. So A7 is an empty cell.",
      set: [[42,2]] },
    // 15
    { hint: "Suppose C7 is a number.\nNow C5 and C6 are neighbours with the same number. So C7 is an empty cell.",
      set: [[44,2]] },
    // 16
    { hint: "Suppose E7 is a number.\nNow D7 and E7 are neighbours with the same number. So E7 is an empty cell.",
      set: [[46,2]] },
    // 17
    { hint: "Suppose G7 is a number.\nNow B1 and G7 can no longer connect. So G7 is an empty cell.",
      set: [[48,2]] },
    // 18
    { hint: "Suppose D3 is an empty cell.\nThen E4 and F3 are numbers, since this 3 needs a number in every open cell next to it.\nNow C4 and D4 are neighbours with the same number. So D3 is a number.",
      set: [[17,1]] },
    // 19
    { hint: "Suppose E4 is an empty cell.\nNow C4 and D4 are neighbours with the same number. So E4 is a number.",
      set: [[25,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
