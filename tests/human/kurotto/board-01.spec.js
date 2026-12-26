// Kurotto, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kurotto', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoia3Vyb3R0byIsImQiOnsiciI6NSwiYyI6NSwiZyI6Ii4uLi4wNDAzLi4uLi4uMDEuLi4uLi4wNS4uLi4uLjA0Li4uLi4uMDMuLi4uLi4wMi4uIn19',
  steps: [
    // 1
    { hint: "Suppose B1 is a white cell.\nNow the 4 at C1 can not get that many shaded cells. So B1 is a shaded cell.",
      set: [[1,1]] },
    // 2
    { hint: "Suppose A2 is a white cell.\nNow the 4 at C1 can not get that many shaded cells. So A2 is a shaded cell.",
      set: [[5,1]] },
    // 3
    { hint: "Suppose B2 is a shaded cell.\nNow the 1 at C2 has more shaded cells than that. So B2 is a white cell.",
      set: [[6,2]] },
    // 4
    { hint: "Suppose A1 is a white cell.\nNow the 4 at C1 can not get that many shaded cells. So A1 is a shaded cell.",
      set: [[0,1]] },
    // 5
    { hint: "Suppose A3 is a white cell.\nNow the 4 at C1 can not get that many shaded cells. So A3 is a shaded cell.",
      set: [[10,1]] },
    // 6
    { hint: "Suppose B4 is a shaded cell.\nNow the 4 at A4 has more shaded cells than that. So B4 is a white cell.",
      set: [[16,2]] },
    // 7
    { hint: "Suppose C3 is a white cell.\nNow the 5 at B3 can not get that many shaded cells. So C3 is a shaded cell.",
      set: [[12,1]] },
    // 8
    { hint: "Suppose D2 is a shaded cell.\nNow the 1 at C2 has more shaded cells than that. So D2 is a white cell.",
      set: [[8,2]] },
    // 9
    { hint: "Suppose E1 is a white cell.\nNow the 3 at D1 can not get that many shaded cells. So E1 is a shaded cell.",
      set: [[4,1]] },
    // 10
    { hint: "Suppose E2 is a white cell.\nNow the 3 at D1 can not get that many shaded cells. So E2 is a shaded cell.",
      set: [[9,1]] },
    // 11
    { hint: "Suppose D3 is a shaded cell.\nNow the 1 at C2 has more shaded cells than that. So D3 is a white cell.",
      set: [[13,2]] },
    // 12
    { hint: "Suppose E3 is a white cell.\nNow the 3 at D1 can not get that many shaded cells. So E3 is a shaded cell.",
      set: [[14,1]] },
    // 13
    { hint: "Suppose C4 is a shaded cell.\nNow the 1 at C2 has more shaded cells than that. So C4 is a white cell.",
      set: [[17,2]] },
    // 14
    { hint: "Suppose D4 is a shaded cell.\nNow the 3 at E4 has more shaded cells than that. So D4 is a white cell.",
      set: [[18,2]] },
    // 15
    { hint: "Suppose A5 is a shaded cell.\nNow the 4 at A4 has more shaded cells than that. So A5 is a white cell.",
      set: [[20,2]] },
    // 16
    { hint: "Suppose C5 is a white cell.\nNow the 2 at D5 can not get that many shaded cells. So C5 is a shaded cell.",
      set: [[22,1]] },
    // 17
    { hint: "Suppose E5 is a shaded cell.\nNow the 3 at E4 has more shaded cells than that. So E5 is a white cell.",
      set: [[24,2]] },
    // 18
    { hint: "Suppose B5 is a white cell.\nNow the 2 at D5 can not get that many shaded cells. So B5 is a shaded cell.",
      set: [[21,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
