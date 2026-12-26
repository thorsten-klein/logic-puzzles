// Creek, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('creek', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiY3JlZWsiLCJkIjp7InIiOjUsImMiOjUsImciOiIuLi4uLi4uMTAuLi4uMi4zLi4uMi4yMi4uMTEuMy4uLi4uLi4ifX0',
  steps: [
    // 1
    { hint: "A 0 means no shaded cells around this corner.",
      set: [[1,2],[2,2],[6,2],[7,2]] },
    // 2
    { hint: "This 3 needs every open cell around it shaded.",
      set: [[8,1],[12,1],[13,1]] },
    // 3
    { hint: "This 2 already has 2 shaded cells around it.",
      set: [[17,2],[18,2]] },
    // 4
    { hint: "This 3 needs every open cell around it shaded.",
      set: [[19,1],[23,1],[24,1]] },
    // 5
    { hint: "This 2 already has 2 shaded cells around it.",
      set: [[14,2]] },
    // 6
    { hint: "Suppose D1 is a shaded cell.\nNow B1 and E3 can no longer connect. So D1 is a white cell.",
      set: [[3,2]] },
    // 7
    { hint: "Suppose E1 is a shaded cell.\nNow B1 and E3 can no longer connect. So E1 is a white cell.",
      set: [[4,2]] },
    // 8
    { hint: "Suppose E2 is a shaded cell.\nNow B1 and E3 can no longer connect. So E2 is a white cell.",
      set: [[9,2]] },
    // 9
    { hint: "Suppose A2 is a white cell.\nThen A3 and B3 are shaded cells, since this 2 needs every open cell around it shaded.\nNow B1 and C4 can no longer connect. So A2 is a shaded cell.",
      set: [[5,1]] },
    // 10
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[0,2]] },
    // 11
    { hint: "Suppose B3 is a shaded cell.\nNow A1 and C4 can no longer connect. So B3 is a white cell.",
      set: [[11,2]] },
    // 12
    { hint: "This 2 needs every open cell around it shaded.",
      set: [[10,1]] },
    // 13
    { hint: "Suppose B4 is a shaded cell.\nNow A1 and C4 can no longer connect. So B4 is a white cell.",
      set: [[16,2]] },
    // 14
    { hint: "This 2 needs every open cell around it shaded.",
      set: [[15,1]] },
    // 15
    { hint: "This 1 already has 1 shaded cell around it.",
      set: [[20,2],[21,2]] },
    // 16
    { hint: "This 1 needs every open cell around it shaded.",
      set: [[22,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
