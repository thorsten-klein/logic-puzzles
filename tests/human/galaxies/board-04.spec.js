// Galaxies, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('galaxies', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoiZ2FsYXhpZXMiLCJkIjp7InIiOjksImMiOjksImQiOiIxNC4xMSwxMi41LDEuNCwzLjEyLDExLjEzLDMuMSwyLjksOS43LDcuMTIsMTAuMTUsNS43LDMuMTcsMTIuMTcsMTEuMSwxNi41LDE2LjEsNy4zLDUuMTMsMS4xNSwxNS4xNSw1LjEsMTcuOCwzLjE1LDMuNSw3LjEsNS4zLDUuOSwxNi4xMywxMy4xLDE1LjMsNy43LDMuMyw1LjE1In19',
  steps: [
    // 1
    { hint: "D1 belongs to the dot between B1 and C1 and E1 to the dot between E1 and E2, so a wall goes between them.",
      set: [[3,1]] },
    // 2
    { hint: "F1 belongs to the dot between E1 and E2, but G1 can not: its mirror cell C2 can not belong to the dot between E1 and E2. So a wall goes between them.",
      set: [[5,1]] },
    // 3
    { hint: "A2 belongs to the dot in A2 and B2 to the dot in B2, so a wall goes between them.",
      set: [[8,1]] },
    // 4
    { hint: "B2 belongs to the dot in B2 and C2 to the dot in C2, so a wall goes between them.",
      set: [[9,1]] },
    // 5
    { hint: "C2 belongs to the dot in C2 and D2 to the dot between E1 and E2, so a wall goes between them.",
      set: [[10,1]] },
    // 6
    { hint: "E2 belongs to the dot between E1 and E2 and F2 to the dot between F2 and G2, so a wall goes between them.",
      set: [[12,1]] },
    // 7
    { hint: "G2 belongs to the dot between F2 and G2 and H2 to the dot in H2, so a wall goes between them.",
      set: [[14,1]] },
    // 8
    { hint: "H2 belongs to the dot in H2 and I2 to the dot in I2, so a wall goes between them.",
      set: [[15,1]] },
    // 9
    { hint: "A3 belongs to the dot in A3 and B3 to the dot in B3, so a wall goes between them.",
      set: [[16,1]] },
    // 10
    { hint: "B3 belongs to the dot in B3, but C3 can not: its mirror cell A3 can not belong to the dot in B3. So a wall goes between them.",
      set: [[17,1]] },
    // 11
    { hint: "D3 belongs to the dot in D3, but C3 can not: its mirror cell E3 can not belong to the dot in D3. So a wall goes between them.",
      set: [[18,1]] },
    // 12
    { hint: "D3 belongs to the dot in D3 and E3 to the dot in E3, so a wall goes between them.",
      set: [[19,1]] },
    // 13
    { hint: "E3 belongs to the dot in E3, but F3 can not: its mirror cell D3 can not belong to the dot in E3. So a wall goes between them.",
      set: [[20,1]] },
    // 14
    { hint: "G3 belongs to the dot in G3, but F3 can not: its mirror cell H3 can not belong to the dot in G3. So a wall goes between them.",
      set: [[21,1]] },
    // 15
    { hint: "G3 belongs to the dot in G3 and H3 to the dot in H3, so a wall goes between them.",
      set: [[22,1]] },
    // 16
    { hint: "H3 belongs to the dot in H3 and I3 to the dot in I2, so a wall goes between them.",
      set: [[23,1]] },
    // 17
    { hint: "A4 belongs to the dot in A4 and B4 to the dot in B4, so a wall goes between them.",
      set: [[24,1]] },
    // 18
    { hint: "B4 belongs to the dot in B4, but C4 can not: its mirror cell A4 can not belong to the dot in B4. So a wall goes between them.",
      set: [[25,1]] },
    // 19
    { hint: "H5 belongs to the dot between H5 and H6, but G5 can not: its mirror cell I6 can not belong to the dot between H5 and H6. So a wall goes between them.",
      set: [[38,1]] },
    // 20
    { hint: "H5 belongs to the dot between H5 and H6 and I5 to the dot between I6 and I7, so a wall goes between them.",
      set: [[39,1]] },
    // 21
    { hint: "A6 belongs to the dot in A6 and B6 to the dot between C6 and C7, so a wall goes between them.",
      set: [[40,1]] },
    // 22
    { hint: "D6 belongs to the dot between C6 and C7 and E6 to the dot in D5, so a wall goes between them.",
      set: [[43,1]] },
    // 23
    { hint: "E6 belongs to the dot in D5 and F6 to the dot between F7 and F8, so a wall goes between them.",
      set: [[44,1]] },
    // 24
    { hint: "F6 belongs to the dot between F7 and F8 and G6 to the dot in G6, so a wall goes between them.",
      set: [[45,1]] },
    // 25
    { hint: "G6 belongs to the dot in G6 and H6 to the dot between H5 and H6, so a wall goes between them.",
      set: [[46,1]] },
    // 26
    { hint: "H6 belongs to the dot between H5 and H6 and I6 to the dot between I6 and I7, so a wall goes between them.",
      set: [[47,1]] },
    // 27
    { hint: "A7 belongs to the dot in A7, but B7 can not: its mirror cell around the dot in A7 is off the board. So a wall goes between them.",
      set: [[48,1]] },
    // 28
    { hint: "D7 belongs to the dot between C6 and C7 and E7 to the dot in D5, so a wall goes between them.",
      set: [[51,1]] },
    // 29
    { hint: "E7 belongs to the dot in D5 and F7 to the dot between F7 and F8, so a wall goes between them.",
      set: [[52,1]] },
    // 30
    { hint: "I7 belongs to the dot between I6 and I7, but H7 can not: its mirror cell around the dot between I6 and I7 is off the board. So a wall goes between them.",
      set: [[55,1]] },
    // 31
    { hint: "A8 belongs to the dot between A8 and A9 and B8 to the dot in B8, so a wall goes between them.",
      set: [[56,1]] },
    // 32
    { hint: "B8 belongs to the dot in B8 and C8 to the dot between C8 and C9, so a wall goes between them.",
      set: [[57,1]] },
    // 33
    { hint: "F8 belongs to the dot between F7 and F8 and G8 to the dot between G8 and G9, so a wall goes between them.",
      set: [[61,1]] },
    // 34
    { hint: "G8 belongs to the dot between G8 and G9 and H8 to the dot in H8, so a wall goes between them.",
      set: [[62,1]] },
    // 35
    { hint: "H8 belongs to the dot in H8 and I8 to the dot between I6 and I7, so a wall goes between them.",
      set: [[63,1]] },
    // 36
    { hint: "A9 belongs to the dot between A8 and A9, but B9 can not: its mirror cell around the dot between A8 and A9 is off the board. So a wall goes between them.",
      set: [[64,1]] },
    // 37
    { hint: "C9 belongs to the dot between C8 and C9 and D9 to the dot between D9 and E9, so a wall goes between them.",
      set: [[66,1]] },
    // 38
    { hint: "E9 belongs to the dot between D9 and E9 and F9 to the dot between F7 and F8, so a wall goes between them.",
      set: [[68,1]] },
    // 39
    { hint: "F9 belongs to the dot between F7 and F8 and G9 to the dot between G8 and G9, so a wall goes between them.",
      set: [[69,1]] },
    // 40
    { hint: "G9 belongs to the dot between G8 and G9 and H9 to the dot in H8, so a wall goes between them.",
      set: [[70,1]] },
    // 41
    { hint: "A1 belongs to the dot between B1 and C1 and A2 to the dot in A2, so a wall goes between them.",
      set: [[72,1]] },
    // 42
    { hint: "B1 belongs to the dot between B1 and C1 and B2 to the dot in B2, so a wall goes between them.",
      set: [[73,1]] },
    // 43
    { hint: "C1 belongs to the dot between B1 and C1 and C2 to the dot in C2, so a wall goes between them.",
      set: [[74,1]] },
    // 44
    { hint: "D1 belongs to the dot between B1 and C1 and D2 to the dot between E1 and E2, so a wall goes between them.",
      set: [[75,1]] },
    // 45
    { hint: "F1 belongs to the dot between E1 and E2 and F2 to the dot between F2 and G2, so a wall goes between them.",
      set: [[77,1]] },
    // 46
    { hint: "H1 belongs to the dot in H1 and H2 to the dot in H2, so a wall goes between them.",
      set: [[79,1]] },
    // 47
    { hint: "A2 belongs to the dot in A2 and A3 to the dot in A3, so a wall goes between them.",
      set: [[81,1]] },
    // 48
    { hint: "B2 belongs to the dot in B2 and B3 to the dot in B3, so a wall goes between them.",
      set: [[82,1]] },
    // 49
    { hint: "C2 belongs to the dot in C2, but C3 can not: its mirror cell C1 can not belong to the dot in C2. So a wall goes between them.",
      set: [[83,1]] },
    // 50
    { hint: "D2 belongs to the dot between E1 and E2 and D3 to the dot in D3, so a wall goes between them.",
      set: [[84,1]] },
    // 51
    { hint: "E2 belongs to the dot between E1 and E2 and E3 to the dot in E3, so a wall goes between them.",
      set: [[85,1]] },
    // 52
    { hint: "G2 belongs to the dot between F2 and G2 and G3 to the dot in G3, so a wall goes between them.",
      set: [[87,1]] },
    // 53
    { hint: "H2 belongs to the dot in H2 and H3 to the dot in H3, so a wall goes between them.",
      set: [[88,1]] },
    // 54
    { hint: "A3 belongs to the dot in A3 and A4 to the dot in A4, so a wall goes between them.",
      set: [[90,1]] },
    // 55
    { hint: "B3 belongs to the dot in B3 and B4 to the dot in B4, so a wall goes between them.",
      set: [[91,1]] },
    // 56
    { hint: "D3 belongs to the dot in D3 and D4 to the dot in D4, so a wall goes between them.",
      set: [[93,1]] },
    // 57
    { hint: "E3 belongs to the dot in E3, but E4 can not: its mirror cell E2 can not belong to the dot in E3. So a wall goes between them.",
      set: [[94,1]] },
    // 58
    { hint: "G3 belongs to the dot in G3 and G4 to the dot between F4 and G4, so a wall goes between them.",
      set: [[96,1]] },
    // 59
    { hint: "H3 belongs to the dot in H3, but H4 can not: its mirror cell H2 can not belong to the dot in H3. So a wall goes between them.",
      set: [[97,1]] },
    // 60
    { hint: "I3 belongs to the dot in I2, but I4 can not: its mirror cell around the dot in I2 is off the board. So a wall goes between them.",
      set: [[98,1]] },
    // 61
    { hint: "A4 belongs to the dot in A4, but A5 can not: its mirror cell A3 can not belong to the dot in A4. So a wall goes between them.",
      set: [[99,1]] },
    // 62
    { hint: "B4 belongs to the dot in B4, but B5 can not: its mirror cell B3 can not belong to the dot in B4. So a wall goes between them.",
      set: [[100,1]] },
    // 63
    { hint: "D4 belongs to the dot in D4 and D5 to the dot in D5, so a wall goes between them.",
      set: [[102,1]] },
    // 64
    { hint: "F4 belongs to the dot between F4 and G4, but F5 can not: its mirror cell G3 can not belong to the dot between F4 and G4. So a wall goes between them.",
      set: [[104,1]] },
    // 65
    { hint: "A6 belongs to the dot in A6, but A5 can not: its mirror cell A7 can not belong to the dot in A6. So a wall goes between them.",
      set: [[108,1]] },
    // 66
    { hint: "C5 belongs to the dot in D5 and C6 to the dot between C6 and C7, so a wall goes between them.",
      set: [[110,1]] },
    // 67
    { hint: "D5 belongs to the dot in D5 and D6 to the dot between C6 and C7, so a wall goes between them.",
      set: [[111,1]] },
    // 68
    { hint: "F6 belongs to the dot between F7 and F8, but F5 can not: its mirror cell around the dot between F7 and F8 is off the board. So a wall goes between them.",
      set: [[113,1]] },
    // 69
    { hint: "A6 belongs to the dot in A6 and A7 to the dot in A7, so a wall goes between them.",
      set: [[117,1]] },
    // 70
    { hint: "A7 belongs to the dot in A7 and A8 to the dot between A8 and A9, so a wall goes between them.",
      set: [[126,1]] },
    // 71
    { hint: "C7 belongs to the dot between C6 and C7 and C8 to the dot between C8 and C9, so a wall goes between them.",
      set: [[128,1]] },
    // 72
    { hint: "E7 belongs to the dot in D5, but E8 can not: its mirror cell C2 can not belong to the dot in D5. So a wall goes between them.",
      set: [[130,1]] },
    // 73
    { hint: "G8 belongs to the dot between G8 and G9, but G7 can not: its mirror cell around the dot between G8 and G9 is off the board. So a wall goes between them.",
      set: [[132,1]] },
    // 74
    { hint: "D9 belongs to the dot between D9 and E9, but D8 can not: its mirror cell around the dot between D9 and E9 is off the board. So a wall goes between them.",
      set: [[138,1]] },
    // 75
    { hint: "E9 belongs to the dot between D9 and E9, but E8 can not: its mirror cell around the dot between D9 and E9 is off the board. So a wall goes between them.",
      set: [[139,1]] },
    // 76
    { hint: "Suppose I1 belongs to the dot in H1. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nG1 belongs to the dot between F2 and G2 and H1 to the dot in H1, so a wall goes between them.",
      set: [[6,1]] },
    // 77
    { hint: "H1 belongs to the dot in H1 and I1 to the dot in I2, so a wall goes between them.",
      set: [[7,1]] },
    // 78
    { hint: "Suppose C3 belongs to the dot in D4. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nE5 belongs to the dot in D5, but E4 can not: its mirror cell C6 can not belong to the dot in D5. So a wall goes between them.",
      set: [[103,1]] },
    // 79
    { hint: "Suppose C3 belongs to the dot in D4. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nSuppose F3 belongs to the dot between F4 and G4. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nF3 belongs to the dot between F2 and G2 and F4 to the dot between F4 and G4, so a wall goes between them.",
      set: [[95,1]] },
    // 80
    { hint: "G4 belongs to the dot between F4 and G4, but G5 can not: its mirror cell F3 can not belong to the dot between F4 and G4. So a wall goes between them.",
      set: [[105,1]] },
    // 81
    { hint: "Suppose C3 belongs to the dot in D4. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nSuppose C4 belongs to the dot in D4. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nC4 belongs to the dot in D5 and D4 to the dot in D4, so a wall goes between them.",
      set: [[26,1]] },
    // 82
    { hint: "D4 belongs to the dot in D4 and E4 to the dot between F4 and G4, so a wall goes between them.",
      set: [[27,1]] },
    // 83
    { hint: "Suppose H4 belongs to the dot between H5 and H6. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nH4 belongs to the dot between F4 and G4 and I4 to the dot between I6 and I7, so a wall goes between them.",
      set: [[31,1]] },
    // 84
    { hint: "Suppose H4 belongs to the dot between H5 and H6. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nH4 belongs to the dot between F4 and G4 and H5 to the dot between H5 and H6, so a wall goes between them.",
      set: [[106,1]] },
    // 85
    { hint: "H6 belongs to the dot between H5 and H6, but H7 can not: its mirror cell H4 can not belong to the dot between H5 and H6. So a wall goes between them.",
      set: [[124,1]] },
    // 86
    { hint: "Suppose B7 belongs to the dot in B8. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nB7 belongs to the dot between C6 and C7 and B8 to the dot in B8, so a wall goes between them.",
      set: [[127,1]] },
    // 87
    { hint: "B8 belongs to the dot in B8 and B9 to the dot between C8 and C9, so a wall goes between them.",
      set: [[136,1]] },
    // 88
    { hint: "Suppose I9 belongs to the dot in H8. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nH9 belongs to the dot in H8 and I9 to the dot between I6 and I7, so a wall goes between them.",
      set: [[71,1]] },
    // 89
    { hint: "Suppose H7 belongs to the dot between F7 and F8. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nSuppose H7 belongs to the dot in G6. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nH7 belongs to the dot in H8, but G7 can not: its mirror cell I9 can not belong to the dot in H8. So a wall goes between them.",
      set: [[54,1]] },
    // 90
    { hint: "Suppose H7 belongs to the dot between F7 and F8. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nSuppose H7 belongs to the dot in G6. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nSuppose B5 belongs to the dot between C6 and C7. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nD8 belongs to the dot between C8 and C9 and E8 to the dot between F7 and F8, so a wall goes between them.",
      set: [[59,1]] },
    // 91
    { hint: "Suppose G7 belongs to the dot in G6. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nG5 belongs to the dot in D5 and G6 to the dot in G6, so a wall goes between them.",
      set: [[114,1]] },
    // 92
    { hint: "G6 belongs to the dot in G6 and G7 to the dot between F7 and F8, so a wall goes between them.",
      set: [[123,1]] },
    // 93
    { hint: "Suppose A5 belongs to the dot between C6 and C7. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nSuppose B5 belongs to the dot between C6 and C7. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nB5 belongs to the dot in D5 and B6 to the dot between C6 and C7, so a wall goes between them.",
      set: [[109,1]] },
    // 94
    { hint: "D7 belongs to the dot between C6 and C7 and D8 to the dot between C8 and C9, so a wall goes between them.",
      set: [[129,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
