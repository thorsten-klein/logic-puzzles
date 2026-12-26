// Tasukuea, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('tasukuea', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoidGFzdWt1ZWEiLCJkIjp7InIiOjgsImMiOjgsImciOiIuLi4uLi4uLjAwLi4uLj8_MDAuLjAxLi4uLjA0Li4wMC4uLi4uLjA0Li4uLi4uMDEuLjA1MDAuLi4uLi4wNS4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLjAwMDAuLi4uLi4wNDA0Li4uLi4uMDQuLi4uLi4uLi4uMDAuLjAwLi4uLiJ9fQ',
  steps: [
    // 1
    { hint: "A \"?\" needs a shaded square next to it.",
      set: [[6,1]] },
    // 2
    { hint: "Suppose A1 is a shaded cell.\nNow the 0 at A2 has shaded squares with more cells than that. So A1 is a white cell.",
      set: [[0,2]] },
    // 3
    { hint: "Suppose D1 is a shaded cell.\nNow the 0 at E1 has shaded squares with more cells than that. So D1 is a white cell.",
      set: [[3,2]] },
    // 4
    { hint: "Suppose F1 is a shaded cell.\nNow the 0 at E1 has shaded squares with more cells than that. So F1 is a white cell.",
      set: [[5,2]] },
    // 5
    { hint: "Suppose B2 is a shaded cell.\nNow the 0 at A2 has shaded squares with more cells than that. So B2 is a white cell.",
      set: [[9,2]] },
    // 6
    { hint: "Suppose E2 is a shaded cell.\nNow the 0 at E1 has shaded squares with more cells than that. So E2 is a white cell.",
      set: [[12,2]] },
    // 7
    { hint: "Suppose G2 is a shaded cell.\nNow the 0 at H2 has shaded squares with more cells than that. So G2 is a white cell.",
      set: [[14,2]] },
    // 8
    { hint: "Suppose A3 is a shaded cell.\nNow the 0 at A2 has shaded squares with more cells than that. So A3 is a white cell.",
      set: [[16,2]] },
    // 9
    { hint: "Suppose C3 is a shaded cell.\nNow the 0 at C4 has shaded squares with more cells than that. So C3 is a white cell.",
      set: [[18,2]] },
    // 10
    { hint: "Suppose F3 is a white cell.\nNow the 4 at F2 can not get shaded squares with that many cells. So F3 is a shaded cell.",
      set: [[21,1]] },
    // 11
    { hint: "Suppose G3 is a shaded cell.\nNow the 1 at H3 has shaded squares with more cells than that. So G3 is a white cell.",
      set: [[22,2]] },
    // 12
    { hint: "Suppose D4 is a shaded cell.\nNow the 0 at C4 has shaded squares with more cells than that. So D4 is a white cell.",
      set: [[27,2]] },
    // 13
    { hint: "Suppose E3 is a white cell.\nNow the 4 at D3 can not get shaded squares with that many cells. So E3 is a shaded cell.",
      set: [[20,1]] },
    // 14
    { hint: "Suppose H4 is a white cell.\nNow the 1 at H3 can not get shaded squares with that many cells. So H4 is a shaded cell.",
      set: [[31,1]] },
    // 15
    { hint: "Suppose C5 is a shaded cell.\nNow the 0 at C4 has shaded squares with more cells than that. So C5 is a white cell.",
      set: [[34,2]] },
    // 16
    { hint: "Suppose D5 is a shaded cell.\nNow the 0 at D6 has shaded squares with more cells than that. So D5 is a white cell.",
      set: [[35,2]] },
    // 17
    { hint: "Suppose E5 is a shaded cell.\nNow the 0 at E6 has shaded squares with more cells than that. So E5 is a white cell.",
      set: [[36,2]] },
    // 18
    { hint: "Suppose F4 is a white cell.\nNow the 4 at F2 can not get shaded squares with that many cells. So F4 is a shaded cell.",
      set: [[29,1]] },
    // 19
    { hint: "Shaded areas are squares. Three shaded cells in a 2×2 block need the fourth.",
      set: [[28,1]] },
    // 20
    { hint: "Shaded areas are squares. This cell would make an L shape.",
      set: [[37,2]] },
    // 21
    { hint: "Suppose D2 is a shaded cell.\nNow the 4 at D3 has shaded squares with more cells than that. So D2 is a white cell.",
      set: [[11,2]] },
    // 22
    { hint: "Suppose C1 is a white cell.\nNow the 1 at C2 can not get shaded squares with that many cells. So C1 is a shaded cell.",
      set: [[2,1]] },
    // 23
    { hint: "Suppose B1 is a shaded cell.\nNow the shaded area at B1 is closed, but it is not a square. So B1 is a white cell.",
      set: [[1,2]] },
    // 24
    { hint: "Suppose G5 is a shaded cell.\nNow the 5 at G4 has shaded squares with more cells than that. So G5 is a white cell.",
      set: [[38,2]] },
    // 25
    { hint: "Suppose H5 is a shaded cell.\nNow the 1 at H3 has shaded squares with more cells than that. So H5 is a white cell.",
      set: [[39,2]] },
    // 26
    { hint: "Suppose C6 is a shaded cell.\nNow the 0 at D6 has shaded squares with more cells than that. So C6 is a white cell.",
      set: [[42,2]] },
    // 27
    { hint: "Suppose F6 is a shaded cell.\nNow the 0 at E6 has shaded squares with more cells than that. So F6 is a white cell.",
      set: [[45,2]] },
    // 28
    { hint: "Suppose D7 is a shaded cell.\nNow the 0 at D6 has shaded squares with more cells than that. So D7 is a white cell.",
      set: [[51,2]] },
    // 29
    { hint: "Suppose E7 is a shaded cell.\nNow the 0 at E6 has shaded squares with more cells than that. So E7 is a white cell.",
      set: [[52,2]] },
    // 30
    { hint: "Suppose G7 is a white cell.\nNow the 4 at F7 can not get shaded squares with that many cells. So G7 is a shaded cell.",
      set: [[54,1]] },
    // 31
    { hint: "Suppose C8 is a shaded cell.\nNow the 0 at D8 has shaded squares with more cells than that. So C8 is a white cell.",
      set: [[58,2]] },
    // 32
    { hint: "Suppose A6 is a white cell.\nNow the 4 at A7 can not get shaded squares with that many cells. So A6 is a shaded cell.",
      set: [[40,1]] },
    // 33
    { hint: "Suppose B6 is a white cell.\nNow the 4 at B7 can not get shaded squares with that many cells. So B6 is a shaded cell.",
      set: [[41,1]] },
    // 34
    { hint: "Suppose E8 is a shaded cell.\nNow the 0 at D8 has shaded squares with more cells than that. So E8 is a white cell.",
      set: [[60,2]] },
    // 35
    { hint: "Suppose G8 is a shaded cell.\nNow the 0 at F8 has shaded squares with more cells than that. So G8 is a white cell.",
      set: [[62,2]] },
    // 36
    { hint: "Suppose H7 is a white cell.\nNow the 4 at F7 can not get shaded squares with that many cells. So H7 is a shaded cell.",
      set: [[55,1]] },
    // 37
    { hint: "Shaded areas are squares. This cell would make an L shape.",
      set: [[63,2]] },
    // 38
    { hint: "Suppose G6 is a white cell.\nNow the 4 at F7 can not get shaded squares with that many cells. So G6 is a shaded cell.",
      set: [[46,1]] },
    // 39
    { hint: "Shaded areas are squares. Three shaded cells in a 2×2 block need the fourth.",
      set: [[47,1]] },
    // 40
    { hint: "Suppose A5 is a white cell.\nThen B5 is a white cell, since shaded areas are squares. This cell would make an L shape.\nNow the shaded area at A6 is closed, but it is not a square. So A5 is a shaded cell.",
      set: [[32,1]] },
    // 41
    { hint: "Shaded areas are squares. Three shaded cells in a 2×2 block need the fourth.",
      set: [[33,1]] },
    // 42
    { hint: "Shaded areas are squares. This cell would make an L shape.",
      set: [[24,2]] },
    // 43
    { hint: "Suppose B3 is a white cell.\nNow the 5 at B4 can not get shaded squares with that many cells. So B3 is a shaded cell.",
      set: [[17,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
