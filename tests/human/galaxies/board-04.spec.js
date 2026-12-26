// Galaxies, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('galaxies', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoiZ2FsYXhpZXMiLCJkIjp7InIiOjksImMiOjksImQiOiIxMS4xMiw0LjIsNi4xNCw4LjksMTQuMywxLjIsNy43LDguMSwxNy40LDQuMTcsMi4xMSwxNC4xNSwxNy4xMywyLjUsMTMuMTMsMTEuNSw3LjQsMTEuMiwxNy4xLDE0LjE3LDE1LjExLDcuMTEsMTcuOSwxLjE0LDEuMTcsOS41LDkuMTEsMy4xNSw5LjE3LDE1LjcsMTUuMTMifX0',
  steps: [
    // 1
    { hint: "B1 belongs to the dot between A1 and B1 and C1 to the dot between C1 and C2, so a wall goes between them.",
      set: [[1,1]] },
    // 2
    { hint: "C1 belongs to the dot between C1 and C2 and D1 to the dot in D4, so a wall goes between them.",
      set: [[2,1]] },
    // 3
    { hint: "F1 belongs to the dot between F1 and F2 and G1 to the dot between G1 and H1, so a wall goes between them.",
      set: [[5,1]] },
    // 4
    { hint: "H1 belongs to the dot between G1 and H1 and I1 to the dot in I1, so a wall goes between them.",
      set: [[7,1]] },
    // 5
    { hint: "B2 belongs to the dot between A2 and B3 and C2 to the dot between C1 and C2, so a wall goes between them.",
      set: [[9,1]] },
    // 6
    { hint: "C2 belongs to the dot between C1 and C2, but D2 can not: its mirror cell B1 can not belong to the dot between C1 and C2. So a wall goes between them.",
      set: [[10,1]] },
    // 7
    { hint: "E2 belongs to the dot between E4 and E5 and F2 to the dot between F1 and F2, so a wall goes between them.",
      set: [[12,1]] },
    // 8
    { hint: "H2 belongs to the dot in H2, but G2 can not: its mirror cell I2 can not belong to the dot in H2. So a wall goes between them.",
      set: [[14,1]] },
    // 9
    { hint: "H2 belongs to the dot in H2 and I2 to the dot between I2 and I3, so a wall goes between them.",
      set: [[15,1]] },
    // 10
    { hint: "B3 belongs to the dot between A2 and B3 and C3 to the dot between B4 and C4, so a wall goes between them.",
      set: [[17,1]] },
    // 11
    { hint: "C3 belongs to the dot between B4 and C4 and D3 to the dot in D4, so a wall goes between them.",
      set: [[18,1]] },
    // 12
    { hint: "D3 belongs to the dot in D4 and E3 to the dot between E4 and E5, so a wall goes between them.",
      set: [[19,1]] },
    // 13
    { hint: "H3 belongs to the dot between G3 and H4 and I3 to the dot between I2 and I3, so a wall goes between them.",
      set: [[23,1]] },
    // 14
    { hint: "A4 belongs to the dot between A4 and A5 and B4 to the dot between B4 and C4, so a wall goes between them.",
      set: [[24,1]] },
    // 15
    { hint: "C4 belongs to the dot between B4 and C4 and D4 to the dot in D4, so a wall goes between them.",
      set: [[26,1]] },
    // 16
    { hint: "D4 belongs to the dot in D4 and E4 to the dot between E4 and E5, so a wall goes between them.",
      set: [[27,1]] },
    // 17
    { hint: "E4 belongs to the dot between E4 and E5 and F4 to the dot in F4, so a wall goes between them.",
      set: [[28,1]] },
    // 18
    { hint: "F4 belongs to the dot in F4 and G4 to the dot between G3 and H4, so a wall goes between them.",
      set: [[29,1]] },
    // 19
    { hint: "A5 belongs to the dot between A4 and A5, but B5 can not: its mirror cell around the dot between A4 and A5 is off the board. So a wall goes between them.",
      set: [[32,1]] },
    // 20
    { hint: "E5 belongs to the dot between E4 and E5, but D5 can not: its mirror cell F4 can not belong to the dot between E4 and E5. So a wall goes between them.",
      set: [[35,1]] },
    // 21
    { hint: "E5 belongs to the dot between E4 and E5 and F5 to the dot in F5, so a wall goes between them.",
      set: [[36,1]] },
    // 22
    { hint: "F5 belongs to the dot in F5 and G5 to the dot between F6 and G6, so a wall goes between them.",
      set: [[37,1]] },
    // 23
    { hint: "I5 belongs to the dot in I5, but H5 can not: its mirror cell around the dot in I5 is off the board. So a wall goes between them.",
      set: [[39,1]] },
    // 24
    { hint: "B6 belongs to the dot between A6 and B6 and C6 to the dot in C6, so a wall goes between them.",
      set: [[41,1]] },
    // 25
    { hint: "C6 belongs to the dot in C6, but D6 can not: its mirror cell B6 can not belong to the dot in C6. So a wall goes between them.",
      set: [[42,1]] },
    // 26
    { hint: "No galaxy can hold both D7 and E7, so a wall goes between them.",
      set: [[51,1]] },
    // 27
    { hint: "G7 belongs to the dot in G7, but F7 can not: its mirror cell H7 can not belong to the dot in G7. So a wall goes between them.",
      set: [[53,1]] },
    // 28
    { hint: "G7 belongs to the dot in G7 and H7 to the dot between H7 and H8, so a wall goes between them.",
      set: [[54,1]] },
    // 29
    { hint: "H7 belongs to the dot between H7 and H8 and I7 to the dot between I7 and I8, so a wall goes between them.",
      set: [[55,1]] },
    // 30
    { hint: "F8 belongs to the dot in F8, but E8 can not: its mirror cell G8 can not belong to the dot in F8. So a wall goes between them.",
      set: [[60,1]] },
    // 31
    { hint: "F8 belongs to the dot in F8 and G8 to the dot in G8, so a wall goes between them.",
      set: [[61,1]] },
    // 32
    { hint: "G8 belongs to the dot in G8 and H8 to the dot between H7 and H8, so a wall goes between them.",
      set: [[62,1]] },
    // 33
    { hint: "H8 belongs to the dot between H7 and H8 and I8 to the dot between I7 and I8, so a wall goes between them.",
      set: [[63,1]] },
    // 34
    { hint: "A9 belongs to the dot in A9 and B9 to the dot between B9 and C9, so a wall goes between them.",
      set: [[64,1]] },
    // 35
    { hint: "C9 belongs to the dot between B9 and C9, but D9 can not: its mirror cell A9 can not belong to the dot between B9 and C9. So a wall goes between them.",
      set: [[66,1]] },
    // 36
    { hint: "I9 belongs to the dot between I7 and I8, but H9 can not: its mirror cell around the dot between I7 and I8 is off the board. So a wall goes between them.",
      set: [[71,1]] },
    // 37
    { hint: "A1 belongs to the dot between A1 and B1 and A2 to the dot between A2 and B3, so a wall goes between them.",
      set: [[72,1]] },
    // 38
    { hint: "B1 belongs to the dot between A1 and B1 and B2 to the dot between A2 and B3, so a wall goes between them.",
      set: [[73,1]] },
    // 39
    { hint: "G1 belongs to the dot between G1 and H1, but G2 can not: its mirror cell around the dot between G1 and H1 is off the board. So a wall goes between them.",
      set: [[78,1]] },
    // 40
    { hint: "H1 belongs to the dot between G1 and H1 and H2 to the dot in H2, so a wall goes between them.",
      set: [[79,1]] },
    // 41
    { hint: "I1 belongs to the dot in I1 and I2 to the dot between I2 and I3, so a wall goes between them.",
      set: [[80,1]] },
    // 42
    { hint: "C2 belongs to the dot between C1 and C2 and C3 to the dot between B4 and C4, so a wall goes between them.",
      set: [[83,1]] },
    // 43
    { hint: "F2 belongs to the dot between F1 and F2, but F3 can not: its mirror cell around the dot between F1 and F2 is off the board. So a wall goes between them.",
      set: [[86,1]] },
    // 44
    { hint: "H2 belongs to the dot in H2 and H3 to the dot between G3 and H4, so a wall goes between them.",
      set: [[88,1]] },
    // 45
    { hint: "A3 belongs to the dot between A2 and B3 and A4 to the dot between A4 and A5, so a wall goes between them.",
      set: [[90,1]] },
    // 46
    { hint: "B3 belongs to the dot between A2 and B3 and B4 to the dot between B4 and C4, so a wall goes between them.",
      set: [[91,1]] },
    // 47
    { hint: "F4 belongs to the dot in F4, but F3 can not: its mirror cell F5 can not belong to the dot in F4. So a wall goes between them.",
      set: [[95,1]] },
    // 48
    { hint: "I3 belongs to the dot between I2 and I3, but I4 can not: its mirror cell I1 can not belong to the dot between I2 and I3. So a wall goes between them.",
      set: [[98,1]] },
    // 49
    { hint: "C4 belongs to the dot between B4 and C4 and C5 to the dot in C5, so a wall goes between them.",
      set: [[101,1]] },
    // 50
    { hint: "F4 belongs to the dot in F4 and F5 to the dot in F5, so a wall goes between them.",
      set: [[104,1]] },
    // 51
    { hint: "G4 belongs to the dot between G3 and H4 and G5 to the dot between F6 and G6, so a wall goes between them.",
      set: [[105,1]] },
    // 52
    { hint: "A5 belongs to the dot between A4 and A5 and A6 to the dot between A6 and B6, so a wall goes between them.",
      set: [[108,1]] },
    // 53
    { hint: "C5 belongs to the dot in C5 and C6 to the dot in C6, so a wall goes between them.",
      set: [[110,1]] },
    // 54
    { hint: "F5 belongs to the dot in F5 and F6 to the dot between F6 and G6, so a wall goes between them.",
      set: [[113,1]] },
    // 55
    { hint: "B6 belongs to the dot between A6 and B6 and B7 to the dot between B7 and B8, so a wall goes between them.",
      set: [[118,1]] },
    // 56
    { hint: "C6 belongs to the dot in C6, but C7 can not: its mirror cell C5 can not belong to the dot in C6. So a wall goes between them.",
      set: [[119,1]] },
    // 57
    { hint: "G6 belongs to the dot between F6 and G6 and G7 to the dot in G7, so a wall goes between them.",
      set: [[123,1]] },
    // 58
    { hint: "G7 belongs to the dot in G7 and G8 to the dot in G8, so a wall goes between them.",
      set: [[132,1]] },
    // 59
    { hint: "A8 belongs to the dot between B7 and B8 and A9 to the dot in A9, so a wall goes between them.",
      set: [[135,1]] },
    // 60
    { hint: "B8 belongs to the dot between B7 and B8 and B9 to the dot between B9 and C9, so a wall goes between them.",
      set: [[136,1]] },
    // 61
    { hint: "C9 belongs to the dot between B9 and C9, but C8 can not: its mirror cell around the dot between B9 and C9 is off the board. So a wall goes between them.",
      set: [[137,1]] },
    // 62
    { hint: "E9 belongs to the dot in E9, but E8 can not: its mirror cell around the dot in E9 is off the board. So a wall goes between them.",
      set: [[139,1]] },
    // 63
    { hint: "G8 belongs to the dot in G8 and G9 to the dot in G9, so a wall goes between them.",
      set: [[141,1]] },
    // 64
    { hint: "Suppose D2 belongs to the dot between E4 and E5. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nD2 belongs to the dot in D4 and E2 to the dot between E4 and E5, so a wall goes between them.",
      set: [[11,1]] },
    // 65
    { hint: "Suppose D5 belongs to the dot in C5. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nC5 belongs to the dot in C5, but B5 can not: its mirror cell D5 can not belong to the dot in C5. So a wall goes between them.",
      set: [[33,1]] },
    // 66
    { hint: "C5 belongs to the dot in C5 and D5 to the dot in D4, so a wall goes between them.",
      set: [[34,1]] },
    // 67
    { hint: "Suppose B5 belongs to the dot between A6 and B6. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nB5 belongs to the dot between B4 and C4 and B6 to the dot between A6 and B6, so a wall goes between them.",
      set: [[109,1]] },
    // 68
    { hint: "A6 belongs to the dot between A6 and B6 and A7 to the dot between B7 and B8, so a wall goes between them.",
      set: [[117,1]] },
    // 69
    { hint: "Suppose E6 belongs to the dot between F6 and G6. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nE6 belongs to the dot between E4 and E5 and F6 to the dot between F6 and G6, so a wall goes between them.",
      set: [[44,1]] },
    // 70
    { hint: "G6 belongs to the dot between F6 and G6 and H6 to the dot between H7 and H8, so a wall goes between them.",
      set: [[46,1]] },
    // 71
    { hint: "H6 belongs to the dot between H7 and H8, but I6 can not: its mirror cell G9 can not belong to the dot between H7 and H8. So a wall goes between them.",
      set: [[47,1]] },
    // 72
    { hint: "H6 belongs to the dot between H7 and H8, but H5 can not: its mirror cell around the dot between H7 and H8 is off the board. So a wall goes between them.",
      set: [[115,1]] },
    // 73
    { hint: "Suppose D6 belongs to the dot between E4 and E5. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nE3 belongs to the dot between E4 and E5 and F3 to the dot between G3 and H4, so a wall goes between them.",
      set: [[20,1]] },
    // 74
    { hint: "D6 belongs to the dot in D4 and E6 to the dot between E4 and E5, so a wall goes between them.",
      set: [[43,1]] },
    // 75
    { hint: "Suppose I4 belongs to the dot in I5. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nI4 belongs to the dot between G3 and H4 and I5 to the dot in I5, so a wall goes between them.",
      set: [[107,1]] },
    // 76
    { hint: "I5 belongs to the dot in I5 and I6 to the dot between I7 and I8, so a wall goes between them.",
      set: [[116,1]] },
    // 77
    { hint: "Suppose C7 belongs to the dot in D4. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nD1 belongs to the dot in D4, but E1 can not: its mirror cell C7 can not belong to the dot in D4. So a wall goes between them.",
      set: [[3,1]] },
    // 78
    { hint: "C7 belongs to the dot between B7 and B8, but D7 can not: its mirror cell around the dot between B7 and B8 is off the board. So a wall goes between them.",
      set: [[50,1]] },
    // 79
    { hint: "Suppose D7 belongs to the dot in D8. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nD7 belongs to the dot in D4 and D8 to the dot in D8, so a wall goes between them.",
      set: [[129,1]] },
    // 80
    { hint: "D8 belongs to the dot in D8 and D9 to the dot in E9, so a wall goes between them.",
      set: [[138,1]] },
    // 81
    { hint: "Suppose E7 belongs to the dot between F6 and G6. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nG5 belongs to the dot between F6 and G6 and H5 to the dot between G3 and H4, so a wall goes between them.",
      set: [[38,1]] },
    // 82
    { hint: "E7 belongs to the dot between E4 and E5, but F7 can not: its mirror cell D2 can not belong to the dot between E4 and E5. So a wall goes between them.",
      set: [[52,1]] },
    // 83
    { hint: "Suppose G2 belongs to the dot between F1 and F2. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nE1 belongs to the dot between E4 and E5 and F1 to the dot between F1 and F2, so a wall goes between them.",
      set: [[4,1]] },
    // 84
    { hint: "F2 belongs to the dot between F1 and F2 and G2 to the dot between G3 and H4, so a wall goes between them.",
      set: [[13,1]] },
    // 85
    { hint: "Suppose F7 belongs to the dot in F8. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nF7 belongs to the dot between F6 and G6 and F8 to the dot in F8, so a wall goes between them.",
      set: [[131,1]] },
    // 86
    { hint: "F8 belongs to the dot in F8, but F9 can not: its mirror cell F7 can not belong to the dot in F8. So a wall goes between them.",
      set: [[140,1]] },
    // 87
    { hint: "Suppose C8 belongs to the dot in D8. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nC8 belongs to the dot between B7 and B8 and D8 to the dot in D8, so a wall goes between them.",
      set: [[58,1]] },
    // 88
    { hint: "D8 belongs to the dot in D8 and E8 to the dot between E4 and E5, so a wall goes between them.",
      set: [[59,1]] },
    // 89
    { hint: "Suppose F9 belongs to the dot in G9. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nF9 belongs to the dot in E9 and G9 to the dot in G9, so a wall goes between them.",
      set: [[69,1]] },
    // 90
    { hint: "G9 belongs to the dot in G9 and H9 to the dot between H7 and H8, so a wall goes between them.",
      set: [[70,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
