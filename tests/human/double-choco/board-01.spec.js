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
    { hint: "Suppose B1–C1 is a wall.\nNow the region with C1 can not reach 2 white and 2 grey cells.\nThat is not possible, so B1–C1 must be a cross.",
      set: [[2,2]] },
    // 3
    { hint: "Suppose B1–B2 is a cross.\nNow the region with C1 holds more than 2 white or grey cells.\nThat is not possible, so B1–B2 must be a wall.",
      set: [[3,1]] },
    // 4
    { hint: "Suppose D1–D2 is a wall.\nNow the region with D1 can not reach 3 white and 3 grey cells.\nThat is not possible, so D1–D2 must be a cross.",
      set: [[6,2]] },
    // 5
    { hint: "Suppose D2–D3 is a wall.\nNow the region with D1 can not reach 3 white and 3 grey cells.\nThat is not possible, so D2–D3 must be a cross.",
      set: [[13,2]] },
    // 6
    { hint: "Suppose C2–D2 is a cross.\nNow the grey half of the region with D1 is complete, but no white half of the same shape fits next to it.\nThat is not possible, so C2–D2 must be a wall.",
      set: [[11,1]] },
    // 7
    { hint: "Suppose D3–D4 is a cross.\nNow the region with D1 can not reach 3 white and 3 grey cells.\nThat is not possible, so D3–D4 must be a wall.",
      set: [[20,1]] },
    // 8
    { hint: "Suppose C3–D3 is a wall.\nNow the region with D1 can not reach 3 white and 3 grey cells.\nThat is not possible, so C3–D3 must be a cross.",
      set: [[18,2]] },
    // 9
    { hint: "Suppose C2–C3 is a cross.\nNow the grey half of the region with D1 is complete, but no white half of the same shape fits next to it.\nThat is not possible, so C2–C3 must be a wall.",
      set: [[12,1]] },
    // 10
    { hint: "Suppose C1–C2 is a cross.\nNow the region with C1 can not reach 2 white and 2 grey cells.\nThat is not possible, so C1–C2 must be a wall.",
      set: [[5,1]] },
    // 11
    { hint: "Suppose A1–B1 is a wall.\nNow the region with C1 can not reach 2 white and 2 grey cells.\nThat is not possible, so A1–B1 must be a cross.",
      set: [[0,2]] },
    // 12
    { hint: "Suppose A1–A2 is a wall.\nNow the region with C1 can not reach 2 white and 2 grey cells.\nThat is not possible, so A1–A2 must be a cross.",
      set: [[1,2]] },
    // 13
    { hint: "Suppose A2–B2 is a cross.\nNow the region with C1 holds more than 2 white or grey cells.\nThat is not possible, so A2–B2 must be a wall.",
      set: [[7,1]] },
    // 14
    { hint: "Suppose A2–A3 is a cross.\nNow the region with C1 holds more than 2 white or grey cells.\nThat is not possible, so A2–A3 must be a wall.",
      set: [[8,1]] },
    // 15
    { hint: "Suppose B2–C2 is a wall.\nNow the region with C2 can not reach 1 white and 1 grey cell.\nThat is not possible, so B2–C2 must be a cross.",
      set: [[9,2]] },
    // 16
    { hint: "Suppose B2–B3 is a cross.\nNow the region with B2 can not reach 2 white and 2 grey cells.\nThat is not possible, so B2–B3 must be a wall.",
      set: [[10,1]] },
    // 17
    { hint: "Suppose A3–B3 is a wall.\nNow the region with D1 can not reach 3 white and 3 grey cells.\nThat is not possible, so A3–B3 must be a cross.",
      set: [[14,2]] },
    // 18
    { hint: "Suppose B3–C3 is a wall.\nNow the region with D1 can not reach 3 white and 3 grey cells.\nThat is not possible, so B3–C3 must be a cross.",
      set: [[16,2]] },
    // 19
    { hint: "Suppose A3–A4 is a cross.\nNow the region with D1 holds more than 3 white or grey cells.\nThat is not possible, so A3–A4 must be a wall.",
      set: [[15,1]] },
    // 20
    { hint: "Suppose B3–B4 is a cross.\nNow the region with D1 holds more than 3 white or grey cells.\nThat is not possible, so B3–B4 must be a wall.",
      set: [[17,1]] },
    // 21
    { hint: "Suppose C3–C4 is a cross.\nNow the region with D1 holds more than 3 white or grey cells.\nThat is not possible, so C3–C4 must be a wall.",
      set: [[19,1]] },
    // 22
    { hint: "Suppose A4–B4 is a wall.\nNow the region with A4 can not reach 1 white and 1 grey cell.\nThat is not possible, so A4–B4 must be a cross.",
      set: [[21,2]] },
    // 23
    { hint: "Suppose B4–C4 is a cross.\nNow the region with A4 can not reach 2 white and 2 grey cells.\nThat is not possible, so B4–C4 must be a wall.",
      set: [[22,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
