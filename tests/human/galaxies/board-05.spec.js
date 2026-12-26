// Galaxies, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('galaxies', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoiZ2FsYXhpZXMiLCJkIjp7InIiOjEwLCJjIjoxMCwiZCI6IjEyLjE3LDE2LjEyLDE5LjMsOC4xNSwxMy42LDEwLjEsMy40LDEwLjksMTMuMTksMS4xNiwxNi4zLDIuMTAsMTkuMTUsMTkuMTksMTAuMTMsMTEuMTUsNS4xOSwxNi4xNiw2LjcsMTkuMTAsMy4xNiw5LjMsMTYuMTksOS4xOSwxOS43LDEuMSwxNy41LDMuNywxLjUsNS4xNiwxMy4xMyw3LjE3LDEzLjMsMTcuOSwxNy43LDE1LjUsMTkuMTcsNS4xMyw5LjUifX0',
  steps: [
    // 1
    { hint: "A1 belongs to the dot in A1, but B1 can not: its mirror cell around the dot in A1 is off the board. So a wall goes between them.",
      set: [[0,1]] },
    // 2
    { hint: "F1 belongs to the dot between E1 and F2 and G1 to the dot between H1 and I1, so a wall goes between them.",
      set: [[5,1]] },
    // 3
    { hint: "A2 belongs to the dot between A5 and A6 and B2 to the dot between B2 and C2, so a wall goes between them.",
      set: [[9,1]] },
    // 4
    { hint: "C2 belongs to the dot between B2 and C2 and D2 to the dot in D2, so a wall goes between them.",
      set: [[11,1]] },
    // 5
    { hint: "D2 belongs to the dot in D2 and E2 to the dot between E1 and F2, so a wall goes between them.",
      set: [[12,1]] },
    // 6
    { hint: "G3 belongs to the dot in G3, but F3 can not: its mirror cell H3 can not belong to the dot in G3. So a wall goes between them.",
      set: [[23,1]] },
    // 7
    { hint: "G3 belongs to the dot in G3 and H3 to the dot between H3 and I3, so a wall goes between them.",
      set: [[24,1]] },
    // 8
    { hint: "I3 belongs to the dot between H3 and I3 and J3 to the dot in J3, so a wall goes between them.",
      set: [[26,1]] },
    // 9
    { hint: "H4 belongs to the dot between H4 and H5 and I4 to the dot in I4, so a wall goes between them.",
      set: [[34,1]] },
    // 10
    { hint: "I4 belongs to the dot in I4, but J4 can not: its mirror cell H4 can not belong to the dot in I4. So a wall goes between them.",
      set: [[35,1]] },
    // 11
    { hint: "A5 belongs to the dot between A5 and A6 and B5 to the dot in B5, so a wall goes between them.",
      set: [[36,1]] },
    // 12
    { hint: "B5 belongs to the dot in B5 and C5 to the dot in C5, so a wall goes between them.",
      set: [[37,1]] },
    // 13
    { hint: "C5 belongs to the dot in C5 and D5 to the dot between E5 and E6, so a wall goes between them.",
      set: [[38,1]] },
    // 14
    { hint: "F5 belongs to the dot between E5 and E6 and G5 to the dot between G5 and G6, so a wall goes between them.",
      set: [[41,1]] },
    // 15
    { hint: "G5 belongs to the dot between G5 and G6 and H5 to the dot between H4 and H5, so a wall goes between them.",
      set: [[42,1]] },
    // 16
    { hint: "I5 belongs to the dot between H4 and H5 and J5 to the dot in J5, so a wall goes between them.",
      set: [[44,1]] },
    // 17
    { hint: "A6 belongs to the dot between A5 and A6, but B6 can not: its mirror cell around the dot between A5 and A6 is off the board. So a wall goes between them.",
      set: [[45,1]] },
    // 18
    { hint: "F6 belongs to the dot between E5 and E6 and G6 to the dot between G5 and G6, so a wall goes between them.",
      set: [[50,1]] },
    // 19
    { hint: "G6 belongs to the dot between G5 and G6 and H6 to the dot in H6, so a wall goes between them.",
      set: [[51,1]] },
    // 20
    { hint: "H6 belongs to the dot in H6 and I6 to the dot between I6 and I7, so a wall goes between them.",
      set: [[52,1]] },
    // 21
    { hint: "A7 belongs to the dot between A5 and A6 and B7 to the dot in B7, so a wall goes between them.",
      set: [[54,1]] },
    // 22
    { hint: "B7 belongs to the dot in B7 and C7 to the dot between C7 and D7, so a wall goes between them.",
      set: [[55,1]] },
    // 23
    { hint: "D7 belongs to the dot between C7 and D7 and E7 to the dot between E5 and E6, so a wall goes between them.",
      set: [[57,1]] },
    // 24
    { hint: "E7 belongs to the dot between E5 and E6, but F7 can not: its mirror cell D4 can not belong to the dot between E5 and E6. So a wall goes between them.",
      set: [[58,1]] },
    // 25
    { hint: "I7 belongs to the dot between I6 and I7 and J7 to the dot in J7, so a wall goes between them.",
      set: [[62,1]] },
    // 26
    { hint: "A8 belongs to the dot between A5 and A6 and B8 to the dot between B8 and B9, so a wall goes between them.",
      set: [[63,1]] },
    // 27
    { hint: "B8 belongs to the dot between B8 and B9 and C8 to the dot in C8, so a wall goes between them.",
      set: [[64,1]] },
    // 28
    { hint: "C8 belongs to the dot in C8, but D8 can not: its mirror cell B8 can not belong to the dot in C8. So a wall goes between them.",
      set: [[65,1]] },
    // 29
    { hint: "F8 belongs to the dot between F8 and G9, but E8 can not: its mirror cell H9 can not belong to the dot between F8 and G9. So a wall goes between them.",
      set: [[67,1]] },
    // 30
    { hint: "G8 belongs to the dot between F8 and G9 and H8 to the dot between H8 and I9, so a wall goes between them.",
      set: [[69,1]] },
    // 31
    { hint: "I8 belongs to the dot between H8 and I9 and J8 to the dot between J8 and J9, so a wall goes between them.",
      set: [[71,1]] },
    // 32
    { hint: "A9 belongs to the dot between A5 and A6 and B9 to the dot between B8 and B9, so a wall goes between them.",
      set: [[72,1]] },
    // 33
    { hint: "B9 belongs to the dot between B8 and B9 and C9 to the dot in C9, so a wall goes between them.",
      set: [[73,1]] },
    // 34
    { hint: "C9 belongs to the dot in C9 and D9 to the dot in D9, so a wall goes between them.",
      set: [[74,1]] },
    // 35
    { hint: "D9 belongs to the dot in D9 and E9 to the dot in E9, so a wall goes between them.",
      set: [[75,1]] },
    // 36
    { hint: "E9 belongs to the dot in E9 and F9 to the dot between F8 and G9, so a wall goes between them.",
      set: [[76,1]] },
    // 37
    { hint: "G9 belongs to the dot between F8 and G9 and H9 to the dot between H8 and I9, so a wall goes between them.",
      set: [[78,1]] },
    // 38
    { hint: "I9 belongs to the dot between H8 and I9 and J9 to the dot between J8 and J9, so a wall goes between them.",
      set: [[80,1]] },
    // 39
    { hint: "C10 belongs to the dot in B10 and D10 to the dot in D10, so a wall goes between them.",
      set: [[83,1]] },
    // 40
    { hint: "D10 belongs to the dot in D10 and E10 to the dot between E10 and F10, so a wall goes between them.",
      set: [[84,1]] },
    // 41
    { hint: "F10 belongs to the dot between E10 and F10 and G10 to the dot between F8 and G9, so a wall goes between them.",
      set: [[86,1]] },
    // 42
    { hint: "G10 belongs to the dot between F8 and G9 and H10 to the dot in H10, so a wall goes between them.",
      set: [[87,1]] },
    // 43
    { hint: "H10 belongs to the dot in H10 and I10 to the dot in I10, so a wall goes between them.",
      set: [[88,1]] },
    // 44
    { hint: "I10 belongs to the dot in I10 and J10 to the dot in J10, so a wall goes between them.",
      set: [[89,1]] },
    // 45
    { hint: "A1 belongs to the dot in A1 and A2 to the dot between A5 and A6, so a wall goes between them.",
      set: [[90,1]] },
    // 46
    { hint: "C1 belongs to the dot in C1 and C2 to the dot between B2 and C2, so a wall goes between them.",
      set: [[92,1]] },
    // 47
    { hint: "D2 belongs to the dot in D2, but D1 can not: its mirror cell D3 can not belong to the dot in D2. So a wall goes between them.",
      set: [[93,1]] },
    // 48
    { hint: "G1 belongs to the dot between H1 and I1, but G2 can not: its mirror cell around the dot between H1 and I1 is off the board. So a wall goes between them.",
      set: [[96,1]] },
    // 49
    { hint: "H1 belongs to the dot between H1 and I1 and H2 to the dot between H2 and I2, so a wall goes between them.",
      set: [[97,1]] },
    // 50
    { hint: "I1 belongs to the dot between H1 and I1 and I2 to the dot between H2 and I2, so a wall goes between them.",
      set: [[98,1]] },
    // 51
    { hint: "J1 belongs to the dot between H1 and I1, but J2 can not: its mirror cell around the dot between H1 and I1 is off the board. So a wall goes between them.",
      set: [[99,1]] },
    // 52
    { hint: "B2 belongs to the dot between B2 and C2 and B3 to the dot between D3 and D4, so a wall goes between them.",
      set: [[101,1]] },
    // 53
    { hint: "D2 belongs to the dot in D2 and D3 to the dot between D3 and D4, so a wall goes between them.",
      set: [[103,1]] },
    // 54
    { hint: "E2 belongs to the dot between E1 and F2, but E3 can not: its mirror cell around the dot between E1 and F2 is off the board. So a wall goes between them.",
      set: [[104,1]] },
    // 55
    { hint: "F2 belongs to the dot between E1 and F2, but F3 can not: its mirror cell around the dot between E1 and F2 is off the board. So a wall goes between them.",
      set: [[105,1]] },
    // 56
    { hint: "H2 belongs to the dot between H2 and I2 and H3 to the dot between H3 and I3, so a wall goes between them.",
      set: [[107,1]] },
    // 57
    { hint: "I2 belongs to the dot between H2 and I2 and I3 to the dot between H3 and I3, so a wall goes between them.",
      set: [[108,1]] },
    // 58
    { hint: "H3 belongs to the dot between H3 and I3 and H4 to the dot between H4 and H5, so a wall goes between them.",
      set: [[117,1]] },
    // 59
    { hint: "I3 belongs to the dot between H3 and I3 and I4 to the dot in I4, so a wall goes between them.",
      set: [[118,1]] },
    // 60
    { hint: "D4 belongs to the dot between D3 and D4 and D5 to the dot between E5 and E6, so a wall goes between them.",
      set: [[123,1]] },
    // 61
    { hint: "F4 belongs to the dot between D3 and D4 and F5 to the dot between E5 and E6, so a wall goes between them.",
      set: [[125,1]] },
    // 62
    { hint: "G5 belongs to the dot between G5 and G6, but G4 can not: its mirror cell G7 can not belong to the dot between G5 and G6. So a wall goes between them.",
      set: [[126,1]] },
    // 63
    { hint: "I4 belongs to the dot in I4 and I5 to the dot between H4 and H5, so a wall goes between them.",
      set: [[128,1]] },
    // 64
    { hint: "H5 belongs to the dot between H4 and H5 and H6 to the dot in H6, so a wall goes between them.",
      set: [[137,1]] },
    // 65
    { hint: "I5 belongs to the dot between H4 and H5 and I6 to the dot between I6 and I7, so a wall goes between them.",
      set: [[138,1]] },
    // 66
    { hint: "B7 belongs to the dot in B7, but B6 can not: its mirror cell B8 can not belong to the dot in B7. So a wall goes between them.",
      set: [[141,1]] },
    // 67
    { hint: "D7 belongs to the dot between C7 and D7, but D6 can not: its mirror cell C8 can not belong to the dot between C7 and D7. So a wall goes between them.",
      set: [[143,1]] },
    // 68
    { hint: "F6 belongs to the dot between E5 and E6, but F7 can not: its mirror cell D4 can not belong to the dot between E5 and E6. So a wall goes between them.",
      set: [[145,1]] },
    // 69
    { hint: "G6 belongs to the dot between G5 and G6 and G7 to the dot in G7, so a wall goes between them.",
      set: [[146,1]] },
    // 70
    { hint: "H6 belongs to the dot in H6, but H7 can not: its mirror cell H5 can not belong to the dot in H6. So a wall goes between them.",
      set: [[147,1]] },
    // 71
    { hint: "J7 belongs to the dot in J7, but J6 can not: its mirror cell J8 can not belong to the dot in J7. So a wall goes between them.",
      set: [[149,1]] },
    // 72
    { hint: "B7 belongs to the dot in B7 and B8 to the dot between B8 and B9, so a wall goes between them.",
      set: [[151,1]] },
    // 73
    { hint: "C7 belongs to the dot between C7 and D7 and C8 to the dot in C8, so a wall goes between them.",
      set: [[152,1]] },
    // 74
    { hint: "G7 belongs to the dot in G7 and G8 to the dot between F8 and G9, so a wall goes between them.",
      set: [[156,1]] },
    // 75
    { hint: "H8 belongs to the dot between H8 and I9, but H7 can not: its mirror cell I10 can not belong to the dot between H8 and I9. So a wall goes between them.",
      set: [[157,1]] },
    // 76
    { hint: "I7 belongs to the dot between I6 and I7 and I8 to the dot between H8 and I9, so a wall goes between them.",
      set: [[158,1]] },
    // 77
    { hint: "J7 belongs to the dot in J7 and J8 to the dot between J8 and J9, so a wall goes between them.",
      set: [[159,1]] },
    // 78
    { hint: "C8 belongs to the dot in C8 and C9 to the dot in C9, so a wall goes between them.",
      set: [[162,1]] },
    // 79
    { hint: "D9 belongs to the dot in D9, but D8 can not: its mirror cell D10 can not belong to the dot in D9. So a wall goes between them.",
      set: [[163,1]] },
    // 80
    { hint: "E9 belongs to the dot in E9, but E8 can not: its mirror cell E10 can not belong to the dot in E9. So a wall goes between them.",
      set: [[164,1]] },
    // 81
    { hint: "A9 belongs to the dot between A5 and A6 and A10 to the dot in B10, so a wall goes between them.",
      set: [[170,1]] },
    // 82
    { hint: "B9 belongs to the dot between B8 and B9 and B10 to the dot in B10, so a wall goes between them.",
      set: [[171,1]] },
    // 83
    { hint: "C9 belongs to the dot in C9 and C10 to the dot in B10, so a wall goes between them.",
      set: [[172,1]] },
    // 84
    { hint: "D9 belongs to the dot in D9 and D10 to the dot in D10, so a wall goes between them.",
      set: [[173,1]] },
    // 85
    { hint: "E9 belongs to the dot in E9 and E10 to the dot between E10 and F10, so a wall goes between them.",
      set: [[174,1]] },
    // 86
    { hint: "F9 belongs to the dot between F8 and G9 and F10 to the dot between E10 and F10, so a wall goes between them.",
      set: [[175,1]] },
    // 87
    { hint: "H9 belongs to the dot between H8 and I9 and H10 to the dot in H10, so a wall goes between them.",
      set: [[177,1]] },
    // 88
    { hint: "I9 belongs to the dot between H8 and I9 and I10 to the dot in I10, so a wall goes between them.",
      set: [[178,1]] },
    // 89
    { hint: "J9 belongs to the dot between J8 and J9 and J10 to the dot in J10, so a wall goes between them.",
      set: [[179,1]] },
    // 90
    { hint: "Suppose A3 belongs to the dot between D3 and D4. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nA3 belongs to the dot between A5 and A6 and B3 to the dot between D3 and D4, so a wall goes between them.",
      set: [[18,1]] },
    // 91
    { hint: "F4 belongs to the dot between D3 and D4, but G4 can not: its mirror cell A3 can not belong to the dot between D3 and D4. So a wall goes between them.",
      set: [[32,1]] },
    // 92
    { hint: "Suppose A4 belongs to the dot in B5. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nA4 belongs to the dot between A5 and A6, but B4 can not: its mirror cell around the dot between A5 and A6 is off the board. So a wall goes between them.",
      set: [[27,1]] },
    // 93
    { hint: "Suppose A4 belongs to the dot in B5. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nSuppose E4 belongs to the dot between D3 and D4. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nB3 belongs to the dot between D3 and D4 and C3 to the dot between B2 and C2, so a wall goes between them.",
      set: [[19,1]] },
    // 94
    { hint: "C3 belongs to the dot between B2 and C2 and D3 to the dot between D3 and D4, so a wall goes between them.",
      set: [[20,1]] },
    // 95
    { hint: "D4 belongs to the dot between D3 and D4 and E4 to the dot between E5 and E6, so a wall goes between them.",
      set: [[30,1]] },
    // 96
    { hint: "E4 belongs to the dot between E5 and E6 and F4 to the dot between D3 and D4, so a wall goes between them.",
      set: [[31,1]] },
    // 97
    { hint: "C3 belongs to the dot between B2 and C2, but C4 can not: its mirror cell around the dot between B2 and C2 is off the board. So a wall goes between them.",
      set: [[112,1]] },
    // 98
    { hint: "Suppose B1 belongs to the dot in C1. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nB1 belongs to the dot between B2 and C2 and C1 to the dot in C1, so a wall goes between them.",
      set: [[1,1]] },
    // 99
    { hint: "C1 belongs to the dot in C1 and D1 to the dot between E1 and F2, so a wall goes between them.",
      set: [[2,1]] },
    // 100
    { hint: "Suppose E3 belongs to the dot between E5 and E6. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nE3 belongs to the dot between D3 and D4 and E4 to the dot between E5 and E6, so a wall goes between them.",
      set: [[114,1]] },
    // 101
    { hint: "E7 belongs to the dot between E5 and E6 and E8 to the dot between C7 and D7, so a wall goes between them.",
      set: [[154,1]] },
    // 102
    { hint: "Suppose A4 belongs to the dot in B5. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nSuppose C4 belongs to the dot in C5. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nC6 belongs to the dot between C7 and D7 and D6 to the dot between E5 and E6, so a wall goes between them.",
      set: [[47,1]] },
    // 103
    { hint: "Suppose A4 belongs to the dot in B5. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nSuppose C4 belongs to the dot in C5. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nC4 belongs to the dot between D3 and D4 and C5 to the dot in C5, so a wall goes between them.",
      set: [[122,1]] },
    // 104
    { hint: "C5 belongs to the dot in C5, but C6 can not: its mirror cell C4 can not belong to the dot in C5. So a wall goes between them.",
      set: [[132,1]] },
    // 105
    { hint: "Suppose A4 belongs to the dot in B5. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nSuppose B4 belongs to the dot in B5. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nB4 belongs to the dot between D3 and D4 and B5 to the dot in B5, so a wall goes between them.",
      set: [[121,1]] },
    // 106
    { hint: "B5 belongs to the dot in B5 and B6 to the dot between C7 and D7, so a wall goes between them.",
      set: [[131,1]] },
    // 107
    { hint: "Suppose G4 belongs to the dot in G3. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nG3 belongs to the dot in G3, but G2 can not: its mirror cell G4 can not belong to the dot in G3. So a wall goes between them.",
      set: [[106,1]] },
    // 108
    { hint: "G3 belongs to the dot in G3 and G4 to the dot between H4 and H5, so a wall goes between them.",
      set: [[116,1]] },
    // 109
    { hint: "Suppose G2 belongs to the dot between H2 and I2. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nG2 belongs to the dot between E1 and F2 and H2 to the dot between H2 and I2, so a wall goes between them.",
      set: [[15,1]] },
    // 110
    { hint: "I2 belongs to the dot between H2 and I2 and J2 to the dot in J3, so a wall goes between them.",
      set: [[17,1]] },
    // 111
    { hint: "Suppose J4 belongs to the dot in J5. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nJ4 belongs to the dot in J3 and J5 to the dot in J5, so a wall goes between them.",
      set: [[129,1]] },
    // 112
    { hint: "J5 belongs to the dot in J5 and J6 to the dot between I6 and I7, so a wall goes between them.",
      set: [[139,1]] },
    // 113
    { hint: "Suppose F7 belongs to the dot in G7. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nF7 belongs to the dot between F8 and G9 and G7 to the dot in G7, so a wall goes between them.",
      set: [[59,1]] },
    // 114
    { hint: "G7 belongs to the dot in G7 and H7 to the dot between I6 and I7, so a wall goes between them.",
      set: [[60,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
