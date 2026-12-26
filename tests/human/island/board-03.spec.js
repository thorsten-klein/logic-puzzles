// Island, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('island', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiaXNsYW5kIiwiZCI6eyJyIjo3LCJjIjo3LCJnIjoiLi4wNC4uLi4uLi4uLi4uLi4uMDMuLi4uLi4uLjAxLi4wMTAzLi4wNS4uMDAwMTA2Li4uLjA1Li4wMDAzLi4wNjAzMDEuLi4uMDQuLi4uLi4uLi4uMDEuLjA0MDQuLjAzLi4ifX0',
  steps: [
    // 1
    { hint: "Suppose B3 is a shaded cell.\nNow the 1 at C3 can not reach that many white cells. So B3 is a white cell.",
      set: [[15,2]] },
    // 2
    { hint: "Suppose A2 is a white cell.\nNow the 1 at A3 reaches more white cells than that. So A2 is a shaded cell.",
      set: [[7,1]] },
    // 3
    { hint: "Suppose C1 is a shaded cell.\nNow the 4 at B1 can not reach that many white cells. So C1 is a white cell.",
      set: [[2,2]] },
    // 4
    { hint: "Suppose B2 is a white cell.\nNow the 1 at A3 reaches more white cells than that. So B2 is a shaded cell.",
      set: [[8,1]] },
    // 5
    { hint: "Suppose D1 is a shaded cell.\nNow the 4 at B1 can not reach that many white cells. So D1 is a white cell.",
      set: [[3,2]] },
    // 6
    { hint: "Suppose C5 is a shaded cell.\nNow the 3 at B5 can not reach that many white cells. So C5 is a white cell.",
      set: [[30,2]] },
    // 7
    { hint: "Suppose A6 is a white cell.\nNow the 0 at A5 reaches more white cells than that. So A6 is a shaded cell.",
      set: [[35,1]] },
    // 8
    { hint: "Suppose C6 is a shaded cell.\nNow the 3 at B5 can not reach that many white cells. So C6 is a white cell.",
      set: [[37,2]] },
    // 9
    { hint: "Suppose D6 is a shaded cell.\nNow the 3 at B5 can not reach that many white cells. So D6 is a white cell.",
      set: [[38,2]] },
    // 10
    { hint: "Suppose E6 is a white cell.\nNow the 3 at B5 reaches more white cells than that. So E6 is a shaded cell.",
      set: [[39,1]] },
    // 11
    { hint: "Suppose E3 is a shaded cell.\nNow the 6 at C4 can not reach that many white cells. So E3 is a white cell.",
      set: [[18,2]] },
    // 12
    { hint: "Suppose D2 is a white cell.\nNow the 3 at D3 reaches more white cells than that. So D2 is a shaded cell.",
      set: [[10,1]] },
    // 13
    { hint: "Suppose E1 is a shaded cell.\nNow the 4 at B1 can not reach that many white cells. So E1 is a white cell.",
      set: [[4,2]] },
    // 14
    { hint: "Suppose F1 is a white cell.\nNow the 3 at C2 reaches more white cells than that. So F1 is a shaded cell.",
      set: [[5,1]] },
    // 15
    { hint: "Suppose E2 is a white cell.\nNow the 4 at B1 reaches more white cells than that. So E2 is a shaded cell.",
      set: [[11,1]] },
    // 16
    { hint: "Suppose A1 is a shaded cell.\nNow the 4 at B1 can not reach that many white cells. So A1 is a white cell.",
      set: [[0,2]] },
    // 17
    { hint: "Suppose D4 is a shaded cell.\nNow the 3 at D3 can not reach that many white cells. So D4 is a white cell.",
      set: [[24,2]] },
    // 18
    { hint: "Suppose E4 is a shaded cell.\nNow the 3 at D3 can not reach that many white cells. So E4 is a white cell.",
      set: [[25,2]] },
    // 19
    { hint: "Suppose G4 is a shaded cell.\nNow the 5 at F4 can not reach that many white cells. So G4 is a white cell.",
      set: [[27,2]] },
    // 20
    { hint: "Suppose G5 is a white cell.\nNow the 1 at F5 reaches more white cells than that. So G5 is a shaded cell.",
      set: [[34,1]] },
    // 21
    { hint: "Suppose G3 is a shaded cell.\nNow the 5 at F4 can not reach that many white cells. So G3 is a white cell.",
      set: [[20,2]] },
    // 22
    { hint: "Suppose F2 is a white cell.\nNow the 5 at F3 reaches more white cells than that. So F2 is a shaded cell.",
      set: [[12,1]] },
    // 23
    { hint: "Suppose G2 is a white cell.\nNow the 5 at F3 reaches more white cells than that. So G2 is a shaded cell.",
      set: [[13,1]] },
    // 24
    { hint: "Suppose G1 is a white cell.\nNow A1 and G1 can no longer connect. So G1 is a shaded cell.",
      set: [[6,1]] },
    // 25
    { hint: "Suppose F6 is a shaded cell.\nNow the 1 at F5 can not reach that many white cells. So F6 is a white cell.",
      set: [[40,2]] },
    // 26
    { hint: "Suppose G6 is a white cell.\nNow the 1 at F5 reaches more white cells than that. So G6 is a shaded cell.",
      set: [[41,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
