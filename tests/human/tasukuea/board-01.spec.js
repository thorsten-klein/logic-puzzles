// Tasukuea, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tasukuea', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoidGFzdWt1ZWEiLCJkIjp7InIiOjUsImMiOjUsImciOiIuLi4uLi4wMDAxMDAwMS4uLi4uLi4uLi4uLi4uLi4uLi4uMDIuLjAwMDAwMS4uMDEuLiJ9fQ',
  steps: [
    // 1
    { hint: "Suppose A1 is a shaded cell.\nNow the 0 at A2 has shaded squares with more cells than that. So A1 is a white cell.",
      set: [[0,2]] },
    // 2
    { hint: "Suppose C1 is a shaded cell.\nNow the 0 at D1 has shaded squares with more cells than that. So C1 is a white cell.",
      set: [[2,2]] },
    // 3
    { hint: "Suppose D2 is a shaded cell.\nNow the 0 at D1 has shaded squares with more cells than that. So D2 is a white cell.",
      set: [[8,2]] },
    // 4
    { hint: "Suppose E2 is a white cell.\nNow the 1 at E1 can not get shaded squares with that many cells. So E2 is a shaded cell.",
      set: [[9,1]] },
    // 5
    { hint: "Suppose A3 is a shaded cell.\nNow the 0 at A2 has shaded squares with more cells than that. So A3 is a white cell.",
      set: [[10,2]] },
    // 6
    { hint: "Suppose E3 is a shaded cell.\nNow the 1 at E1 has shaded squares with more cells than that. So E3 is a white cell.",
      set: [[14,2]] },
    // 7
    { hint: "Suppose A4 is a shaded cell.\nNow the 0 at A5 has shaded squares with more cells than that. So A4 is a white cell.",
      set: [[15,2]] },
    // 8
    { hint: "Suppose D4 is a shaded cell.\nNow the 0 at E4 has shaded squares with more cells than that. So D4 is a white cell.",
      set: [[18,2]] },
    // 9
    { hint: "Suppose E5 is a shaded cell.\nNow the 0 at E4 has shaded squares with more cells than that. So E5 is a white cell.",
      set: [[24,2]] },
    // 10
    { hint: "Suppose C5 is a white cell.\nNow the 1 at D5 can not get shaded squares with that many cells. So C5 is a shaded cell.",
      set: [[22,1]] },
    // 11
    { hint: "Suppose B4 is a shaded cell.\nNow the 1 at B5 has shaded squares with more cells than that. So B4 is a white cell.",
      set: [[16,2]] },
    // 12
    { hint: "Suppose C3 is a white cell.\nNow the 2 at C4 can not get shaded squares with that many cells. So C3 is a shaded cell.",
      set: [[12,1]] },
    // 13
    { hint: "Suppose C2 is a shaded cell.\nNow the 1 at B2 has shaded squares with more cells than that. So C2 is a white cell.",
      set: [[7,2]] },
    // 14
    { hint: "Suppose B3 is a shaded cell.\nNow the 1 at B2 has shaded squares with more cells than that. So B3 is a white cell.",
      set: [[11,2]] },
    // 15
    { hint: "Suppose B1 is a white cell.\nNow the 1 at B2 can not get shaded squares with that many cells. So B1 is a shaded cell.",
      set: [[1,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
