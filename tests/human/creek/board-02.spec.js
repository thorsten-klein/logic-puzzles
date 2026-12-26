// Creek, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('creek', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiY3JlZWsiLCJkIjp7InIiOjYsImMiOjYsImciOiIuLi4uLi4uMi4zMS4zMS4uLi4uMS4xLjEuMTEuMjIuLjAuLi4uLi4xMi4uMDAuLjEuIn19',
  steps: [
    // 1
    { hint: "This 2 needs every open cell around it shaded.",
      set: [[0,1],[6,1]] },
    // 2
    { hint: "This 2 needs every open cell around it shaded.",
      set: [[18,1],[24,1]] },
    // 3
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[12,2]] },
    // 4
    { hint: "This 2 already has 2 shaded cells around it.",
      set: [[19,2],[25,2]] },
    // 5
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[21,2],[22,2],[27,2],[28,2]] },
    // 6
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[30,2],[31,2]] },
    // 7
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[32,2]] },
    // 8
    { hint: "Suppose B3 is a shaded cell.\nNow A3 and B4 can no longer connect. So B3 is a white cell.",
      set: [[13,2]] },
    // 9
    { hint: "Suppose B1 is a white cell.\nThen C1, B2 and C2 are shaded cells, since this 3 needs every open cell around it shaded.\nNow a rule is broken at E2: This 1 already has 1 shaded cell around it. So B1 is a shaded cell.",
      set: [[1,1]] },
    // 10
    { hint: "Suppose D1 is a shaded cell.\nThen C1, C2 and D2 are white cells, since this 1 already has 1 shaded cell around it.\nNow a rule is broken at D2: This 3 needs every open cell around it shaded. So D1 is a white cell.",
      set: [[3,2]] },
    // 11
    { hint: "Suppose E1 is a white cell.\nThen F1, E2 and F2 are shaded cells, since this 3 needs every open cell around it shaded.\nNow a rule is broken at B3: This 1 already has 1 shaded cell around it. So E1 is a shaded cell.",
      set: [[4,1]] },
    // 12
    { hint: "Suppose F1 is a white cell.\nThen E2 and F2 are shaded cells, since this 3 needs every open cell around it shaded.\nNow a rule is broken at B4: This 1 already has 1 shaded cell around it. So F1 is a shaded cell.",
      set: [[5,1]] },
    // 13
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[11,2]] },
    // 14
    { hint: "This 3 needs every open cell around it shaded.",
      set: [[10,1]] },
    // 15
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[16,2],[17,2]] },
    // 16
    { hint: "This 1 needs every open cell around it shaded.",
      set: [[15,1]] },
    // 17
    { hint: "This 1 needs every open cell around it shaded.",
      set: [[23,1]] },
    // 18
    { hint: "Suppose C2 is a shaded cell.\nNow D1 and F2 can no longer connect. So C2 is a white cell.",
      set: [[8,2]] },
    // 19
    { hint: "This 3 needs every open cell around it shaded.",
      set: [[2,1],[7,1]] },
    // 20
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[9,2]] },
    // 21
    { hint: "Suppose C3 is a shaded cell.\nNow D1 and F2 can no longer connect. So C3 is a white cell.",
      set: [[14,2]] },
    // 22
    { hint: "This 1 needs every open cell around it shaded.",
      set: [[20,1]] },
    // 23
    { hint: "Suppose F5 is a white cell.\nThen E6 and F6 are shaded cells, since this 2 needs every open cell around it shaded.\nNow a rule is broken at F8: This 1 already has 1 shaded cell around it. So F5 is a shaded cell.",
      set: [[29,1]] },
    // 24
    { hint: "Suppose E6 is a shaded cell.\nThen F6 is a white cell, since this 2 already has 2 shaded cells around it.\nNow D1 and F6 can no longer connect. So E6 is a white cell.",
      set: [[34,2]] },
    // 25
    { hint: "This 1 needs every open cell around it shaded.",
      set: [[33,1]] },
    // 26
    { hint: "This 2 needs every open cell around it shaded.",
      set: [[35,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
