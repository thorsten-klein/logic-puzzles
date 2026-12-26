// Tasukuea, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tasukuea', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoidGFzdWt1ZWEiLCJkIjp7InIiOjcsImMiOjcsImciOiIuLjAxLi4uLjAxMDEuLi4uMDAuLi4uMDAuLi4uLi4uLi4uLi4uLjAwLi4wMC4uMDEuLjAxMDEuLi4uLi4uLi4uLi4wMC4uLi4uLjAyLi4wMjAxLi4wMC4uLi4wMi4uLi4uLiJ9fQ',
  steps: [
    // 1
    { hint: "Suppose D1 is a white cell.\nNow the 1 at E1 can not get shaded squares with that many cells. So D1 is a shaded cell.",
      set: [[3,1]] },
    // 2
    { hint: "Suppose C1 is a shaded cell.\nNow the 1 at B1 has shaded squares with more cells than that. So C1 is a white cell.",
      set: [[2,2]] },
    // 3
    { hint: "Suppose A1 is a white cell.\nNow the 1 at B1 can not get shaded squares with that many cells. So A1 is a shaded cell.",
      set: [[0,1]] },
    // 4
    { hint: "Suppose A2 is a shaded cell.\nNow the 1 at B1 has shaded squares with more cells than that. So A2 is a white cell.",
      set: [[7,2]] },
    // 5
    { hint: "Suppose C2 is a shaded cell.\nNow the 0 at B2 has shaded squares with more cells than that. So C2 is a white cell.",
      set: [[9,2]] },
    // 6
    { hint: "Suppose D2 is a shaded cell.\nNow the 1 at E1 has shaded squares with more cells than that. So D2 is a white cell.",
      set: [[10,2]] },
    // 7
    { hint: "Suppose F2 is a shaded cell.\nNow the 0 at E2 has shaded squares with more cells than that. So F2 is a white cell.",
      set: [[12,2]] },
    // 8
    { hint: "Suppose G1 is a white cell.\nNow the 1 at F1 can not get shaded squares with that many cells. So G1 is a shaded cell.",
      set: [[6,1]] },
    // 9
    { hint: "Suppose G2 is a shaded cell.\nNow the 1 at F1 has shaded squares with more cells than that. So G2 is a white cell.",
      set: [[13,2]] },
    // 10
    { hint: "Suppose A3 is a shaded cell.\nNow the 0 at A4 has shaded squares with more cells than that. So A3 is a white cell.",
      set: [[14,2]] },
    // 11
    { hint: "Suppose B3 is a shaded cell.\nNow the 0 at B2 has shaded squares with more cells than that. So B3 is a white cell.",
      set: [[15,2]] },
    // 12
    { hint: "Suppose E3 is a shaded cell.\nNow the 0 at E2 has shaded squares with more cells than that. So E3 is a white cell.",
      set: [[18,2]] },
    // 13
    { hint: "Suppose G3 is a shaded cell.\nNow the 0 at F3 has shaded squares with more cells than that. So G3 is a white cell.",
      set: [[20,2]] },
    // 14
    { hint: "Suppose B4 is a shaded cell.\nNow the 0 at A4 has shaded squares with more cells than that. So B4 is a white cell.",
      set: [[22,2]] },
    // 15
    { hint: "Suppose G4 is a white cell.\nNow the 1 at F4 can not get shaded squares with that many cells. So G4 is a shaded cell.",
      set: [[27,1]] },
    // 16
    { hint: "Suppose A5 is a shaded cell.\nNow the 0 at A4 has shaded squares with more cells than that. So A5 is a white cell.",
      set: [[28,2]] },
    // 17
    { hint: "Suppose E5 is a shaded cell.\nNow the 0 at F5 has shaded squares with more cells than that. So E5 is a white cell.",
      set: [[32,2]] },
    // 18
    { hint: "Suppose D4 is a white cell.\nNow the 1 at E4 can not get shaded squares with that many cells. So D4 is a shaded cell.",
      set: [[24,1]] },
    // 19
    { hint: "Suppose C3 is a shaded cell.\nNow the 1 at C4 has shaded squares with more cells than that. So C3 is a white cell.",
      set: [[16,2]] },
    // 20
    { hint: "Suppose D3 is a shaded cell.\nNow the 1 at C4 has shaded squares with more cells than that. So D3 is a white cell.",
      set: [[17,2]] },
    // 21
    { hint: "Suppose C5 is a shaded cell.\nNow the 1 at C4 has shaded squares with more cells than that. So C5 is a white cell.",
      set: [[30,2]] },
    // 22
    { hint: "Suppose D5 is a shaded cell.\nNow the 1 at C4 has shaded squares with more cells than that. So D5 is a white cell.",
      set: [[31,2]] },
    // 23
    { hint: "Suppose G5 is a shaded cell.\nNow the 1 at F4 has shaded squares with more cells than that. So G5 is a white cell.",
      set: [[34,2]] },
    // 24
    { hint: "Suppose A6 is a shaded cell.\nNow the 0 at A7 has shaded squares with more cells than that. So A6 is a white cell.",
      set: [[35,2]] },
    // 25
    { hint: "Suppose B7 is a shaded cell.\nNow the 0 at A7 has shaded squares with more cells than that. So B7 is a white cell.",
      set: [[43,2]] },
    // 26
    { hint: "Suppose E7 is a white cell.\nNow the 2 at E6 can not get shaded squares with that many cells. So E7 is a shaded cell.",
      set: [[46,1]] },
    // 27
    { hint: "Suppose F7 is a shaded cell.\nNow the 1 at F6 has shaded squares with more cells than that. So F7 is a white cell.",
      set: [[47,2]] },
    // 28
    { hint: "Suppose D6 is a white cell.\nNow the 2 at E6 can not get shaded squares with that many cells. So D6 is a shaded cell.",
      set: [[38,1]] },
    // 29
    { hint: "Suppose G6 is a white cell.\nNow the 1 at F6 can not get shaded squares with that many cells. So G6 is a shaded cell.",
      set: [[41,1]] },
    // 30
    { hint: "Suppose C7 is a shaded cell.\nNow B1 and D7 can no longer connect. So C7 is a white cell.",
      set: [[44,2]] },
    // 31
    { hint: "Suppose B6 is a white cell.\nNow the 2 at C6 can not get shaded squares with that many cells. So B6 is a shaded cell.",
      set: [[36,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
