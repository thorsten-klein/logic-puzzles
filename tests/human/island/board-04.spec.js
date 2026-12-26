// Island, board 04 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('island', 4, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiaXNsYW5kIiwiZCI6eyJyIjo4LCJjIjo4LCJnIjoiLi4uLi4uLi4uLjAzLi4wMTAyMDMuLjA1Li4wMDAxLi4uLjA1Li4wMzAzLi4wNC4uLi4wNi4uMDYuLi4uLi4wNDAzLi4wNC4uLi4wMy4uLi4wMy4uMDIuLjAzLi4uLjAyLi4uLi4uMDQuLjA0Li4uLi4uLi4uLi4uLi4wMi4uMDIifX0',
  steps: [
    // 1
    { hint: "Suppose E1 is a shaded cell.\nNow the 3 at F1 can not reach that many white cells. So E1 is a white cell.",
      set: [[4,2]] },
    // 2
    { hint: "Suppose C2 is a shaded cell.\nNow the 5 at B3 can not reach that many white cells. So C2 is a white cell.",
      set: [[10,2]] },
    // 3
    { hint: "Suppose E2 is a white cell.\nNow the 0 at F2 reaches more white cells than that. So E2 is a shaded cell.",
      set: [[12,1]] },
    // 4
    { hint: "Suppose D1 is a shaded cell.\nNow the 3 at F1 can not reach that many white cells. So D1 is a white cell.",
      set: [[3,2]] },
    // 5
    { hint: "Suppose C1 is a white cell.\nNow the 3 at F1 reaches more white cells than that. So C1 is a shaded cell.",
      set: [[2,1]] },
    // 6
    { hint: "Suppose G1 is a shaded cell.\nNow the 3 at F1 can not reach that many white cells. So G1 is a white cell.",
      set: [[6,2]] },
    // 7
    { hint: "Suppose H2 is a white cell.\nNow the 1 at H1 reaches more white cells than that. So H2 is a shaded cell.",
      set: [[15,1]] },
    // 8
    { hint: "Suppose A3 is a shaded cell.\nNow the 5 at B3 can not reach that many white cells. So A3 is a white cell.",
      set: [[16,2]] },
    // 9
    { hint: "Suppose C3 is a shaded cell.\nNow the 5 at D2 can not reach that many white cells. So C3 is a white cell.",
      set: [[18,2]] },
    // 10
    { hint: "Suppose F3 is a white cell.\nNow the 0 at F2 reaches more white cells than that. So F3 is a shaded cell.",
      set: [[21,1]] },
    // 11
    { hint: "Suppose A4 is a shaded cell.\nNow the 5 at B3 can not reach that many white cells. So A4 is a white cell.",
      set: [[24,2]] },
    // 12
    { hint: "Suppose A1 is a white cell.\nNow the 2 at A2 reaches more white cells than that. So A1 is a shaded cell.",
      set: [[0,1]] },
    // 13
    { hint: "Suppose C4 is a shaded cell.\nNow the 5 at D2 can not reach that many white cells. So C4 is a white cell.",
      set: [[26,2]] },
    // 14
    { hint: "Suppose B1 is a white cell.\nNow the 3 at B2 reaches more white cells than that. So B1 is a shaded cell.",
      set: [[1,1]] },
    // 15
    { hint: "Suppose E4 is a shaded cell.\nNow the 3 at E3 can not reach that many white cells. So E4 is a white cell.",
      set: [[28,2]] },
    // 16
    { hint: "Suppose G4 is a shaded cell.\nNow the 4 at G3 can not reach that many white cells. So G4 is a white cell.",
      set: [[30,2]] },
    // 17
    { hint: "Suppose B5 is a shaded cell.\nNow the 6 at B4 can not reach that many white cells. So B5 is a white cell.",
      set: [[33,2]] },
    // 18
    { hint: "Suppose D5 is a white cell.\nNow the 4 at C5 reaches more white cells than that. So D5 is a shaded cell.",
      set: [[35,1]] },
    // 19
    { hint: "Suppose F4 is a shaded cell.\nNow the 3 at E3 can not reach that many white cells. So F4 is a white cell.",
      set: [[29,2]] },
    // 20
    { hint: "Suppose E5 is a white cell.\nNow the 3 at E3 reaches more white cells than that. So E5 is a shaded cell.",
      set: [[36,1]] },
    // 21
    { hint: "Suppose G5 is a white cell.\nNow the 3 at E3 reaches more white cells than that. So G5 is a shaded cell.",
      set: [[38,1]] },
    // 22
    { hint: "Suppose H3 is a shaded cell.\nNow the 4 at G3 can not reach that many white cells. So H3 is a white cell.",
      set: [[23,2]] },
    // 23
    { hint: "Suppose H5 is a white cell.\nNow the 4 at H4 reaches more white cells than that. So H5 is a shaded cell.",
      set: [[39,1]] },
    // 24
    { hint: "Suppose B6 is a white cell.\nNow the 6 at B4 reaches more white cells than that. So B6 is a shaded cell.",
      set: [[41,1]] },
    // 25
    { hint: "Suppose F6 is a white cell.\nNow the 3 at F5 reaches more white cells than that. So F6 is a shaded cell.",
      set: [[45,1]] },
    // 26
    { hint: "Suppose A7 is a shaded cell.\nNow the 3 at A6 can not reach that many white cells. So A7 is a white cell.",
      set: [[48,2]] },
    // 27
    { hint: "Suppose C7 is a shaded cell.\nNow the 2 at C6 can not reach that many white cells. So C7 is a white cell.",
      set: [[50,2]] },
    // 28
    { hint: "Suppose B7 is a white cell.\nNow the 2 at C6 reaches more white cells than that. So B7 is a shaded cell.",
      set: [[49,1]] },
    // 29
    { hint: "Suppose E7 is a shaded cell.\nNow the 3 at E6 can not reach that many white cells. So E7 is a white cell.",
      set: [[52,2]] },
    // 30
    { hint: "Suppose A8 is a shaded cell.\nNow the 3 at A6 can not reach that many white cells. So A8 is a white cell.",
      set: [[56,2]] },
    // 31
    { hint: "Suppose B8 is a shaded cell.\nNow the 3 at A6 can not reach that many white cells. So B8 is a white cell.",
      set: [[57,2]] },
    // 32
    { hint: "Suppose C8 is a white cell.\nNow the 3 at A6 reaches more white cells than that. So C8 is a shaded cell.",
      set: [[58,1]] },
    // 33
    { hint: "Suppose D6 is a shaded cell.\nNow the 2 at C6 can not reach that many white cells. So D6 is a white cell.",
      set: [[43,2]] },
    // 34
    { hint: "Suppose G7 is a shaded cell.\nNow the 4 at F7 can not reach that many white cells. So G7 is a white cell.",
      set: [[54,2]] },
    // 35
    { hint: "Suppose E8 is a shaded cell.\nNow the 3 at E6 can not reach that many white cells. So E8 is a white cell.",
      set: [[60,2]] },
    // 36
    { hint: "Suppose D8 is a white cell.\nNow the 3 at E6 reaches more white cells than that. So D8 is a shaded cell.",
      set: [[59,1]] },
    // 37
    { hint: "Suppose G8 is a white cell.\nNow the 2 at F8 reaches more white cells than that. So G8 is a shaded cell.",
      set: [[62,1]] },
    // 38
    { hint: "Suppose H7 is a shaded cell.\nNow D1 and H8 can no longer connect. So H7 is a white cell.",
      set: [[55,2]] },
    // 39
    { hint: "Suppose G6 is a white cell.\nNow the 2 at H6 reaches more white cells than that. So G6 is a shaded cell.",
      set: [[46,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
