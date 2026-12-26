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
    { hint: "Suppose C1 is an empty cell.\nNow B1 and F1 can no longer connect. So C1 is a number.",
      set: [[2,1]] },
    // 13
    { hint: "This 1 already has 1 numbered neighbour. The other neighbours stay empty.",
      set: [[10,2],[0,2]] },
    // 14
    { hint: "Suppose D1 is an empty cell.\nNow B1 and F1 can no longer connect. So D1 is a number.",
      set: [[3,1]] },
    // 15
    { hint: "Suppose E1 is an empty cell.\nNow B1 and F1 can no longer connect. So E1 is a number.",
      set: [[4,1]] },
    // 16
    { hint: "Suppose A2 is a number.\nNow B1 and A2 can no longer connect. So A2 is an empty cell.",
      set: [[9,2]] },
    // 17
    { hint: "Suppose C2 is an empty cell.\nNow C1 and D1 are neighbours with the same number. So C2 is a number.",
      set: [[11,1]] },
    // 18
    { hint: "Suppose E2 is an empty cell.\nNow D1 and E1 are neighbours with the same number. So E2 is a number.",
      set: [[13,1]] },
    // 19
    { hint: "Suppose A3 is a number.\nNow B1 and A3 can no longer connect. So A3 is an empty cell.",
      set: [[18,2]] },
    // 20
    { hint: "Suppose B3 is a number.\nNow B1 and B3 can no longer connect. So B3 is an empty cell.",
      set: [[19,2]] },
    // 21
    { hint: "Suppose A4 is a number.\nNow B1 and A4 can no longer connect. So A4 is an empty cell.",
      set: [[27,2]] },
    // 22
    { hint: "Suppose A5 is a number.\nNow B1 and A5 can no longer connect. So A5 is an empty cell.",
      set: [[36,2]] },
    // 23
    { hint: "Suppose E5 is a number.\nNow D4 and E4 are neighbours with the same number. So E5 is an empty cell.",
      set: [[40,2]] },
    // 24
    { hint: "Suppose G5 is an empty cell.\nNow F5 and F6 are neighbours with the same number. So G5 is a number.",
      set: [[42,1]] },
    // 25
    { hint: "Suppose G3 is a number.\nNow F4 and G4 are neighbours with the same number. So G3 is an empty cell.",
      set: [[24,2]] },
    // 26
    { hint: "Suppose F2 is an empty cell.\nNow B1 and D3 can no longer connect. So F2 is a number.",
      set: [[14,1]] },
    // 27
    { hint: "This 2 already has 2 numbered neighbours. The other neighbours stay empty.",
      set: [[6,2]] },
    // 28
    { hint: "Suppose G2 is an empty cell.\nNow B1 and H2 can no longer connect. So G2 is a number.",
      set: [[15,1]] },
    // 29
    { hint: "This 1 already has 1 numbered neighbour. The other neighbours stay empty.",
      set: [[7,2],[17,2]] },
    // 30
    { hint: "Suppose I1 is a number.\nNow B1 and I1 can no longer connect. So I1 is an empty cell.",
      set: [[8,2]] },
    // 31
    { hint: "Suppose I3 is a number.\nNow B1 and I3 can no longer connect. So I3 is an empty cell.",
      set: [[26,2]] },
    // 32
    { hint: "Suppose A6 is a number.\nNow B1 and A6 can no longer connect. So A6 is an empty cell.",
      set: [[45,2]] },
    // 33
    { hint: "Suppose B6 is a number.\nNow B1 and B6 can no longer connect. So B6 is an empty cell.",
      set: [[46,2]] },
    // 34
    { hint: "Suppose A7 is a number.\nNow B1 and A7 can no longer connect. So A7 is an empty cell.",
      set: [[54,2]] },
    // 35
    { hint: "Suppose B7 is a number.\nNow B1 and B7 can no longer connect. So B7 is an empty cell.",
      set: [[55,2]] },
    // 36
    { hint: "Suppose H7 is an empty cell.\nNow B1 and H6 can no longer connect. So H7 is a number.",
      set: [[61,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
