// Island, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('island', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiaXNsYW5kIiwiZCI6eyJyIjo2LCJjIjo2LCJnIjoiLi4uLjAyLi4wMC4uMDIuLjAyLi4wMDAwLi4wMi4uLi4wMi4uLi4uLi4uMDMuLjAxMDAwMDAxLi4wMi4uLi4wMC4uLi4uLi4uIn19',
  steps: [
    // 1
    { hint: "Suppose D1 is a white cell.\nNow the 0 at E1 reaches more white cells than that. So D1 is a shaded cell.",
      set: [[3,1]] },
    // 2
    { hint: "Suppose B1 is a shaded cell.\nNow the 2 at C1 can not reach that many white cells. So B1 is a white cell.",
      set: [[1,2]] },
    // 3
    { hint: "Suppose F1 is a white cell.\nNow the 0 at E1 reaches more white cells than that. So F1 is a shaded cell.",
      set: [[5,1]] },
    // 4
    { hint: "Suppose D2 is a white cell.\nNow the 0 at E2 reaches more white cells than that. So D2 is a shaded cell.",
      set: [[9,1]] },
    // 5
    { hint: "Suppose F3 is a white cell.\nNow the 0 at F2 reaches more white cells than that. So F3 is a shaded cell.",
      set: [[17,1]] },
    // 6
    { hint: "Suppose D3 is a shaded cell.\nNow the 2 at E3 can not reach that many white cells. So D3 is a white cell.",
      set: [[15,2]] },
    // 7
    { hint: "Suppose A4 is a white cell.\nNow the 0 at A5 reaches more white cells than that. So A4 is a shaded cell.",
      set: [[18,1]] },
    // 8
    { hint: "Suppose B4 is a white cell.\nNow the 0 at B5 reaches more white cells than that. So B4 is a shaded cell.",
      set: [[19,1]] },
    // 9
    { hint: "Suppose C3 is a shaded cell.\nNow B1 and E1 can no longer connect. So C3 is a white cell.",
      set: [[14,2]] },
    // 10
    { hint: "Suppose B2 is a white cell.\nNow the 2 at C2 reaches more white cells than that. So B2 is a shaded cell.",
      set: [[7,1]] },
    // 11
    { hint: "Suppose A1 is a shaded cell.\nNow the 2 at C1 can not reach that many white cells. So A1 is a white cell.",
      set: [[0,2]] },
    // 12
    { hint: "Suppose A3 is a white cell.\nNow the 2 at A2 reaches more white cells than that. So A3 is a shaded cell.",
      set: [[12,1]] },
    // 13
    { hint: "Suppose C4 is a white cell.\nNow the 2 at C2 reaches more white cells than that. So C4 is a shaded cell.",
      set: [[20,1]] },
    // 14
    { hint: "Suppose E4 is a white cell.\nNow the 2 at E3 reaches more white cells than that. So E4 is a shaded cell.",
      set: [[22,1]] },
    // 15
    { hint: "Suppose D5 is a shaded cell.\nNow A1 and F4 can no longer connect. So D5 is a white cell.",
      set: [[27,2]] },
    // 16
    { hint: "Suppose F5 is a shaded cell.\nNow A1 and F4 can no longer connect. So F5 is a white cell.",
      set: [[29,2]] },
    // 17
    { hint: "Suppose A6 is a white cell.\nNow the 0 at A5 reaches more white cells than that. So A6 is a shaded cell.",
      set: [[30,1]] },
    // 18
    { hint: "Suppose C6 is a white cell.\nNow the 1 at C5 reaches more white cells than that. So C6 is a shaded cell.",
      set: [[32,1]] },
    // 19
    { hint: "Suppose D6 is a white cell.\nNow the 3 at D4 reaches more white cells than that. So D6 is a shaded cell.",
      set: [[33,1]] },
    // 20
    { hint: "Suppose E6 is a white cell.\nNow the 2 at E5 reaches more white cells than that. So E6 is a shaded cell.",
      set: [[34,1]] },
    // 21
    { hint: "Suppose F6 is a white cell.\nNow the 1 at F4 reaches more white cells than that. So F6 is a shaded cell.",
      set: [[35,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
