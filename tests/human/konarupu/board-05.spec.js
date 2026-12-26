// Konarupu, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('konarupu', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoia29uYXJ1cHUiLCJkIjp7Im4iOjcsImciOiIuMC4xLi4uLi4uLjIxLi4wLi40Li4wLjAuLi4xLi4uLi4yLi4uLjExMDAwMC4wLi4wIn19',
  steps: [
    // 1
    { hint: "Suppose A8–B8 gets a line.\nThen A7–A8 gets a line: the line must go on, and this is its only way out.\nNow the 0 in row 7, column 1 has too many turns at its corners. So A8–B8 gets a cross.",
      set: [[49,2]] },
    // 2
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[104,2]] },
    // 3
    { hint: "Suppose A7–B7 gets a line.\nThen A6–A7 gets a line: the line must go on, and this is its only way out.\nNow the 0 in row 7, column 1 has too many turns at its corners. So A7–B7 gets a cross.",
      set: [[42,2]] },
    // 4
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[96,2]] },
    // 5
    { hint: "Suppose B8–C8 gets a line.\nThen B7–B8 gets a line: the line must go on, and this is its only way out.\nNow the 0 in row 7, column 1 has too many turns at its corners. So B8–C8 gets a cross.",
      set: [[50,2]] },
    // 6
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[105,2]] },
    // 7
    { hint: "Suppose B7–C7 gets a line.\nThen B6–B7 gets a line: the line must go on, and this is its only way out.\nNow the 0 in row 7, column 1 has too many turns at its corners. So B7–C7 gets a cross.",
      set: [[43,2]] },
    // 8
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[97,2]] },
    // 9
    { hint: "Suppose C8–D8 gets a line.\nThen C7–C8 gets a line: the line must go on, and this is its only way out.\nNow the 0 in row 7, column 2 has too many turns at its corners. So C8–D8 gets a cross.",
      set: [[51,2]] },
    // 10
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[106,2]] },
    // 11
    { hint: "Suppose C7–D7 gets a line.\nThen C6–C7 gets a line: the line must go on, and this is its only way out.\nNow the 0 in row 7, column 2 has too many turns at its corners. So C7–D7 gets a cross.",
      set: [[44,2]] },
    // 12
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[98,2]] },
    // 13
    { hint: "Suppose D8–E8 gets a line.\nThen D7–D8 gets a line: the line must go on, and this is its only way out.\nNow the 0 in row 7, column 4 has too many turns at its corners. So D8–E8 gets a cross.",
      set: [[52,2]] },
    // 14
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[107,2]] },
    // 15
    { hint: "Suppose D7–E7 gets a line.\nThen D6–D7 gets a line: the line must go on, and this is its only way out.\nNow the 0 in row 7, column 4 has too many turns at its corners. So D7–E7 gets a cross.",
      set: [[45,2]] },
    // 16
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[99,2]] },
    // 17
    { hint: "Suppose E8–F8 gets a line.\nThen E7–E8 gets a line: the line must go on, and this is its only way out.\nNow the 0 in row 7, column 4 has too many turns at its corners. So E8–F8 gets a cross.",
      set: [[53,2]] },
    // 18
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[108,2]] },
    // 19
    { hint: "Suppose E7–F7 gets a line.\nThen E6–E7 gets a line: the line must go on, and this is its only way out.\nNow the 0 in row 7, column 4 has too many turns at its corners. So E7–F7 gets a cross.",
      set: [[46,2]] },
    // 20
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[100,2]] },
    // 21
    { hint: "Suppose G8–H8 gets a line.\nThen H7–H8 gets a line: the line must go on, and this is its only way out.\nNow the 0 in row 7, column 7 has too many turns at its corners. So G8–H8 gets a cross.",
      set: [[55,2]] },
    // 22
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[111,2]] },
    // 23
    { hint: "Suppose G7–H7 gets a line.\nThen H6–H7 gets a line: the line must go on, and this is its only way out.\nNow the 0 in row 6, column 7 has too many turns at its corners. So G7–H7 gets a cross.",
      set: [[48,2]] },
    // 24
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[103,2]] },
    // 25
    { hint: "Suppose G6–H6 gets a line.\nThen H5–H6 gets a line: the line must go on, and this is its only way out.\nNow the 0 in row 6, column 7 has too many turns at its corners. So G6–H6 gets a cross.",
      set: [[41,2]] },
    // 26
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[95,2]] },
    // 27
    { hint: "Suppose F8–G8 gets a line.\nThen G7–G8 gets a line: the line must go on, and this is its only way out.\nNow the 0 in row 7, column 7 has too many turns at its corners. So F8–G8 gets a cross.",
      set: [[54,2]] },
    // 28
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[109,2]] },
    // 29
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[110,2]] },
    // 30
    { hint: "Suppose F7–G7 gets a line.\nThen F6–F7 gets a line: the line must go on, and this is its only way out.\nNow the 0 in row 6, column 6 has too many turns at its corners. So F7–G7 gets a cross.",
      set: [[47,2]] },
    // 31
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[101,2]] },
    // 32
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[102,2]] },
    // 33
    { hint: "Suppose F6–G6 gets a line.\nThen G5–G6 gets a line: the line must go on, and this is its only way out.\nNow the 0 in row 6, column 6 has too many turns at its corners. So F6–G6 gets a cross.",
      set: [[40,2]] },
    // 34
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[94,2]] },
    // 35
    { hint: "Suppose E6–F6 gets a line.\nThen F5–F6 gets a line: the line must go on, and this is its only way out.\nNow the 0 in row 6, column 6 has too many turns at its corners. So E6–F6 gets a cross.",
      set: [[39,2]] },
    // 36
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[93,2]] },
    // 37
    { hint: "Suppose D6–E6 gets a cross.\nNow the 1 in row 6, column 5 can not get enough turns at its corners. So D6–E6 gets a line.",
      set: [[38,1]] },
    // 38
    { hint: "The line must go on, and this is its only way out.",
      set: [[92,1]] },
    // 39
    { hint: "Suppose F4–F5 gets a cross.\nNow the 2 in row 5, column 6 can not get enough turns at its corners. So F4–F5 gets a line.",
      set: [[85,1]] },
    // 40
    { hint: "Suppose G4–G5 gets a cross.\nNow the 2 in row 5, column 6 can not get enough turns at its corners. So G4–G5 gets a line.",
      set: [[86,1]] },
    // 41
    { hint: "Suppose D5–D6 gets a line.\nNow the 1 in row 6, column 4 has too many turns at its corners. So D5–D6 gets a cross.",
      set: [[91,2]] },
    // 42
    { hint: "The line must go on, and this is its only way out.",
      set: [[37,1]] },
    // 43
    { hint: "Suppose G5–H5 gets a line.\nThen H4–H5 gets a line: the line must go on, and this is its only way out.\nNow the 1 in row 4, column 7 has too many turns at its corners. So G5–H5 gets a cross.",
      set: [[34,2]] },
    // 44
    { hint: "The line must go on, and this is its only way out.",
      set: [[33,1]] },
    // 45
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[32,2]] },
    // 46
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[87,2]] },
    // 47
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[26,2]] },
    // 48
    { hint: "Suppose E4–F4 gets a cross.\nNow the 4 in row 3, column 5 can not get enough turns at its corners. So E4–F4 gets a line.",
      set: [[25,1]] },
    // 49
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[77,2]] },
    // 50
    { hint: "Suppose G4–H4 gets a line.\nNow the 1 in row 4, column 7 has too many turns at its corners. So G4–H4 gets a cross.",
      set: [[27,2]] },
    // 51
    { hint: "The line must go on, and this is its only way out.",
      set: [[78,1]] },
    // 52
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[79,2]] },
    // 53
    { hint: "Suppose F2–F3 gets a cross.\nNow the 4 in row 3, column 5 can not get enough turns at its corners. So F2–F3 gets a line.",
      set: [[69,1]] },
    // 54
    { hint: "Suppose F3–G3 gets a line.\nNow the 1 in row 2, column 6 has too many turns at its corners. So F3–G3 gets a cross.",
      set: [[19,2]] },
    // 55
    { hint: "The line must go on, and this is its only way out.",
      set: [[18,1]] },
    // 56
    { hint: "Suppose E2–F2 gets a line.\nNow the 1 in row 2, column 6 has too many turns at its corners. So E2–F2 gets a cross.",
      set: [[11,2]] },
    // 57
    { hint: "Suppose F2–G2 gets a line.\nNow the 1 in row 2, column 6 has too many turns at its corners. So F2–G2 gets a cross.",
      set: [[12,2]] },
    // 58
    { hint: "The line must go on, and this is its only way out.",
      set: [[61,1]] },
    // 59
    { hint: "Suppose G3–H3 gets a line.\nNow the 1 in row 2, column 6 has too many turns at its corners. So G3–H3 gets a cross.",
      set: [[20,2]] },
    // 60
    { hint: "The line must go on, and this is its only way out.",
      set: [[70,1]] },
    // 61
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[71,2]] },
    // 62
    { hint: "Suppose G2–H2 gets a line.\nNow the 1 in row 2, column 6 has too many turns at its corners. So G2–H2 gets a cross.",
      set: [[13,2]] },
    // 63
    { hint: "The line must go on, and this is its only way out.",
      set: [[62,1]] },
    // 64
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[63,2]] },
    // 65
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[6,2]] },
    // 66
    { hint: "The line must go on, and this is its only way out.",
      set: [[5,1]] },
    // 67
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[4,2]] },
    // 68
    { hint: "A line here would close a small loop too early. The loop must be one single ring.",
      set: [[76,2]] },
    // 69
    { hint: "Suppose E2–E3 gets a cross.\nNow the 4 in row 3, column 5 can not get enough turns at its corners. So E2–E3 gets a line.",
      set: [[68,1]] },
    // 70
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[17,2]] },
    // 71
    { hint: "Suppose D2–E2 gets a line.\nNow the 2 in row 2, column 5 has too many turns at its corners. So D2–E2 gets a cross.",
      set: [[10,2]] },
    // 72
    { hint: "The line must go on, and this is its only way out.",
      set: [[60,1]] },
    // 73
    { hint: "The line must go on, and this is its only way out.",
      set: [[3,1]] },
    // 74
    { hint: "Suppose D1–D2 gets a line.\nNow the 1 in row 1, column 4 has too many turns at its corners. So D1–D2 gets a cross.",
      set: [[59,2]] },
    // 75
    { hint: "The line must go on, and this is its only way out.",
      set: [[2,1]] },
    // 76
    { hint: "Suppose C1–C2 gets a line.\nNow the 0 in row 1, column 2 has too many turns at its corners. So C1–C2 gets a cross.",
      set: [[58,2]] },
    // 77
    { hint: "The line must go on, and this is its only way out.",
      set: [[1,1]] },
    // 78
    { hint: "Suppose B1–B2 gets a line.\nNow the 0 in row 1, column 2 has too many turns at its corners. So B1–B2 gets a cross.",
      set: [[57,2]] },
    // 79
    { hint: "The line must go on, and this is its only way out.",
      set: [[0,1]] },
    // 80
    { hint: "The line must go on, and this is its only way out.",
      set: [[56,1]] },
    // 81
    { hint: "Suppose E4–E5 gets a cross.\nNow the 4 in row 3, column 5 can not get enough turns at its corners. So E4–E5 gets a line.",
      set: [[84,1]] },
    // 82
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[24,2]] },
    // 83
    { hint: "This cell already has two lines. No more lines can touch it.",
      set: [[31,2]] },
    // 84
    { hint: "Suppose C2–D2 gets a line.\nThen D2–D3 gets a line: the line must go on, and this is its only way out.\nNow the 1 in row 1, column 4 has too many turns at its corners. So C2–D2 gets a cross.",
      set: [[9,2]] },
    // 85
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[67,2]] },
    // 86
    { hint: "Suppose B2–C2 gets a line.\nThen C2–C3 gets a line: the line must go on, and this is its only way out.\nNow the 0 in row 1, column 2 has too many turns at its corners. So B2–C2 gets a cross.",
      set: [[8,2]] },
    // 87
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[66,2]] },
    // 88
    { hint: "Suppose A2–B2 gets a line.\nThen B2–B3 gets a line: the line must go on, and this is its only way out.\nNow the 0 in row 1, column 2 has too many turns at its corners. So A2–B2 gets a cross.",
      set: [[7,2]] },
    // 89
    { hint: "The line must go on, and this is its only way out.",
      set: [[64,1]] },
    // 90
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[65,2]] },
    // 91
    { hint: "Suppose C5–D5 gets a line.\nThen D4–D5 gets a line: the line must go on, and this is its only way out.\nNow the 0 in row 4, column 3 has too many turns at its corners. So C5–D5 gets a cross.",
      set: [[30,2]] },
    // 92
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[83,2]] },
    // 93
    { hint: "Suppose C4–D4 gets a line.\nThen D3–D4 gets a line: the line must go on, and this is its only way out.\nNow the 0 in row 4, column 3 has too many turns at its corners. So C4–D4 gets a cross.",
      set: [[23,2]] },
    // 94
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[75,2]] },
    // 95
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[16,2]] },
    // 96
    { hint: "Suppose B3–C3 gets a line.\nThen C3–C4 gets a line: the line must go on, and this is its only way out.\nNow the 0 in row 3, column 2 has too many turns at its corners. So B3–C3 gets a cross.",
      set: [[15,2]] },
    // 97
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[74,2]] },
    // 98
    { hint: "Suppose A3–B3 gets a line.\nThen B3–B4 gets a line: the line must go on, and this is its only way out.\nNow the 0 in row 3, column 2 has too many turns at its corners. So A3–B3 gets a cross.",
      set: [[14,2]] },
    // 99
    { hint: "The line must go on, and this is its only way out.",
      set: [[72,1]] },
    // 100
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[73,2]] },
    // 101
    { hint: "Suppose A4–B4 gets a line.\nNow the 0 in row 4, column 1 has too many turns at its corners. So A4–B4 gets a cross.",
      set: [[21,2]] },
    // 102
    { hint: "The line must go on, and this is its only way out.",
      set: [[80,1]] },
    // 103
    { hint: "Suppose A5–B5 gets a line.\nNow the 0 in row 4, column 1 has too many turns at its corners. So A5–B5 gets a cross.",
      set: [[28,2]] },
    // 104
    { hint: "The line must go on, and this is its only way out.",
      set: [[88,1]] },
    // 105
    { hint: "The line must go on, and this is its only way out.",
      set: [[35,1]] },
    // 106
    { hint: "Suppose B4–C4 gets a line.\nThen B4–B5 gets a line: the line must go on, and this is its only way out.\nNow the 0 in row 3, column 2 has too many turns at its corners. So B4–C4 gets a cross.",
      set: [[22,2]] },
    // 107
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[81,2]] },
    // 108
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[82,2]] },
    // 109
    { hint: "Suppose B5–C5 gets a line.\nThen B5–B6 gets a line: the line must go on, and this is its only way out.\nNow the 0 in row 4, column 1 has too many turns at its corners. So B5–C5 gets a cross.",
      set: [[29,2]] },
    // 110
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[89,2]] },
    // 111
    { hint: "The loop can not pass through this cell: it has only one open side.",
      set: [[90,2]] },
    // 112
    { hint: "The line must go on, and this is its only way out.",
      set: [[36,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
