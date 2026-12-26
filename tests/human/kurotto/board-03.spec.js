// Kurotto, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kurotto', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoia3Vyb3R0byIsImQiOnsiciI6NywiYyI6NywiZyI6Ii4uLi4uLi4uLi4wNC4uLi4uLi4uMDEuLi4uLi4uLi4uLi4uLjAwLi4uLi4uMDUwMS4uLi4uLi4uMDEuLi4uLi4wMy4uLi4wMC4uLi4wMC4uLi4wMDAxLi4uLi4uLi4wMC4uIn19',
  steps: [
    // 1
    { hint: "Suppose E2 is a shaded cell.\nNow the 0 at E3 has more shaded cells than that. So E2 is a white cell.",
      set: [[11,2]] },
    // 2
    { hint: "Suppose D3 is a shaded cell.\nNow the 0 at E3 has more shaded cells than that. So D3 is a white cell.",
      set: [[17,2]] },
    // 3
    { hint: "Suppose F3 is a shaded cell.\nNow the 0 at E3 has more shaded cells than that. So F3 is a white cell.",
      set: [[19,2]] },
    // 4
    { hint: "Suppose E4 is a shaded cell.\nNow the 0 at E3 has more shaded cells than that. So E4 is a white cell.",
      set: [[25,2]] },
    // 5
    { hint: "Suppose D5 is a shaded cell.\nNow the 0 at D6 has more shaded cells than that. So D5 is a white cell.",
      set: [[31,2]] },
    // 6
    { hint: "Suppose G5 is a shaded cell.\nNow the 0 at G6 has more shaded cells than that. So G5 is a white cell.",
      set: [[34,2]] },
    // 7
    { hint: "Suppose B6 is a shaded cell.\nNow the 0 at A6 has more shaded cells than that. So B6 is a white cell.",
      set: [[36,2]] },
    // 8
    { hint: "Suppose C6 is a shaded cell.\nNow the 0 at D6 has more shaded cells than that. So C6 is a white cell.",
      set: [[37,2]] },
    // 9
    { hint: "Suppose E6 is a shaded cell.\nNow the 0 at D6 has more shaded cells than that. So E6 is a white cell.",
      set: [[39,2]] },
    // 10
    { hint: "Suppose F4 is a white cell.\nNow the 3 at E5 can not get that many shaded cells. So F4 is a shaded cell.",
      set: [[26,1]] },
    // 11
    { hint: "Suppose F5 is a white cell.\nNow the 3 at E5 can not get that many shaded cells. So F5 is a shaded cell.",
      set: [[33,1]] },
    // 12
    { hint: "Suppose F6 is a shaded cell.\nNow the 0 at G6 has more shaded cells than that. So F6 is a white cell.",
      set: [[40,2]] },
    // 13
    { hint: "Suppose G4 is a white cell.\nNow the 3 at E5 can not get that many shaded cells. So G4 is a shaded cell.",
      set: [[27,1]] },
    // 14
    { hint: "Suppose G3 is a shaded cell.\nNow the 3 at E5 has more shaded cells than that. So G3 is a white cell.",
      set: [[20,2]] },
    // 15
    { hint: "Suppose E1 is a white cell.\nNow the 4 at F1 can not get that many shaded cells. So E1 is a shaded cell.",
      set: [[4,1]] },
    // 16
    { hint: "Suppose D1 is a shaded cell.\nNow the 1 at D2 has more shaded cells than that. So D1 is a white cell.",
      set: [[3,2]] },
    // 17
    { hint: "Suppose G1 is a white cell.\nNow the 4 at F1 can not get that many shaded cells. So G1 is a shaded cell.",
      set: [[6,1]] },
    // 18
    { hint: "Suppose C2 is a white cell.\nNow the 1 at D2 can not get that many shaded cells. So C2 is a shaded cell.",
      set: [[9,1]] },
    // 19
    { hint: "Suppose C1 is a shaded cell.\nNow the 1 at D2 has more shaded cells than that. So C1 is a white cell.",
      set: [[2,2]] },
    // 20
    { hint: "Suppose B2 is a shaded cell.\nNow the 1 at D2 has more shaded cells than that. So B2 is a white cell.",
      set: [[8,2]] },
    // 21
    { hint: "Suppose F2 is a white cell.\nNow the 4 at F1 can not get that many shaded cells. So F2 is a shaded cell.",
      set: [[12,1]] },
    // 22
    { hint: "Suppose G2 is a white cell.\nNow the 4 at F1 can not get that many shaded cells. So G2 is a shaded cell.",
      set: [[13,1]] },
    // 23
    { hint: "Suppose C3 is a shaded cell.\nNow the 1 at D2 has more shaded cells than that. So C3 is a white cell.",
      set: [[16,2]] },
    // 24
    { hint: "Suppose A3 is a white cell.\nNow the 5 at B4 can not get that many shaded cells. So A3 is a shaded cell.",
      set: [[14,1]] },
    // 25
    { hint: "Suppose A4 is a shaded cell.\nNow the 1 at A5 has more shaded cells than that. So A4 is a white cell.",
      set: [[21,2]] },
    // 26
    { hint: "Suppose A2 is a white cell.\nNow the 5 at B4 can not get that many shaded cells. So A2 is a shaded cell.",
      set: [[7,1]] },
    // 27
    { hint: "Suppose B3 is a white cell.\nNow the 5 at B4 can not get that many shaded cells. So B3 is a shaded cell.",
      set: [[15,1]] },
    // 28
    { hint: "Suppose B5 is a white cell.\nNow the 1 at A5 can not get that many shaded cells. So B5 is a shaded cell.",
      set: [[29,1]] },
    // 29
    { hint: "Suppose C5 is a shaded cell.\nNow the 1 at C4 has more shaded cells than that. So C5 is a white cell.",
      set: [[30,2]] },
    // 30
    { hint: "Suppose A1 is a white cell.\nNow the 5 at B4 can not get that many shaded cells. So A1 is a shaded cell.",
      set: [[0,1]] },
    // 31
    { hint: "Suppose B1 is a shaded cell.\nNow the 5 at B4 has more shaded cells than that. So B1 is a white cell.",
      set: [[1,2]] },
    // 32
    { hint: "Suppose D4 is a white cell.\nNow the 1 at C4 can not get that many shaded cells. So D4 is a shaded cell.",
      set: [[24,1]] },
    // 33
    { hint: "Suppose B7 is a white cell.\nNow the 1 at A7 can not get that many shaded cells. So B7 is a shaded cell.",
      set: [[43,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
