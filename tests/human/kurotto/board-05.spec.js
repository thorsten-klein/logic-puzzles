// Kurotto, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kurotto', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoia3Vyb3R0byIsImQiOnsiciI6OCwiYyI6OCwiZyI6Ii4uLi4uLi4uLi4uLjA0MDEuLjAyMDYuLi4uLi4wMi4uLi4uLi4uMDIuLi4uLi4uLi4uLi4uLi4uLi4uLjA1Li4uLjA0MDYuLjA3Li4wMzAzLi4uLi4uLi4wNzA2Li4uLi4uMDguLi4uLi4uLi4uLi4wNC4uLi4wMy4uMDQuLi4uIn19',
  steps: [
    // 1
    { hint: "Suppose F1 is a white cell.\nNow the 4 at G1 can not get that many shaded cells. So F1 is a shaded cell.",
      set: [[5,1]] },
    // 2
    { hint: "Suppose H2 is a white cell.\nNow the 1 at H1 can not get that many shaded cells. So H2 is a shaded cell.",
      set: [[15,1]] },
    // 3
    { hint: "Suppose F2 is a shaded cell.\nNow the 2 at G2 has more shaded cells than that. So F2 is a white cell.",
      set: [[13,2]] },
    // 4
    { hint: "Suppose E1 is a white cell.\nNow the 4 at G1 can not get that many shaded cells. So E1 is a shaded cell.",
      set: [[4,1]] },
    // 5
    { hint: "Suppose H3 is a shaded cell.\nNow the 1 at H1 has more shaded cells than that. So H3 is a white cell.",
      set: [[23,2]] },
    // 6
    { hint: "Suppose G3 is a white cell.\nNow the 2 at G2 can not get that many shaded cells. So G3 is a shaded cell.",
      set: [[22,1]] },
    // 7
    { hint: "Suppose F3 is a shaded cell.\nNow the 2 at G2 has more shaded cells than that. So F3 is a white cell.",
      set: [[21,2]] },
    // 8
    { hint: "Suppose E4 is a white cell.\nNow the 5 at G4 can not get that many shaded cells. So E4 is a shaded cell.",
      set: [[28,1]] },
    // 9
    { hint: "Suppose F4 is a white cell.\nNow the 5 at G4 can not get that many shaded cells. So F4 is a shaded cell.",
      set: [[29,1]] },
    // 10
    { hint: "Suppose E3 is a shaded cell.\nNow the 2 at D3 has more shaded cells than that. So E3 is a white cell.",
      set: [[20,2]] },
    // 11
    { hint: "Suppose D4 is a shaded cell.\nNow the 2 at D3 has more shaded cells than that. So D4 is a white cell.",
      set: [[27,2]] },
    // 12
    { hint: "Suppose H4 is a white cell.\nNow the 5 at G4 can not get that many shaded cells. So H4 is a shaded cell.",
      set: [[31,1]] },
    // 13
    { hint: "Suppose D5 is a white cell.\nNow the 7 at E5 can not get that many shaded cells. So D5 is a shaded cell.",
      set: [[35,1]] },
    // 14
    { hint: "Suppose F5 is a white cell.\nNow the 5 at G4 can not get that many shaded cells. So F5 is a shaded cell.",
      set: [[37,1]] },
    // 15
    { hint: "Suppose D6 is a white cell.\nNow the 7 at E5 can not get that many shaded cells. So D6 is a shaded cell.",
      set: [[43,1]] },
    // 16
    { hint: "Suppose G6 is a shaded cell.\nNow the 3 at G5 has more shaded cells than that. So G6 is a white cell.",
      set: [[46,2]] },
    // 17
    { hint: "Suppose H6 is a white cell.\nNow the 3 at H5 can not get that many shaded cells. So H6 is a shaded cell.",
      set: [[47,1]] },
    // 18
    { hint: "Suppose F7 is a white cell.\nNow the 6 at F6 can not get that many shaded cells. So F7 is a shaded cell.",
      set: [[53,1]] },
    // 19
    { hint: "Suppose H7 is a white cell.\nNow the 3 at H5 can not get that many shaded cells. So H7 is a shaded cell.",
      set: [[55,1]] },
    // 20
    { hint: "Suppose G7 is a shaded cell.\nNow the 3 at H5 has more shaded cells than that. So G7 is a white cell.",
      set: [[54,2]] },
    // 21
    { hint: "Suppose E7 is a white cell.\nNow the 6 at F6 can not get that many shaded cells. So E7 is a shaded cell.",
      set: [[52,1]] },
    // 22
    { hint: "Suppose D7 is a shaded cell.\nNow the 7 at E5 has more shaded cells than that. So D7 is a white cell.",
      set: [[51,2]] },
    // 23
    { hint: "Suppose C6 is a white cell.\nNow the 7 at E5 can not get that many shaded cells. So C6 is a shaded cell.",
      set: [[42,1]] },
    // 24
    { hint: "Suppose E8 is a white cell.\nNow the 6 at F6 can not get that many shaded cells. So E8 is a shaded cell.",
      set: [[60,1]] },
    // 25
    { hint: "Suppose C8 is a shaded cell.\nNow the 3 at D8 has more shaded cells than that. So C8 is a white cell.",
      set: [[58,2]] },
    // 26
    { hint: "Suppose A6 is a white cell.\nNow the 8 at B7 can not get that many shaded cells. So A6 is a shaded cell.",
      set: [[40,1]] },
    // 27
    { hint: "Suppose B6 is a shaded cell.\nNow the 4 at B5 has more shaded cells than that. So B6 is a white cell.",
      set: [[41,2]] },
    // 28
    { hint: "Suppose C4 is a white cell.\nNow the 6 at C5 can not get that many shaded cells. So C4 is a shaded cell.",
      set: [[26,1]] },
    // 29
    { hint: "Suppose A5 is a white cell.\nNow the 8 at B7 can not get that many shaded cells. So A5 is a shaded cell.",
      set: [[32,1]] },
    // 30
    { hint: "Suppose A7 is a white cell.\nNow the 8 at B7 can not get that many shaded cells. So A7 is a shaded cell.",
      set: [[48,1]] },
    // 31
    { hint: "Suppose B4 is a shaded cell.\nNow the 4 at B5 has more shaded cells than that. So B4 is a white cell.",
      set: [[25,2]] },
    // 32
    { hint: "Suppose C3 is a white cell.\nNow the 6 at C5 can not get that many shaded cells. So C3 is a shaded cell.",
      set: [[18,1]] },
    // 33
    { hint: "Suppose D2 is a shaded cell.\nNow the 2 at D3 has more shaded cells than that. So D2 is a white cell.",
      set: [[11,2]] },
    // 34
    { hint: "Suppose D1 is a white cell.\nNow the 4 at G1 can not get that many shaded cells. So D1 is a shaded cell.",
      set: [[3,1]] },
    // 35
    { hint: "Suppose B3 is a shaded cell.\nNow the 2 at B2 has more shaded cells than that. So B3 is a white cell.",
      set: [[17,2]] },
    // 36
    { hint: "Suppose C1 is a white cell.\nNow the 6 at C2 can not get that many shaded cells. So C1 is a shaded cell.",
      set: [[2,1]] },
    // 37
    { hint: "Suppose B1 is a shaded cell.\nNow the 4 at G1 has more shaded cells than that. So B1 is a white cell.",
      set: [[1,2]] },
    // 38
    { hint: "Suppose A2 is a white cell.\nNow the 2 at B2 can not get that many shaded cells. So A2 is a shaded cell.",
      set: [[8,1]] },
    // 39
    { hint: "Suppose E2 is a shaded cell.\nNow the 4 at G1 has more shaded cells than that. So E2 is a white cell.",
      set: [[12,2]] },
    // 40
    { hint: "Suppose A4 is a white cell.\nNow the 4 at B5 can not get that many shaded cells. So A4 is a shaded cell.",
      set: [[24,1]] },
    // 41
    { hint: "Suppose A3 is a shaded cell.\nNow the 2 at B2 has more shaded cells than that. So A3 is a white cell.",
      set: [[16,2]] },
    // 42
    { hint: "Suppose A1 is a white cell.\nNow the 2 at B2 can not get that many shaded cells. So A1 is a shaded cell.",
      set: [[0,1]] },
    // 43
    { hint: "Suppose C7 is a white cell.\nNow the 6 at C5 can not get that many shaded cells. So C7 is a shaded cell.",
      set: [[50,1]] },
    // 44
    { hint: "Suppose B8 is a shaded cell.\nNow the 8 at B7 has more shaded cells than that. So B8 is a white cell.",
      set: [[57,2]] },
    // 45
    { hint: "Suppose G8 is a white cell.\nNow the 4 at F8 can not get that many shaded cells. So G8 is a shaded cell.",
      set: [[62,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
