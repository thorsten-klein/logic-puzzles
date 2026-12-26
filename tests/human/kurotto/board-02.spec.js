// Kurotto, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kurotto', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoia3Vyb3R0byIsImQiOnsiciI6NiwiYyI6NiwiZyI6Ii4uLi4uLjAxMDIwMi4uMDEuLi4uLi4uLjAyMDIuLi4uLi4uLi4uMDEuLi4uMDAuLjAxLi4uLi4uLi4wMS4uMDEuLjAxLi4uLiJ9fQ',
  steps: [
    // 1
    { hint: "Suppose A2 is a white cell.\nNow the 2 at A3 can not get that many shaded cells. So A2 is a shaded cell.",
      set: [[6,1]] },
    // 2
    { hint: "Suppose A1 is a shaded cell.\nNow the 1 at B2 has more shaded cells than that. So A1 is a white cell.",
      set: [[0,2]] },
    // 3
    { hint: "Suppose B1 is a shaded cell.\nNow the 1 at B2 has more shaded cells than that. So B1 is a white cell.",
      set: [[1,2]] },
    // 4
    { hint: "Suppose C2 is a shaded cell.\nNow the 1 at B2 has more shaded cells than that. So C2 is a white cell.",
      set: [[8,2]] },
    // 5
    { hint: "Suppose E2 is a white cell.\nNow the 2 at E1 can not get that many shaded cells. So E2 is a shaded cell.",
      set: [[10,1]] },
    // 6
    { hint: "Suppose D2 is a shaded cell.\nNow the 1 at D1 has more shaded cells than that. So D2 is a white cell.",
      set: [[9,2]] },
    // 7
    { hint: "Suppose C1 is a white cell.\nNow the 1 at D1 can not get that many shaded cells. So C1 is a shaded cell.",
      set: [[2,1]] },
    // 8
    { hint: "Suppose F2 is a white cell.\nNow the 2 at F1 can not get that many shaded cells. So F2 is a shaded cell.",
      set: [[11,1]] },
    // 9
    { hint: "Suppose C3 is a white cell.\nNow the 2 at B3 can not get that many shaded cells. So C3 is a shaded cell.",
      set: [[14,1]] },
    // 10
    { hint: "Suppose E3 is a shaded cell.\nNow the 2 at E1 has more shaded cells than that. So E3 is a white cell.",
      set: [[16,2]] },
    // 11
    { hint: "Suppose F3 is a shaded cell.\nNow the 2 at E1 has more shaded cells than that. So F3 is a white cell.",
      set: [[17,2]] },
    // 12
    { hint: "Suppose A4 is a white cell.\nNow the 2 at A3 can not get that many shaded cells. So A4 is a shaded cell.",
      set: [[18,1]] },
    // 13
    { hint: "Suppose C4 is a shaded cell.\nNow the 1 at B4 has more shaded cells than that. So C4 is a white cell.",
      set: [[20,2]] },
    // 14
    { hint: "Suppose D3 is a white cell.\nNow the 2 at B3 can not get that many shaded cells. So D3 is a shaded cell.",
      set: [[15,1]] },
    // 15
    { hint: "Suppose D4 is a shaded cell.\nNow the 2 at B3 has more shaded cells than that. So D4 is a white cell.",
      set: [[21,2]] },
    // 16
    { hint: "Suppose F4 is a shaded cell.\nNow the 0 at E4 has more shaded cells than that. So F4 is a white cell.",
      set: [[23,2]] },
    // 17
    { hint: "Suppose B5 is a shaded cell.\nNow the 1 at B4 has more shaded cells than that. So B5 is a white cell.",
      set: [[25,2]] },
    // 18
    { hint: "Suppose E5 is a shaded cell.\nNow the 0 at E4 has more shaded cells than that. So E5 is a white cell.",
      set: [[28,2]] },
    // 19
    { hint: "Suppose A6 is a shaded cell.\nNow the 1 at A5 has more shaded cells than that. So A6 is a white cell.",
      set: [[30,2]] },
    // 20
    { hint: "Suppose C6 is a white cell.\nNow the 1 at B6 can not get that many shaded cells. So C6 is a shaded cell.",
      set: [[32,1]] },
    // 21
    { hint: "Suppose C5 is a shaded cell.\nNow the 1 at B6 has more shaded cells than that. So C5 is a white cell.",
      set: [[26,2]] },
    // 22
    { hint: "Suppose D5 is a shaded cell.\nNow the 1 at D6 has more shaded cells than that. So D5 is a white cell.",
      set: [[27,2]] },
    // 23
    { hint: "Suppose E6 is a shaded cell.\nNow the 1 at D6 has more shaded cells than that. So E6 is a white cell.",
      set: [[34,2]] },
    // 24
    { hint: "Suppose F6 is a white cell.\nNow the 1 at F5 can not get that many shaded cells. So F6 is a shaded cell.",
      set: [[35,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
