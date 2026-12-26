// Island, board 05 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('island', 5, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoiaXNsYW5kIiwiZCI6eyJyIjo5LCJjIjo5LCJnIjoiLi4uLi4uMDIuLi4uLi4uLi4uMDAuLi4uLi4wMjAxLi4wMzAzMDEuLjA2Li4wMy4uLi4wMTAwLi4wNC4uMDUwMDAxMDEuLi4uLi4uLi4uMDMuLi4uMDAuLi4uLi4uLi4uMDMwMC4uMDcwMDAxMDIuLjBiMDcuLjA3Li4wNy4uMDAuLi4uLi4uLi4uLi4wNy4uLi4uLi4uMDcwNzA3Li4wMDAwIn19',
  steps: [
    // 1
    { hint: "Suppose A1 is a white cell.\nNow the 0 at A2 reaches more white cells than that. So A1 is a shaded cell.",
      set: [[0,1]] },
    // 2
    { hint: "Suppose G1 is a shaded cell.\nNow the 3 at I2 can not reach that many white cells. So G1 is a white cell.",
      set: [[6,2]] },
    // 3
    { hint: "Suppose F1 is a white cell.\nNow the 1 at F2 reaches more white cells than that. So F1 is a shaded cell.",
      set: [[5,1]] },
    // 4
    { hint: "Suppose H1 is a shaded cell.\nNow the 3 at I2 can not reach that many white cells. So H1 is a white cell.",
      set: [[7,2]] },
    // 5
    { hint: "Suppose I1 is a shaded cell.\nNow the 3 at I2 can not reach that many white cells. So I1 is a white cell.",
      set: [[8,2]] },
    // 6
    { hint: "Suppose B2 is a white cell.\nNow the 0 at A2 reaches more white cells than that. So B2 is a shaded cell.",
      set: [[10,1]] },
    // 7
    { hint: "Suppose D2 is a shaded cell.\nNow the 2 at E2 can not reach that many white cells. So D2 is a white cell.",
      set: [[12,2]] },
    // 8
    { hint: "Suppose G2 is a white cell.\nNow the 1 at F2 reaches more white cells than that. So G2 is a shaded cell.",
      set: [[15,1]] },
    // 9
    { hint: "Suppose D3 is a shaded cell.\nNow the 3 at E3 can not reach that many white cells. So D3 is a white cell.",
      set: [[21,2]] },
    // 10
    { hint: "Suppose C1 is a white cell.\nNow the 2 at D1 reaches more white cells than that. So C1 is a shaded cell.",
      set: [[2,1]] },
    // 11
    { hint: "Suppose B1 is a white cell.\nNow B1 and D1 can no longer connect. So B1 is a shaded cell.",
      set: [[1,1]] },
    // 12
    { hint: "Suppose E1 is a white cell.\nNow the 2 at D1 reaches more white cells than that. So E1 is a shaded cell.",
      set: [[4,1]] },
    // 13
    { hint: "Suppose C2 is a white cell.\nNow the 2 at D1 reaches more white cells than that. So C2 is a shaded cell.",
      set: [[11,1]] },
    // 14
    { hint: "Suppose F3 is a shaded cell.\nNow the 1 at F2 can not reach that many white cells. So F3 is a white cell.",
      set: [[23,2]] },
    // 15
    { hint: "Suppose G3 is a white cell.\nNow the 1 at F2 reaches more white cells than that. So G3 is a shaded cell.",
      set: [[24,1]] },
    // 16
    { hint: "Suppose C4 is a shaded cell.\nNow the 6 at C3 can not reach that many white cells. So C4 is a white cell.",
      set: [[29,2]] },
    // 17
    { hint: "Suppose H4 is a shaded cell.\nNow the 1 at H3 can not reach that many white cells. So H4 is a white cell.",
      set: [[34,2]] },
    // 18
    { hint: "Suppose I4 is a white cell.\nNow the 1 at H3 reaches more white cells than that. So I4 is a shaded cell.",
      set: [[35,1]] },
    // 19
    { hint: "Suppose C5 is a shaded cell.\nNow the 6 at C3 can not reach that many white cells. So C5 is a white cell.",
      set: [[38,2]] },
    // 20
    { hint: "Suppose E5 is a white cell.\nNow the 0 at E4 reaches more white cells than that. So E5 is a shaded cell.",
      set: [[40,1]] },
    // 21
    { hint: "Suppose F5 is a white cell.\nNow the 1 at F4 reaches more white cells than that. So F5 is a shaded cell.",
      set: [[41,1]] },
    // 22
    { hint: "Suppose H5 is a white cell.\nNow the 1 at H3 reaches more white cells than that. So H5 is a shaded cell.",
      set: [[43,1]] },
    // 23
    { hint: "Suppose C6 is a shaded cell.\nNow the 3 at D6 can not reach that many white cells. So C6 is a white cell.",
      set: [[47,2]] },
    // 24
    { hint: "Suppose B5 is a white cell.\nNow the 5 at D4 reaches more white cells than that. So B5 is a shaded cell.",
      set: [[37,1]] },
    // 25
    { hint: "Suppose B6 is a white cell.\nNow the 5 at D4 reaches more white cells than that. So B6 is a shaded cell.",
      set: [[46,1]] },
    // 26
    { hint: "Suppose B3 is a shaded cell.\nNow the 6 at C3 can not reach that many white cells. So B3 is a white cell.",
      set: [[19,2]] },
    // 27
    { hint: "Suppose A4 is a white cell.\nNow the 1 at A3 reaches more white cells than that. So A4 is a shaded cell.",
      set: [[27,1]] },
    // 28
    { hint: "Suppose F6 is a white cell.\nNow the 0 at E6 reaches more white cells than that. So F6 is a shaded cell.",
      set: [[50,1]] },
    // 29
    { hint: "Suppose E7 is a white cell.\nNow the 0 at E6 reaches more white cells than that. So E7 is a shaded cell.",
      set: [[58,1]] },
    // 30
    { hint: "Suppose G7 is a shaded cell.\nNow the 7 at G6 can not reach that many white cells. So G7 is a white cell.",
      set: [[60,2]] },
    // 31
    { hint: "Suppose B8 is a white cell.\nNow the 0 at A8 reaches more white cells than that. So B8 is a shaded cell.",
      set: [[64,1]] },
    // 32
    { hint: "Suppose A6 is a shaded cell.\nNow the 2 at A7 can not reach that many white cells. So A6 is a white cell.",
      set: [[45,2]] },
    // 33
    { hint: "Suppose C8 is a shaded cell.\nNow the 7 at G6 can not reach that many white cells. So C8 is a white cell.",
      set: [[65,2]] },
    // 34
    { hint: "Suppose D8 is a shaded cell.\nNow the 7 at G6 can not reach that many white cells. So D8 is a white cell.",
      set: [[66,2]] },
    // 35
    { hint: "Suppose E8 is a shaded cell.\nNow the 7 at G6 can not reach that many white cells. So E8 is a white cell.",
      set: [[67,2]] },
    // 36
    { hint: "Suppose F8 is a shaded cell.\nNow the 7 at G6 can not reach that many white cells. So F8 is a white cell.",
      set: [[68,2]] },
    // 37
    { hint: "Suppose G8 is a shaded cell.\nNow the 7 at G6 can not reach that many white cells. So G8 is a white cell.",
      set: [[69,2]] },
    // 38
    { hint: "Suppose I8 is a white cell.\nNow the 0 at I9 reaches more white cells than that. So I8 is a shaded cell.",
      set: [[71,1]] },
    // 39
    { hint: "Suppose A9 is a white cell.\nNow the 0 at A8 reaches more white cells than that. So A9 is a shaded cell.",
      set: [[72,1]] },
    // 40
    { hint: "Suppose B7 is a shaded cell.\nNow D1 and A6 can no longer connect. So B7 is a white cell.",
      set: [[55,2]] },
    // 41
    { hint: "Suppose A5 is a white cell.\nNow the 2 at A7 reaches more white cells than that. So A5 is a shaded cell.",
      set: [[36,1]] },
    // 42
    { hint: "Suppose G9 is a white cell.\nNow the 0 at H9 reaches more white cells than that. So G9 is a shaded cell.",
      set: [[78,1]] },
    // 43
    { hint: "Suppose C9 is a shaded cell.\nNow the 7 at G6 can not reach that many white cells. So C9 is a white cell.",
      set: [[74,2]] },
    // 44
    { hint: "Suppose I7 is a white cell.\nNow the 7 at H7 reaches more white cells than that. So I7 is a shaded cell.",
      set: [[62,1]] },
    // 45
    { hint: "Suppose I5 is a shaded cell.\nNow the 1 at I6 can not reach that many white cells. So I5 is a white cell.",
      set: [[44,2]] },
    // 46
    { hint: "Suppose B9 is a white cell.\nNow the 7 at G6 reaches more white cells than that. So B9 is a shaded cell.",
      set: [[73,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
