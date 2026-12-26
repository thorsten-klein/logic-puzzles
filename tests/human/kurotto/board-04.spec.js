// Kurotto, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kurotto', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoia3Vyb3R0byIsImQiOnsiciI6NywiYyI6NywiZyI6Ii4uLi4uLi4uLi4uLjA3MDIuLjAxLi4uLi4uMDAwMC4uLi4uLi4uLi4uLi4uLi4wMTA3Li4uLi4uLi4wMy4uLi4wOC4uLi4wMy4uLi4wMS4uMDguLjAyLi4uLi4uLi4uLjAwIn19',
  steps: [
    // 1
    { hint: "Suppose F1 is a white cell.\nNow the 7 at G1 can not get that many shaded cells. So F1 is a shaded cell.",
      set: [[5,1]] },
    // 2
    { hint: "Suppose F2 is a shaded cell.\nNow the 0 at G2 has more shaded cells than that. So F2 is a white cell.",
      set: [[12,2]] },
    // 3
    { hint: "Suppose E1 is a white cell.\nNow the 7 at G1 can not get that many shaded cells. So E1 is a shaded cell.",
      set: [[4,1]] },
    // 4
    { hint: "Suppose B3 is a shaded cell.\nNow the 0 at A3 has more shaded cells than that. So B3 is a white cell.",
      set: [[15,2]] },
    // 5
    { hint: "Suppose G3 is a shaded cell.\nNow the 0 at G2 has more shaded cells than that. So G3 is a white cell.",
      set: [[20,2]] },
    // 6
    { hint: "Suppose A4 is a shaded cell.\nNow the 0 at A3 has more shaded cells than that. So A4 is a white cell.",
      set: [[21,2]] },
    // 7
    { hint: "Suppose B6 is a white cell.\nNow the 3 at A6 can not get that many shaded cells. So B6 is a shaded cell.",
      set: [[36,1]] },
    // 8
    { hint: "Suppose C6 is a shaded cell.\nNow the 1 at D6 has more shaded cells than that. So C6 is a white cell.",
      set: [[37,2]] },
    // 9
    { hint: "Suppose G6 is a shaded cell.\nNow the 0 at G7 has more shaded cells than that. So G6 is a white cell.",
      set: [[41,2]] },
    // 10
    { hint: "Suppose F5 is a white cell.\nNow the 8 at F6 can not get that many shaded cells. So F5 is a shaded cell.",
      set: [[33,1]] },
    // 11
    { hint: "Suppose B7 is a white cell.\nNow the 3 at A6 can not get that many shaded cells. So B7 is a shaded cell.",
      set: [[43,1]] },
    // 12
    { hint: "Suppose C7 is a shaded cell.\nNow the 2 at A7 has more shaded cells than that. So C7 is a white cell.",
      set: [[44,2]] },
    // 13
    { hint: "Suppose F4 is a white cell.\nNow the 8 at F6 can not get that many shaded cells. So F4 is a shaded cell.",
      set: [[26,1]] },
    // 14
    { hint: "Suppose A5 is a white cell.\nNow the 3 at A6 can not get that many shaded cells. So A5 is a shaded cell.",
      set: [[28,1]] },
    // 15
    { hint: "Suppose B4 is a shaded cell.\nNow the 3 at B5 has more shaded cells than that. So B4 is a white cell.",
      set: [[22,2]] },
    // 16
    { hint: "Suppose C5 is a shaded cell.\nNow the 3 at B5 has more shaded cells than that. So C5 is a white cell.",
      set: [[30,2]] },
    // 17
    { hint: "Suppose C3 is a white cell.\nNow the 1 at C4 can not get that many shaded cells. So C3 is a shaded cell.",
      set: [[16,1]] },
    // 18
    { hint: "Suppose C1 is a shaded cell.\nNow the 1 at C2 has more shaded cells than that. So C1 is a white cell.",
      set: [[2,2]] },
    // 19
    { hint: "Suppose B2 is a shaded cell.\nNow the 1 at C2 has more shaded cells than that. So B2 is a white cell.",
      set: [[8,2]] },
    // 20
    { hint: "Suppose A1 is a white cell.\nNow the 2 at A2 can not get that many shaded cells. So A1 is a shaded cell.",
      set: [[0,1]] },
    // 21
    { hint: "Suppose B1 is a white cell.\nNow the 2 at A2 can not get that many shaded cells. So B1 is a shaded cell.",
      set: [[1,1]] },
    // 22
    { hint: "Suppose D2 is a shaded cell.\nNow the 1 at C2 has more shaded cells than that. So D2 is a white cell.",
      set: [[10,2]] },
    // 23
    { hint: "Suppose E2 is a white cell.\nNow the 7 at G1 can not get that many shaded cells. So E2 is a shaded cell.",
      set: [[11,1]] },
    // 24
    { hint: "Suppose D3 is a shaded cell.\nNow the 1 at C2 has more shaded cells than that. So D3 is a white cell.",
      set: [[17,2]] },
    // 25
    { hint: "Suppose E3 is a white cell.\nNow the 7 at G1 can not get that many shaded cells. So E3 is a shaded cell.",
      set: [[18,1]] },
    // 26
    { hint: "Suppose E4 is a white cell.\nNow the 7 at D4 can not get that many shaded cells. So E4 is a shaded cell.",
      set: [[25,1]] },
    // 27
    { hint: "Suppose D1 is a shaded cell.\nNow the 7 at G1 has more shaded cells than that. So D1 is a white cell.",
      set: [[3,2]] },
    // 28
    { hint: "Suppose F3 is a shaded cell.\nNow the 7 at G1 has more shaded cells than that. So F3 is a white cell.",
      set: [[19,2]] },
    // 29
    { hint: "Suppose G4 is a shaded cell.\nNow the 7 at G1 has more shaded cells than that. So G4 is a white cell.",
      set: [[27,2]] },
    // 30
    { hint: "Suppose D5 is a shaded cell.\nNow the 7 at D4 has more shaded cells than that. So D5 is a white cell.",
      set: [[31,2]] },
    // 31
    { hint: "Suppose G5 is a shaded cell.\nNow the 7 at G1 has more shaded cells than that. So G5 is a white cell.",
      set: [[34,2]] },
    // 32
    { hint: "Suppose E6 is a white cell.\nNow the 8 at E5 can not get that many shaded cells. So E6 is a shaded cell.",
      set: [[39,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
