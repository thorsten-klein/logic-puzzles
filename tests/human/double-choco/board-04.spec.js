// Double Choco, board 04 (size 3), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('double-choco', 4, {
  size: 3,
  id: 'eyJ2IjoxLCJnIjoiZG91YmxlLWNob2NvIiwiZCI6eyJuIjo2LCJtIjoiMCwwLDMsMCwwLDMsMCwwLDAsMCwzLDAsMCwwLDIsMiwwLDAsMywwLDAsMCwxLDAsMCwwLDEsMCwxLDAsMCwwLDMsMSwwLDAiLCJ5IjoiMDExMDAwMDAxMDAxMTEwMDAxMTExMTExMTAxMTAwMDAwMTAxIn19',
  steps: [
    // 1
    { hint: "These numbers differ, so the cells are in different regions.",
      set: [[49,1]] },
    // 2
    { hint: "These numbers differ, so the cells are in different regions.",
      set: [[57,1]] },
    // 3
    { hint: "Suppose B1–C1 is a wall.\nNow the region with C1 can not reach 3 white and 3 grey cells. So B1–C1 is a cross.",
      set: [[2,2]] },
    // 4
    { hint: "Suppose C1–C2 is a wall.\nNow the region with C1 can not reach 3 white and 3 grey cells. So C1–C2 is a cross.",
      set: [[5,2]] },
    // 5
    { hint: "Suppose E1–F1 is a wall.\nNow the region with F1 can not reach 3 white and 3 grey cells. So E1–F1 is a cross.",
      set: [[8,2]] },
    // 6
    { hint: "Suppose E1–E2 is a cross.\nNow the white half of the region with F1 is complete, but no grey half of the same shape fits next to it. So E1–E2 is a wall.",
      set: [[9,1]] },
    // 7
    { hint: "Suppose D1–E1 is a wall.\nNow the region with F1 can not reach 3 white and 3 grey cells. So D1–E1 is a cross.",
      set: [[6,2]] },
    // 8
    { hint: "Suppose C1–D1 is a cross.\nNow the white half of the region with C1 is complete, but no grey half of the same shape fits next to it. So C1–D1 is a wall.",
      set: [[4,1]] },
    // 9
    { hint: "Suppose D1–D2 is a cross.\nNow the region with F1 holds more than 3 white or grey cells. So D1–D2 is a wall.",
      set: [[7,1]] },
    // 10
    { hint: "Suppose F1–F2 is a wall.\nNow the region with F1 can not reach 3 white and 3 grey cells. So F1–F2 is a cross.",
      set: [[10,2]] },
    // 11
    { hint: "Suppose C2–C3 is a cross.\nNow the region with C1 holds two different numbers. So C2–C3 is a wall.",
      set: [[16,1]] },
    // 12
    { hint: "Suppose E2–F2 is a cross.\nNow the region with F1 holds more than 3 white or grey cells. So E2–F2 is a wall.",
      set: [[19,1]] },
    // 13
    { hint: "Suppose F2–F3 is a wall.\nNow the region with F1 can not reach 3 white and 3 grey cells. So F2–F3 is a cross.",
      set: [[21,2]] },
    // 14
    { hint: "Suppose C3–D3 is a wall.\nNow the region with C3 can not reach 2 white and 2 grey cells. So C3–D3 is a cross.",
      set: [[26,2]] },
    // 15
    { hint: "Suppose D2–D3 is a cross.\nNow the region with D3 holds more than 2 white or grey cells. So D2–D3 is a wall.",
      set: [[18,1]] },
    // 16
    { hint: "Suppose E2–E3 is a wall.\nNow the region with E2 can not reach 3 white and 3 grey cells. So E2–E3 is a cross.",
      set: [[20,2]] },
    // 17
    { hint: "Suppose D3–E3 is a cross.\nNow the region with E2 holds more than 3 white or grey cells. So D3–E3 is a wall.",
      set: [[28,1]] },
    // 18
    { hint: "Suppose D2–E2 is a wall.\nNow the region with E2 can not reach 3 white and 3 grey cells. So D2–E2 is a cross.",
      set: [[17,2]] },
    // 19
    { hint: "Suppose E3–F3 is a cross.\nNow the region with F1 holds more than 3 white or grey cells. So E3–F3 is a wall.",
      set: [[30,1]] },
    // 20
    { hint: "Suppose E3–E4 is a cross.\nNow the region with E2 holds two different numbers. So E3–E4 is a wall.",
      set: [[31,1]] },
    // 21
    { hint: "Suppose C2–D2 is a wall.\nNow the region with E2 can not reach 3 white and 3 grey cells. So C2–D2 is a cross.",
      set: [[15,2]] },
    // 22
    { hint: "Suppose A1–B1 is a cross.\nNow the region with C1 holds more than 3 white or grey cells. So A1–B1 is a wall.",
      set: [[0,1]] },
    // 23
    { hint: "Suppose A1–A2 is a wall.\nNow the region with A1 can not reach 1 white and 1 grey cell. So A1–A2 is a cross.",
      set: [[1,2]] },
    // 24
    { hint: "Suppose B1–B2 is a cross.\nNow the region with C1 holds more than 3 white or grey cells. So B1–B2 is a wall.",
      set: [[3,1]] },
    // 25
    { hint: "Suppose B2–C2 is a cross.\nNow the region with C1 holds more than 3 white or grey cells. So B2–C2 is a wall.",
      set: [[13,1]] },
    // 26
    { hint: "Suppose F3–F4 is a wall.\nNow the region with F1 can not reach 3 white and 3 grey cells. So F3–F4 is a cross.",
      set: [[32,2]] },
    // 27
    { hint: "Suppose C4–C5 is a cross.\nNow the region with C5 holds more than 1 white or grey cell. So C4–C5 is a wall.",
      set: [[38,1]] },
    // 28
    { hint: "Suppose D4–E4 is a cross.\nNow the region with E4 holds more than 1 white or grey cell. So D4–E4 is a wall.",
      set: [[39,1]] },
    // 29
    { hint: "Suppose E4–F4 is a cross.\nNow the region with F1 holds more than 3 white or grey cells. So E4–F4 is a wall.",
      set: [[41,1]] },
    // 30
    { hint: "Suppose E4–E5 is a wall.\nNow the area at A3–B3 can not be split into two equal parts. So E4–E5 is a cross.",
      set: [[42,2]] },
    // 31
    { hint: "Suppose F4–F5 is a cross.\nNow the region with F1 holds more than 3 white or grey cells. So F4–F5 is a wall.",
      set: [[43,1]] },
    // 32
    { hint: "Suppose C5–D5 is a cross.\nNow the region with C5 holds more than 1 white or grey cell. So C5–D5 is a wall.",
      set: [[48,1]] },
    // 33
    { hint: "Suppose B5–C5 is a wall.\nNow the area at C3–D3 can not be split into two equal parts. So B5–C5 is a cross.",
      set: [[46,2]] },
    // 34
    { hint: "Suppose B4–B5 is a cross.\nNow the region with C5 holds more than 1 white or grey cell. So B4–B5 is a wall.",
      set: [[36,1]] },
    // 35
    { hint: "Suppose A4–A5 is a wall.\nNow the region with C6 can not reach 3 white and 3 grey cells. So A4–A5 is a cross.",
      set: [[34,2]] },
    // 36
    { hint: "Suppose A5–B5 is a cross.\nNow the region with A4 holds two different numbers. So A5–B5 is a wall.",
      set: [[44,1]] },
    // 37
    { hint: "Suppose A5–A6 is a wall.\nNow the region with C6 can not reach 3 white and 3 grey cells. So A5–A6 is a cross.",
      set: [[45,2]] },
    // 38
    { hint: "Suppose B5–B6 is a cross.\nNow the region with C5 holds more than 1 white or grey cell. So B5–B6 is a wall.",
      set: [[47,1]] },
    // 39
    { hint: "Suppose A4–B4 is a cross.\nNow the grey half of the region with A4 is complete, but no white half of the same shape fits next to it. So A4–B4 is a wall.",
      set: [[33,1]] },
    // 40
    { hint: "Suppose A3–A4 is a wall.\nNow the region with A4 can not reach 3 white and 3 grey cells. So A3–A4 is a cross.",
      set: [[23,2]] },
    // 41
    { hint: "Suppose A2–A3 is a cross.\nNow the white half of the region with A4 is complete, but no grey half of the same shape fits next to it. So A2–A3 is a wall.",
      set: [[12,1]] },
    // 42
    { hint: "Suppose A2–B2 is a wall.\nNow the region with A1 can not reach 2 white and 2 grey cells. So A2–B2 is a cross.",
      set: [[11,2]] },
    // 43
    { hint: "Suppose B2–B3 is a wall.\nNow the region with A1 can not reach 3 white and 3 grey cells. So B2–B3 is a cross.",
      set: [[14,2]] },
    // 44
    { hint: "Suppose A3–B3 is a cross.\nNow the region with A4 holds more than 3 white or grey cells. So A3–B3 is a wall.",
      set: [[22,1]] },
    // 45
    { hint: "Suppose B3–C3 is a cross.\nNow the region with C3 holds more than 2 white or grey cells. So B3–C3 is a wall.",
      set: [[24,1]] },
    // 46
    { hint: "Suppose B3–B4 is a wall.\nNow the region with A1 can not reach 3 white and 3 grey cells. So B3–B4 is a cross.",
      set: [[25,2]] },
    // 47
    { hint: "Suppose B4–C4 is a wall.\nNow the region with A1 can not reach 3 white and 3 grey cells. So B4–C4 is a cross.",
      set: [[35,2]] },
    // 48
    { hint: "Suppose C3–C4 is a cross.\nNow the region with C3 holds more than 2 white or grey cells. So C3–C4 is a wall.",
      set: [[27,1]] },
    // 49
    { hint: "Suppose D3–D4 is a wall.\nNow the area at B2–B3 can not be split into two equal parts. So D3–D4 is a cross.",
      set: [[29,2]] },
    // 50
    { hint: "Suppose C4–D4 is a cross.\nNow the region with D3 holds more than 2 white or grey cells. So C4–D4 is a wall.",
      set: [[37,1]] },
    // 51
    { hint: "Suppose D4–D5 is a wall.\nNow the region with C3 can not reach 2 white and 2 grey cells. So D4–D5 is a cross.",
      set: [[40,2]] },
    // 52
    { hint: "Suppose D5–E5 is a cross.\nNow the region with C3 holds more than 2 white or grey cells. So D5–E5 is a wall.",
      set: [[50,1]] },
    // 53
    { hint: "Suppose D5–D6 is a cross.\nNow the region with C3 holds more than 2 white or grey cells. So D5–D6 is a wall.",
      set: [[51,1]] },
    // 54
    { hint: "Suppose E5–F5 is a cross.\nNow the region with E4 holds more than 1 white or grey cell. So E5–F5 is a wall.",
      set: [[52,1]] },
    // 55
    { hint: "Suppose E5–E6 is a cross.\nNow the region with E4 holds more than 1 white or grey cell. So E5–E6 is a wall.",
      set: [[53,1]] },
    // 56
    { hint: "Suppose F5–F6 is a wall.\nNow the region with F5 can not reach 1 white and 1 grey cell. So F5–F6 is a cross.",
      set: [[54,2]] },
    // 57
    { hint: "Suppose A6–B6 is a wall.\nNow the region with A4 can not reach 3 white and 3 grey cells. So A6–B6 is a cross.",
      set: [[55,2]] },
    // 58
    { hint: "Suppose B6–C6 is a wall.\nNow the area at F3–F4 can not be split into two equal parts. So B6–C6 is a cross.",
      set: [[56,2]] },
    // 59
    { hint: "Suppose D6–E6 is a wall.\nNow the area at A4–B4 can not be split into two equal parts. So D6–E6 is a cross.",
      set: [[58,2]] },
    // 60
    { hint: "Suppose E6–F6 is a cross.\nNow the region with D6 holds more than 1 white or grey cell. So E6–F6 is a wall.",
      set: [[59,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
