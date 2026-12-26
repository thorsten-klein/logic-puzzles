// Tasukuea, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tasukuea', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoidGFzdWt1ZWEiLCJkIjp7InIiOjYsImMiOjYsImciOiIuLi4uLi4wMC4uLi4uLjAyLi4uLjAwMDIwMDA0Li4wMC4uLi4uLi4uLi4uLi4uMDEuLi4uLi4uLi4uLi4wMC4uLi4uLjAwLi4ifX0',
  steps: [
    // 1
    { hint: "Suppose C1 is a shaded cell.\nNow the 0 at D1 has shaded squares with more cells than that. So C1 is a white cell.",
      set: [[2,2]] },
    // 2
    { hint: "Suppose E1 is a shaded cell.\nNow the 0 at D1 has shaded squares with more cells than that. So E1 is a white cell.",
      set: [[4,2]] },
    // 3
    { hint: "Suppose A2 is a shaded cell.\nNow the 0 at A3 has shaded squares with more cells than that. So A2 is a white cell.",
      set: [[6,2]] },
    // 4
    { hint: "Suppose D2 is a shaded cell.\nNow the 0 at D1 has shaded squares with more cells than that. So D2 is a white cell.",
      set: [[9,2]] },
    // 5
    { hint: "Suppose C3 is a shaded cell.\nNow the 0 at D3 has shaded squares with more cells than that. So C3 is a white cell.",
      set: [[14,2]] },
    // 6
    { hint: "Suppose B1 is a white cell.\nNow the 2 at B2 can not get shaded squares with that many cells. So B1 is a shaded cell.",
      set: [[1,1]] },
    // 7
    { hint: "Suppose A1 is a shaded cell.\nNow the shaded area at A1 is closed, but it is not a square. So A1 is a white cell.",
      set: [[0,2]] },
    // 8
    { hint: "Suppose C2 is a white cell.\nNow the 2 at B2 can not get shaded squares with that many cells. So C2 is a shaded cell.",
      set: [[8,1]] },
    // 9
    { hint: "Suppose E3 is a shaded cell.\nNow the 0 at E2 has shaded squares with more cells than that. So E3 is a white cell.",
      set: [[16,2]] },
    // 10
    { hint: "Suppose F1 is a white cell.\nNow the 2 at F2 can not get shaded squares with that many cells. So F1 is a shaded cell.",
      set: [[5,1]] },
    // 11
    { hint: "Suppose F3 is a white cell.\nNow the 2 at F2 can not get shaded squares with that many cells. So F3 is a shaded cell.",
      set: [[17,1]] },
    // 12
    { hint: "Suppose A4 is a shaded cell.\nNow the 0 at A3 has shaded squares with more cells than that. So A4 is a white cell.",
      set: [[18,2]] },
    // 13
    { hint: "Suppose B4 is a white cell.\nNow the 4 at B3 can not get shaded squares with that many cells. So B4 is a shaded cell.",
      set: [[19,1]] },
    // 14
    { hint: "Suppose D4 is a shaded cell.\nNow the 0 at D3 has shaded squares with more cells than that. So D4 is a white cell.",
      set: [[21,2]] },
    // 15
    { hint: "Suppose E4 is a shaded cell.\nNow the 1 at F4 has shaded squares with more cells than that. So E4 is a white cell.",
      set: [[22,2]] },
    // 16
    { hint: "Suppose A5 is a shaded cell.\nNow the 0 at A6 has shaded squares with more cells than that. So A5 is a white cell.",
      set: [[24,2]] },
    // 17
    { hint: "Suppose E5 is a shaded cell.\nNow the 0 at E6 has shaded squares with more cells than that. So E5 is a white cell.",
      set: [[28,2]] },
    // 18
    { hint: "Suppose F5 is a shaded cell.\nNow the 1 at F4 has shaded squares with more cells than that. So F5 is a white cell.",
      set: [[29,2]] },
    // 19
    { hint: "Suppose B6 is a shaded cell.\nNow the 0 at A6 has shaded squares with more cells than that. So B6 is a white cell.",
      set: [[31,2]] },
    // 20
    { hint: "Suppose C5 is a white cell.\nNow the 4 at B3 can not get shaded squares with that many cells. So C5 is a shaded cell.",
      set: [[26,1]] },
    // 21
    { hint: "Suppose D6 is a shaded cell.\nNow the 0 at E6 has shaded squares with more cells than that. So D6 is a white cell.",
      set: [[33,2]] },
    // 22
    { hint: "Suppose F6 is a shaded cell.\nNow the 0 at E6 has shaded squares with more cells than that. So F6 is a white cell.",
      set: [[35,2]] },
    // 23
    { hint: "Suppose C4 is a white cell.\nThen B5 is a white cell, since shaded areas are squares. This cell would make an L shape.\nNow the 4 at B3 can not get shaded squares with that many cells. So C4 is a shaded cell.",
      set: [[20,1]] },
    // 24
    { hint: "Shaded areas are squares. Three shaded cells in a 2×2 block need the fourth.",
      set: [[25,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
