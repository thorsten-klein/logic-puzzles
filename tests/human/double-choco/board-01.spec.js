// Double Choco, board 01 (size 2), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('double-choco', 1, {
  size: 2,
  id: 'eyJ2IjoxLCJnIjoiZG91YmxlLWNob2NvIiwiZCI6eyJuIjo0LCJtIjoiMCwwLDIsMywwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCIsInkiOiIwMTExMDEwMTAwMDEwMTEwIn19',
  steps: [
    // 1
    { hint: "These numbers differ, so the cells are in different regions.",
      set: [[4,1]] },
    // 2
    { hint: "Suppose B1–C1 is a wall.\nNow the region with C1 can not reach 2 white and 2 grey cells. So B1–C1 is a cross.",
      set: [[2,2]] },
    // 3
    { hint: "Suppose B1–B2 is a cross.\nNow the region with C1 holds more than 2 white or grey cells. So B1–B2 is a wall.",
      set: [[3,1]] },
    // 4
    { hint: "Suppose D1–D2 is a wall.\nNow the area at B1–B2 can not be split into two equal parts. So D1–D2 is a cross.",
      set: [[6,2]] },
    // 5
    { hint: "Suppose D2–D3 is a wall.\nNow the region with D1 can not reach 3 white and 3 grey cells. So D2–D3 is a cross.",
      set: [[13,2]] },
    // 6
    { hint: "Suppose C2–D2 is a cross.\nNow the grey half of the region with D1 is complete, but no white half of the same shape fits next to it. So C2–D2 is a wall.",
      set: [[11,1]] },
    // 7
    { hint: "Suppose D3–D4 is a cross.\nNow the region with D1 can not reach 3 white and 3 grey cells. So D3–D4 is a wall.",
      set: [[20,1]] },
    // 8
    { hint: "Suppose C3–D3 is a wall.\nNow the region with D1 can not reach 3 white and 3 grey cells. So C3–D3 is a cross.",
      set: [[18,2]] },
    // 9
    { hint: "Suppose C2–C3 is a cross.\nNow the grey half of the region with D1 is complete, but no white half of the same shape fits next to it. So C2–C3 is a wall.",
      set: [[12,1]] },
    // 10
    { hint: "Suppose C1–C2 is a cross.\nNow the region with C1 can not reach 2 white and 2 grey cells. So C1–C2 is a wall.",
      set: [[5,1]] },
    // 11
    { hint: "Suppose A1–B1 is a wall.\nNow the region with C1 can not reach 2 white and 2 grey cells. So A1–B1 is a cross.",
      set: [[0,2]] },
    // 12
    { hint: "Suppose A1–A2 is a wall.\nNow the region with C1 can not reach 2 white and 2 grey cells. So A1–A2 is a cross.",
      set: [[1,2]] },
    // 13
    { hint: "Suppose A2–B2 is a cross.\nNow the region with C1 holds more than 2 white or grey cells. So A2–B2 is a wall.",
      set: [[7,1]] },
    // 14
    { hint: "Suppose A2–A3 is a cross.\nNow the region with C1 holds more than 2 white or grey cells. So A2–A3 is a wall.",
      set: [[8,1]] },
    // 15
    { hint: "Suppose B2–C2 is a wall.\nNow the region with C2 can not reach 1 white and 1 grey cell. So B2–C2 is a cross.",
      set: [[9,2]] },
    // 16
    { hint: "Suppose B2–B3 is a cross.\nNow the region with B2 can not reach 2 white and 2 grey cells. So B2–B3 is a wall.",
      set: [[10,1]] },
    // 17
    { hint: "Suppose A3–B3 is a wall.\nNow the region with D1 can not reach 3 white and 3 grey cells. So A3–B3 is a cross.",
      set: [[14,2]] },
    // 18
    { hint: "Suppose B3–C3 is a wall.\nNow the region with D1 can not reach 3 white and 3 grey cells. So B3–C3 is a cross.",
      set: [[16,2]] },
    // 19
    { hint: "Suppose A3–A4 is a cross.\nNow the region with D1 holds more than 3 white or grey cells. So A3–A4 is a wall.",
      set: [[15,1]] },
    // 20
    { hint: "Suppose B3–B4 is a cross.\nNow the region with D1 holds more than 3 white or grey cells. So B3–B4 is a wall.",
      set: [[17,1]] },
    // 21
    { hint: "Suppose C3–C4 is a cross.\nNow the region with D1 holds more than 3 white or grey cells. So C3–C4 is a wall.",
      set: [[19,1]] },
    // 22
    { hint: "Suppose A4–B4 is a wall.\nNow the region with A4 can not reach 1 white and 1 grey cell. So A4–B4 is a cross.",
      set: [[21,2]] },
    // 23
    { hint: "Suppose B4–C4 is a cross.\nNow the region with A4 can not reach 2 white and 2 grey cells. So B4–C4 is a wall.",
      set: [[22,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
