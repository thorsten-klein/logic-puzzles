// Double Choco, board 05 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('double-choco', 5, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoiZG91YmxlLWNob2NvIiwiZCI6eyJuIjo2LCJtIjoiMCwwLDMsMCwwLDAsMCwwLDIsMywwLDAsMSwwLDAsMywwLDAsMCwwLDAsMCwzLDIsMCwwLDAsMCwzLDAsMywzLDAsMCwwLDAiLCJ5IjoiMTEwMDAwMDAwMDAwMTAxMTAxMDExMDExMDExMDEwMTExMDExIn19',
  steps: [
    // 1
    { hint: "These numbers differ, so the cells are in different regions.",
      set: [[5,1]] },
    // 2
    { hint: "These numbers differ, so the cells are in different regions.",
      set: [[15,1]] },
    // 3
    { hint: "These numbers differ, so the cells are in different regions.",
      set: [[41,1]] },
    // 4
    { hint: "Suppose B1–C1 is a cross.\nNow the region with C1 can not reach 3 white and 3 grey cells.\nThat is not possible, so B1–C1 must be a wall.",
      set: [[2,1]] },
    // 5
    { hint: "Suppose C1–D1 is a wall.\nNow the region with C1 can not reach 3 white and 3 grey cells.\nThat is not possible, so C1–D1 must be a cross.",
      set: [[4,2]] },
    // 6
    { hint: "Suppose D1–E1 is a cross.\nNow the white half of the region with C1 is complete, but no grey half of the same shape fits next to it.\nThat is not possible, so D1–E1 must be a wall.",
      set: [[6,1]] },
    // 7
    { hint: "Suppose D1–D2 is a wall.\nNow the region with C1 can not reach 3 white and 3 grey cells.\nThat is not possible, so D1–D2 must be a cross.",
      set: [[7,2]] },
    // 8
    { hint: "Suppose B2–C2 is a wall.\nNow the region with C2 can not reach 2 white and 2 grey cells.\nThat is not possible, so B2–C2 must be a cross.",
      set: [[13,2]] },
    // 9
    { hint: "Suppose A2–B2 is a cross.\nNow the region with C2 holds more than 2 white or grey cells.\nThat is not possible, so A2–B2 must be a wall.",
      set: [[11,1]] },
    // 10
    { hint: "Suppose B2–B3 is a cross.\nNow the region with C2 holds more than 2 white or grey cells.\nThat is not possible, so B2–B3 must be a wall.",
      set: [[14,1]] },
    // 11
    { hint: "Suppose D2–E2 is a cross.\nNow the region with C1 holds more than 3 white or grey cells.\nThat is not possible, so D2–E2 must be a wall.",
      set: [[17,1]] },
    // 12
    { hint: "Suppose D2–D3 is a wall.\nNow the region with C1 can not reach 3 white and 3 grey cells.\nThat is not possible, so D2–D3 must be a cross.",
      set: [[18,2]] },
    // 13
    { hint: "Suppose C3–D3 is a wall.\nNow the region with C1 can not reach 3 white and 3 grey cells.\nThat is not possible, so C3–D3 must be a cross.",
      set: [[26,2]] },
    // 14
    { hint: "Suppose C2–C3 is a cross.\nNow the region with C1 holds more than 3 white or grey cells.\nThat is not possible, so C2–C3 must be a wall.",
      set: [[16,1]] },
    // 15
    { hint: "Suppose A1–B1 is a wall.\nNow the region with C2 can not reach 2 white and 2 grey cells.\nThat is not possible, so A1–B1 must be a cross.",
      set: [[0,2]] },
    // 16
    { hint: "Suppose A1–A2 is a cross.\nNow the region with A1 can not reach 2 white and 2 grey cells.\nThat is not possible, so A1–A2 must be a wall.",
      set: [[1,1]] },
    // 17
    { hint: "Suppose B1–B2 is a wall.\nNow the region with A1 can not reach 2 white and 2 grey cells.\nThat is not possible, so B1–B2 must be a cross.",
      set: [[3,2]] },
    // 18
    { hint: "Suppose A2–A3 is a wall.\nNow the region with A2 can not reach 1 white and 1 grey cell.\nThat is not possible, so A2–A3 must be a cross.",
      set: [[12,2]] },
    // 19
    { hint: "Suppose A3–B3 is a cross.\nNow the region with A3 holds more than 1 white or grey cell.\nThat is not possible, so A3–B3 must be a wall.",
      set: [[22,1]] },
    // 20
    { hint: "Suppose A3–A4 is a cross.\nNow the region with A3 holds more than 1 white or grey cell.\nThat is not possible, so A3–A4 must be a wall.",
      set: [[23,1]] },
    // 21
    { hint: "Suppose B3–C3 is a cross.\nNow the region with C1 holds more than 3 white or grey cells.\nThat is not possible, so B3–C3 must be a wall.",
      set: [[24,1]] },
    // 22
    { hint: "Suppose B3–B4 is a wall.\nNow the region with B3 can not reach 1 white and 1 grey cell.\nThat is not possible, so B3–B4 must be a cross.",
      set: [[25,2]] },
    // 23
    { hint: "Suppose C3–C4 is a wall.\nNow the region with C1 can not reach 3 white and 3 grey cells.\nThat is not possible, so C3–C4 must be a cross.",
      set: [[27,2]] },
    // 24
    { hint: "Suppose D3–E3 is a cross.\nNow the region with C1 holds more than 3 white or grey cells.\nThat is not possible, so D3–E3 must be a wall.",
      set: [[28,1]] },
    // 25
    { hint: "Suppose D3–D4 is a cross.\nNow the region with C1 holds more than 3 white or grey cells.\nThat is not possible, so D3–D4 must be a wall.",
      set: [[29,1]] },
    // 26
    { hint: "Suppose F3–F4 is a wall.\nNow the region with F4 can not reach 2 white and 2 grey cells.\nThat is not possible, so F3–F4 must be a cross.",
      set: [[32,2]] },
    // 27
    { hint: "Suppose B4–C4 is a cross.\nNow the region with C1 holds more than 3 white or grey cells.\nThat is not possible, so B4–C4 must be a wall.",
      set: [[35,1]] },
    // 28
    { hint: "Suppose B4–B5 is a cross.\nNow the region with B3 can not reach 2 white and 2 grey cells.\nThat is not possible, so B4–B5 must be a wall.",
      set: [[36,1]] },
    // 29
    { hint: "Suppose A4–B4 is a cross.\nNow the region with B3 can not reach 2 white and 2 grey cells.\nThat is not possible, so A4–B4 must be a wall.",
      set: [[33,1]] },
    // 30
    { hint: "Suppose A4–A5 is a wall.\nNow the region with A4 can not reach 1 white and 1 grey cell.\nThat is not possible, so A4–A5 must be a cross.",
      set: [[34,2]] },
    // 31
    { hint: "Suppose C4–D4 is a cross.\nNow the region with C1 holds more than 3 white or grey cells.\nThat is not possible, so C4–D4 must be a wall.",
      set: [[37,1]] },
    // 32
    { hint: "Suppose C4–C5 is a cross.\nNow the region with C1 holds more than 3 white or grey cells.\nThat is not possible, so C4–C5 must be a wall.",
      set: [[38,1]] },
    // 33
    { hint: "Suppose E4–E5 is a wall.\nNow the region with E4 can not reach 3 white and 3 grey cells.\nThat is not possible, so E4–E5 must be a cross.",
      set: [[42,2]] },
    // 34
    { hint: "Suppose F4–F5 is a cross.\nNow the region with F4 can not reach 2 white and 2 grey cells.\nThat is not possible, so F4–F5 must be a wall.",
      set: [[43,1]] },
    // 35
    { hint: "Suppose A5–A6 is a cross.\nNow the region with A6 can not reach 3 white and 3 grey cells.\nThat is not possible, so A5–A6 must be a wall.",
      set: [[45,1]] },
    // 36
    { hint: "Suppose A5–B5 is a wall.\nNow the region with A4 can not reach 2 white and 2 grey cells.\nThat is not possible, so A5–B5 must be a cross.",
      set: [[44,2]] },
    // 37
    { hint: "Suppose B5–B6 is a cross.\nNow the region with B6 can not reach 3 white and 3 grey cells.\nThat is not possible, so B5–B6 must be a wall.",
      set: [[47,1]] },
    // 38
    { hint: "Suppose B5–C5 is a wall.\nNow the region with A4 can not reach 2 white and 2 grey cells.\nThat is not possible, so B5–C5 must be a cross.",
      set: [[46,2]] },
    // 39
    { hint: "Suppose C5–C6 is a cross.\nNow the region with A4 can not reach 3 white and 3 grey cells.\nThat is not possible, so C5–C6 must be a wall.",
      set: [[49,1]] },
    // 40
    { hint: "Suppose C5–D5 is a cross.\nNow the region with A4 can not reach 3 white and 3 grey cells.\nThat is not possible, so C5–D5 must be a wall.",
      set: [[48,1]] },
    // 41
    { hint: "Suppose E5–F5 is a cross.\nNow the region with E4 can not reach 3 white and 3 grey cells.\nThat is not possible, so E5–F5 must be a wall.",
      set: [[52,1]] },
    // 42
    { hint: "Suppose E5–E6 is a wall.\nNow the region with E4 can not reach 3 white and 3 grey cells.\nThat is not possible, so E5–E6 must be a cross.",
      set: [[53,2]] },
    // 43
    { hint: "Suppose F5–F6 is a wall.\nNow the region with F5 can not reach 1 white and 1 grey cell.\nThat is not possible, so F5–F6 must be a cross.",
      set: [[54,2]] },
    // 44
    { hint: "Suppose A6–B6 is a wall.\nNow the region with A6 can not reach 3 white and 3 grey cells.\nThat is not possible, so A6–B6 must be a cross.",
      set: [[55,2]] },
    // 45
    { hint: "Suppose B6–C6 is a wall.\nNow the region with A6 can not reach 3 white and 3 grey cells.\nThat is not possible, so B6–C6 must be a cross.",
      set: [[56,2]] },
    // 46
    { hint: "Suppose C6–D6 is a wall.\nNow the region with A6 can not reach 3 white and 3 grey cells.\nThat is not possible, so C6–D6 must be a cross.",
      set: [[57,2]] },
    // 47
    { hint: "Suppose D4–D5 is a wall.\nNow the region with A6 can not reach 3 white and 3 grey cells.\nThat is not possible, so D4–D5 must be a cross.",
      set: [[40,2]] },
    // 48
    { hint: "Suppose D5–D6 is a wall.\nNow the region with A6 can not reach 3 white and 3 grey cells.\nThat is not possible, so D5–D6 must be a cross.",
      set: [[51,2]] },
    // 49
    { hint: "Suppose D4–E4 is a cross.\nNow the region with E4 holds more than 3 white or grey cells.\nThat is not possible, so D4–E4 must be a wall.",
      set: [[39,1]] },
    // 50
    { hint: "Suppose D5–E5 is a cross.\nNow the region with E5 holds more than 3 white or grey cells.\nThat is not possible, so D5–E5 must be a wall.",
      set: [[50,1]] },
    // 51
    { hint: "Suppose D6–E6 is a cross.\nNow the region with B6 holds more than 3 white or grey cells.\nThat is not possible, so D6–E6 must be a wall.",
      set: [[58,1]] },
    // 52
    { hint: "Suppose E3–E4 is a wall.\nNow the region with E4 can not reach 3 white and 3 grey cells.\nThat is not possible, so E3–E4 must be a cross.",
      set: [[31,2]] },
    // 53
    { hint: "Suppose E2–E3 is a wall.\nNow the region with E4 can not reach 3 white and 3 grey cells.\nThat is not possible, so E2–E3 must be a cross.",
      set: [[20,2]] },
    // 54
    { hint: "Suppose E2–F2 is a cross.\nNow the white half of the region with E4 is complete, but no grey half of the same shape fits next to it.\nThat is not possible, so E2–F2 must be a wall.",
      set: [[19,1]] },
    // 55
    { hint: "Suppose E1–E2 is a wall.\nNow the region with E4 can not reach 3 white and 3 grey cells.\nThat is not possible, so E1–E2 must be a cross.",
      set: [[9,2]] },
    // 56
    { hint: "Suppose E1–F1 is a cross.\nNow the region with E4 holds more than 3 white or grey cells.\nThat is not possible, so E1–F1 must be a wall.",
      set: [[8,1]] },
    // 57
    { hint: "Suppose F1–F2 is a wall.\nNow the region with F1 can not reach 1 white and 1 grey cell.\nThat is not possible, so F1–F2 must be a cross.",
      set: [[10,2]] },
    // 58
    { hint: "Suppose F2–F3 is a wall.\nNow the region with F1 can not reach 2 white and 2 grey cells.\nThat is not possible, so F2–F3 must be a cross.",
      set: [[21,2]] },
    // 59
    { hint: "Suppose E3–F3 is a cross.\nNow the region with E4 holds more than 3 white or grey cells.\nThat is not possible, so E3–F3 must be a wall.",
      set: [[30,1]] },
    // 60
    { hint: "Suppose E6–F6 is a cross.\nNow the region with E4 holds more than 3 white or grey cells.\nThat is not possible, so E6–F6 must be a wall.",
      set: [[59,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
