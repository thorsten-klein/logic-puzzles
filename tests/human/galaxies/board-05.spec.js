// Galaxies, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('galaxies', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoiZ2FsYXhpZXMiLCJkIjp7InIiOjEwLCJjIjoxMCwiZCI6IjE0LjIsOC4xMywxNC4xNSwxOS4xNCwzLjksMTkuNCwxOC43LDEyLjcsMTcuNSw5LjEsOS43LDEuMTUsMTMuMTksMy4zLDQuMTksMTUuNSwxMS41LDExLjksNS45LDMuMTUsMTYuMTEsOS4zLDE1LjksOS4xNyw3LjQsNy4xOSw3LjksMTUuNywxLjksNS4xNyw1LjEzLDE3LjE3LDExLjEzLDEzLjExLDEuNywxOS4xIn19',
  steps: [
    // 1
    { hint: "C1 belongs to the dot in B2 and D1 to the dot in D1, so a wall goes between them.",
      set: [[2,1]] },
    // 2
    { hint: "D1 belongs to the dot in D1 and E1 to the dot in E1, so a wall goes between them.",
      set: [[3,1]] },
    // 3
    { hint: "E1 belongs to the dot in E1, but F1 can not: its mirror cell D1 can not belong to the dot in E1. So a wall goes between them.",
      set: [[4,1]] },
    // 4
    { hint: "J2 belongs to the dot between J2 and J3, but I2 can not: its mirror cell around the dot between J2 and J3 is off the board. So a wall goes between them.",
      set: [[17,1]] },
    // 5
    { hint: "I3 belongs to the dot in I3, but H3 can not: its mirror cell J3 can not belong to the dot in I3. So a wall goes between them.",
      set: [[25,1]] },
    // 6
    { hint: "I3 belongs to the dot in I3 and J3 to the dot between J2 and J3, so a wall goes between them.",
      set: [[26,1]] },
    // 7
    { hint: "J4 belongs to the dot in J4, but I4 can not: its mirror cell around the dot in J4 is off the board. So a wall goes between them.",
      set: [[35,1]] },
    // 8
    { hint: "A5 belongs to the dot in A5 and B5 to the dot in B5, so a wall goes between them.",
      set: [[36,1]] },
    // 9
    { hint: "B5 belongs to the dot in B5, but C5 can not: its mirror cell A5 can not belong to the dot in B5. So a wall goes between them.",
      set: [[37,1]] },
    // 10
    { hint: "B6 belongs to the dot between A7 and B8 and C6 to the dot in C6, so a wall goes between them.",
      set: [[46,1]] },
    // 11
    { hint: "C6 belongs to the dot in C6 and D6 to the dot between D6 and D7, so a wall goes between them.",
      set: [[47,1]] },
    // 12
    { hint: "D6 belongs to the dot between D6 and D7 and E6 to the dot in E6, so a wall goes between them.",
      set: [[48,1]] },
    // 13
    { hint: "E6 belongs to the dot in E6, but F6 can not: its mirror cell D6 can not belong to the dot in E6. So a wall goes between them.",
      set: [[49,1]] },
    // 14
    { hint: "B7 belongs to the dot between A7 and B8 and C7 to the dot in C6, so a wall goes between them.",
      set: [[55,1]] },
    // 15
    { hint: "C7 belongs to the dot in C6 and D7 to the dot between D6 and D7, so a wall goes between them.",
      set: [[56,1]] },
    // 16
    { hint: "D7 belongs to the dot between D6 and D7, but E7 can not: its mirror cell C6 can not belong to the dot between D6 and D7. So a wall goes between them.",
      set: [[57,1]] },
    // 17
    { hint: "I7 belongs to the dot between H7 and H8 and J7 to the dot in J7, so a wall goes between them.",
      set: [[62,1]] },
    // 18
    { hint: "B8 belongs to the dot between A7 and B8 and C8 to the dot in C8, so a wall goes between them.",
      set: [[64,1]] },
    // 19
    { hint: "C8 belongs to the dot in C8 and D8 to the dot in D8, so a wall goes between them.",
      set: [[65,1]] },
    // 20
    { hint: "D8 belongs to the dot in D8 and E8 to the dot in E8, so a wall goes between them.",
      set: [[66,1]] },
    // 21
    { hint: "E8 belongs to the dot in E8 and F8 to the dot between F8 and F9, so a wall goes between them.",
      set: [[67,1]] },
    // 22
    { hint: "J8 belongs to the dot in J7, but I8 can not: its mirror cell around the dot in J7 is off the board. So a wall goes between them.",
      set: [[71,1]] },
    // 23
    { hint: "B9 belongs to the dot between A7 and B8 and C9 to the dot in C9, so a wall goes between them.",
      set: [[73,1]] },
    // 24
    { hint: "C9 belongs to the dot in C9 and D9 to the dot between D9 and D10, so a wall goes between them.",
      set: [[74,1]] },
    // 25
    { hint: "D9 belongs to the dot between D9 and D10, but E9 can not: its mirror cell C10 can not belong to the dot between D9 and D10. So a wall goes between them.",
      set: [[75,1]] },
    // 26
    { hint: "F9 belongs to the dot between F8 and F9 and G9 to the dot between H7 and H8, so a wall goes between them.",
      set: [[77,1]] },
    // 27
    { hint: "A10 belongs to the dot in A10 and B10 to the dot between B10 and C10, so a wall goes between them.",
      set: [[81,1]] },
    // 28
    { hint: "C10 belongs to the dot between B10 and C10 and D10 to the dot between D9 and D10, so a wall goes between them.",
      set: [[83,1]] },
    // 29
    { hint: "D10 belongs to the dot between D9 and D10, but E10 can not: its mirror cell C9 can not belong to the dot between D9 and D10. So a wall goes between them.",
      set: [[84,1]] },
    // 30
    { hint: "D1 belongs to the dot in D1, but D2 can not: its mirror cell around the dot in D1 is off the board. So a wall goes between them.",
      set: [[93,1]] },
    // 31
    { hint: "E1 belongs to the dot in E1 and E2 to the dot in E2, so a wall goes between them.",
      set: [[94,1]] },
    // 32
    { hint: "H1 belongs to the dot in H1 and H2 to the dot in H2, so a wall goes between them.",
      set: [[97,1]] },
    // 33
    { hint: "I1 belongs to the dot in H1, but I2 can not: its mirror cell around the dot in H1 is off the board. So a wall goes between them.",
      set: [[98,1]] },
    // 34
    { hint: "J1 belongs to the dot in H1 and J2 to the dot between J2 and J3, so a wall goes between them.",
      set: [[99,1]] },
    // 35
    { hint: "E2 belongs to the dot in E2 and E3 to the dot in E3, so a wall goes between them.",
      set: [[104,1]] },
    // 36
    { hint: "G3 belongs to the dot in G3, but G2 can not: its mirror cell G4 can not belong to the dot in G3. So a wall goes between them.",
      set: [[106,1]] },
    // 37
    { hint: "H2 belongs to the dot in H2, but H3 can not: its mirror cell H1 can not belong to the dot in H2. So a wall goes between them.",
      set: [[107,1]] },
    // 38
    { hint: "A3 belongs to the dot in B2, but A4 can not: its mirror cell around the dot in B2 is off the board. So a wall goes between them.",
      set: [[110,1]] },
    // 39
    { hint: "C4 belongs to the dot between B4 and C4, but C3 can not: its mirror cell B5 can not belong to the dot between B4 and C4. So a wall goes between them.",
      set: [[112,1]] },
    // 40
    { hint: "E3 belongs to the dot in E3 and E4 to the dot in E4, so a wall goes between them.",
      set: [[114,1]] },
    // 41
    { hint: "G3 belongs to the dot in G3 and G4 to the dot between G4 and G5, so a wall goes between them.",
      set: [[116,1]] },
    // 42
    { hint: "J3 belongs to the dot between J2 and J3 and J4 to the dot in J4, so a wall goes between them.",
      set: [[119,1]] },
    // 43
    { hint: "B4 belongs to the dot between B4 and C4 and B5 to the dot in B5, so a wall goes between them.",
      set: [[121,1]] },
    // 44
    { hint: "D5 belongs to the dot in D5, but D4 can not: its mirror cell D6 can not belong to the dot in D5. So a wall goes between them.",
      set: [[123,1]] },
    // 45
    { hint: "E4 belongs to the dot in E4, but E5 can not: its mirror cell E3 can not belong to the dot in E4. So a wall goes between them.",
      set: [[124,1]] },
    // 46
    { hint: "J4 belongs to the dot in J4, but J5 can not: its mirror cell J3 can not belong to the dot in J4. So a wall goes between them.",
      set: [[129,1]] },
    // 47
    { hint: "B5 belongs to the dot in B5 and B6 to the dot between A7 and B8, so a wall goes between them.",
      set: [[131,1]] },
    // 48
    { hint: "D5 belongs to the dot in D5 and D6 to the dot between D6 and D7, so a wall goes between them.",
      set: [[133,1]] },
    // 49
    { hint: "G5 belongs to the dot between G4 and G5 and G6 to the dot in G6, so a wall goes between them.",
      set: [[136,1]] },
    // 50
    { hint: "F7 belongs to the dot in F7, but F6 can not: its mirror cell F8 can not belong to the dot in F7. So a wall goes between them.",
      set: [[145,1]] },
    // 51
    { hint: "G6 belongs to the dot in G6, but G7 can not: its mirror cell G5 can not belong to the dot in G6. So a wall goes between them.",
      set: [[146,1]] },
    // 52
    { hint: "C7 belongs to the dot in C6 and C8 to the dot in C8, so a wall goes between them.",
      set: [[152,1]] },
    // 53
    { hint: "D7 belongs to the dot between D6 and D7 and D8 to the dot in D8, so a wall goes between them.",
      set: [[153,1]] },
    // 54
    { hint: "F7 belongs to the dot in F7 and F8 to the dot between F8 and F9, so a wall goes between them.",
      set: [[155,1]] },
    // 55
    { hint: "C8 belongs to the dot in C8 and C9 to the dot in C9, so a wall goes between them.",
      set: [[162,1]] },
    // 56
    { hint: "D8 belongs to the dot in D8 and D9 to the dot between D9 and D10, so a wall goes between them.",
      set: [[163,1]] },
    // 57
    { hint: "A9 belongs to the dot between A7 and B8 and A10 to the dot in A10, so a wall goes between them.",
      set: [[170,1]] },
    // 58
    { hint: "B9 belongs to the dot between A7 and B8 and B10 to the dot between B10 and C10, so a wall goes between them.",
      set: [[171,1]] },
    // 59
    { hint: "C9 belongs to the dot in C9 and C10 to the dot between B10 and C10, so a wall goes between them.",
      set: [[172,1]] },
    // 60
    { hint: "F9 belongs to the dot between F8 and F9 and F10 to the dot between G10 and H10, so a wall goes between them.",
      set: [[175,1]] },
    // 61
    { hint: "G9 belongs to the dot between H7 and H8 and G10 to the dot between G10 and H10, so a wall goes between them.",
      set: [[176,1]] },
    // 62
    { hint: "H10 belongs to the dot between G10 and H10, but H9 can not: its mirror cell around the dot between G10 and H10 is off the board. So a wall goes between them.",
      set: [[177,1]] },
    // 63
    { hint: "J10 belongs to the dot between G10 and H10, but J9 can not: its mirror cell around the dot between G10 and H10 is off the board. So a wall goes between them.",
      set: [[179,1]] },
    // 64
    { hint: "Suppose G1 belongs to the dot in E2. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nC3 belongs to the dot in B2, but D3 can not: its mirror cell around the dot in B2 is off the board. So a wall goes between them.",
      set: [[20,1]] },
    // 65
    { hint: "Suppose G1 belongs to the dot in E2. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nG1 belongs to the dot in H1, but G2 can not: its mirror cell around the dot in H1 is off the board. So a wall goes between them.",
      set: [[96,1]] },
    // 66
    { hint: "Suppose G1 belongs to the dot in E2. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nSuppose C2 belongs to the dot in E2. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nC2 belongs to the dot in B2, but D2 can not: its mirror cell around the dot in B2 is off the board. So a wall goes between them.",
      set: [[11,1]] },
    // 67
    { hint: "Suppose G1 belongs to the dot in E2. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nSuppose C2 belongs to the dot in E2. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nG2 belongs to the dot in H2, but F2 can not: its mirror cell J2 can not belong to the dot in H2. So a wall goes between them.",
      set: [[14,1]] },
    // 68
    { hint: "Suppose G1 belongs to the dot in E2. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nSuppose C2 belongs to the dot in E2. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nSuppose I2 belongs to the dot in I3. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nI2 belongs to the dot in H2 and I3 to the dot in I3, so a wall goes between them.",
      set: [[108,1]] },
    // 69
    { hint: "I3 belongs to the dot in I3, but I4 can not: its mirror cell I2 can not belong to the dot in I3. So a wall goes between them.",
      set: [[118,1]] },
    // 70
    { hint: "Suppose G1 belongs to the dot in E2. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nSuppose C2 belongs to the dot in E2. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nSuppose B3 belongs to the dot between B4 and C4. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nB3 belongs to the dot in B2 and B4 to the dot between B4 and C4, so a wall goes between them.",
      set: [[111,1]] },
    // 71
    { hint: "C4 belongs to the dot between B4 and C4, but C5 can not: its mirror cell B3 can not belong to the dot between B4 and C4. So a wall goes between them.",
      set: [[122,1]] },
    // 72
    { hint: "Suppose G1 belongs to the dot in E2. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nSuppose C2 belongs to the dot in E2. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nSuppose C5 belongs to the dot in D5. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nC5 belongs to the dot in C6 and D5 to the dot in D5, so a wall goes between them.",
      set: [[38,1]] },
    // 73
    { hint: "D5 belongs to the dot in D5, but E5 can not: its mirror cell C5 can not belong to the dot in D5. So a wall goes between them.",
      set: [[39,1]] },
    // 74
    { hint: "Suppose G1 belongs to the dot in E2. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nSuppose C2 belongs to the dot in E2. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nSuppose A6 belongs to the dot in A5. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nA4 belongs to the dot between B4 and C4 and A5 to the dot in A5, so a wall goes between them.",
      set: [[120,1]] },
    // 75
    { hint: "A5 belongs to the dot in A5 and A6 to the dot between A7 and B8, so a wall goes between them.",
      set: [[130,1]] },
    // 76
    { hint: "Suppose G1 belongs to the dot in E2. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nSuppose C2 belongs to the dot in E2. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nSuppose I6 belongs to the dot in I5. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nI6 belongs to the dot between H7 and H8, but J6 can not: its mirror cell F9 can not belong to the dot between H7 and H8. So a wall goes between them.",
      set: [[53,1]] },
    // 77
    { hint: "Suppose G1 belongs to the dot in E2. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nSuppose C2 belongs to the dot in E2. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nSuppose I6 belongs to the dot in I5. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nI4 belongs to the dot between G4 and G5 and I5 to the dot in I5, so a wall goes between them.",
      set: [[128,1]] },
    // 78
    { hint: "I5 belongs to the dot in I5 and I6 to the dot between H7 and H8, so a wall goes between them.",
      set: [[138,1]] },
    // 79
    { hint: "Suppose G1 belongs to the dot in E2. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nSuppose C2 belongs to the dot in E2. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nSuppose E5 belongs to the dot in E6. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nE5 belongs to the dot between G4 and G5 and E6 to the dot in E6, so a wall goes between them.",
      set: [[134,1]] },
    // 80
    { hint: "E6 belongs to the dot in E6, but E7 can not: its mirror cell E5 can not belong to the dot in E6. So a wall goes between them.",
      set: [[144,1]] },
    // 81
    { hint: "Suppose J6 belongs to the dot in I5. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nSuppose H4 belongs to the dot in G3. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nSuppose F1 belongs to the dot in E2. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nF1 belongs to the dot in H1, but F2 can not: its mirror cell around the dot in H1 is off the board. So a wall goes between them.",
      set: [[95,1]] },
    // 82
    { hint: "Suppose H4 belongs to the dot in G3. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nSuppose F1 belongs to the dot in E2. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nSuppose G8 belongs to the dot between F8 and F9. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nF8 belongs to the dot between F8 and F9 and G8 to the dot between H7 and H8, so a wall goes between them.",
      set: [[68,1]] },
    // 83
    { hint: "E9 belongs to the dot in E8 and F9 to the dot between F8 and F9, so a wall goes between them.",
      set: [[76,1]] },
    // 84
    { hint: "E9 belongs to the dot in E8 and E10 to the dot between G10 and H10, so a wall goes between them.",
      set: [[174,1]] },
    // 85
    { hint: "Suppose H4 belongs to the dot in G3. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nSuppose F1 belongs to the dot in E2. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nSuppose E7 belongs to the dot in F7. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nE7 belongs to the dot in E8 and F7 to the dot in F7, so a wall goes between them.",
      set: [[58,1]] },
    // 86
    { hint: "F7 belongs to the dot in F7 and G7 to the dot between H7 and H8, so a wall goes between them.",
      set: [[59,1]] },
    // 87
    { hint: "Suppose H4 belongs to the dot in G3. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nSuppose F1 belongs to the dot in E2. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nSuppose I8 belongs to the dot in I9. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nI8 belongs to the dot between H7 and H8 and I9 to the dot in I9, so a wall goes between them.",
      set: [[168,1]] },
    // 88
    { hint: "I9 belongs to the dot in I9 and I10 to the dot between G10 and H10, so a wall goes between them.",
      set: [[178,1]] },
    // 89
    { hint: "Suppose H4 belongs to the dot in G3. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nSuppose F1 belongs to the dot in E2. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nSuppose F3 belongs to the dot between G4 and G5. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nNo galaxy can hold both H5 and H6, so a wall goes between them.",
      set: [[137,1]] },
    // 90
    { hint: "Suppose F1 belongs to the dot in E2. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nSuppose F3 belongs to the dot between G4 and G5. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nSuppose F3 belongs to the dot in G3. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nF3 belongs to the dot in E3 and G3 to the dot in G3, so a wall goes between them.",
      set: [[23,1]] },
    // 91
    { hint: "G3 belongs to the dot in G3 and H3 to the dot between G4 and G5, so a wall goes between them.",
      set: [[24,1]] },
    // 92
    { hint: "Suppose F5 belongs to the dot in E4. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nSuppose F3 belongs to the dot between G4 and G5. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nSuppose F6 belongs to the dot in G6. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nF6 belongs to the dot between G4 and G5 and G6 to the dot in G6, so a wall goes between them.",
      set: [[50,1]] },
    // 93
    { hint: "G6 belongs to the dot in G6, but H6 can not: its mirror cell F6 can not belong to the dot in G6. So a wall goes between them.",
      set: [[51,1]] },
    // 94
    { hint: "Suppose F5 belongs to the dot in E4. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nSuppose F3 belongs to the dot between G4 and G5. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nSuppose H9 belongs to the dot in I9. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nH9 belongs to the dot between H7 and H8 and I9 to the dot in I9, so a wall goes between them.",
      set: [[79,1]] },
    // 95
    { hint: "I9 belongs to the dot in I9 and J9 to the dot in J7, so a wall goes between them.",
      set: [[80,1]] },
    // 96
    { hint: "Suppose F5 belongs to the dot in E4. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nSuppose F3 belongs to the dot between G4 and G5. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nSuppose J5 belongs to the dot in I5. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nH5 belongs to the dot between G4 and G5 and I5 to the dot in I5, so a wall goes between them.",
      set: [[43,1]] },
    // 97
    { hint: "I5 belongs to the dot in I5 and J5 to the dot in J7, so a wall goes between them.",
      set: [[44,1]] },
    // 98
    { hint: "Suppose C2 belongs to the dot in E2. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nSuppose D3 belongs to the dot in E4. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nSuppose D4 belongs to the dot in E3. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nF2 belongs to the dot in E2 and F3 to the dot in E3, so a wall goes between them.",
      set: [[105,1]] },
    // 99
    { hint: "Suppose D3 belongs to the dot in E4. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nD3 belongs to the dot in E3, but D4 can not: its mirror cell F2 can not belong to the dot in E3. So a wall goes between them.",
      set: [[113,1]] },
    // 100
    { hint: "Suppose D3 belongs to the dot in E4. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nSuppose D2 belongs to the dot in E3. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nD2 belongs to the dot in E2 and D3 to the dot in E3, so a wall goes between them.",
      set: [[103,1]] },
    // 101
    { hint: "Suppose D3 belongs to the dot in E4. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nF3 belongs to the dot in E3, but F4 can not: its mirror cell D2 can not belong to the dot in E3. So a wall goes between them.",
      set: [[115,1]] },
    // 102
    { hint: "Suppose D2 belongs to the dot in E4. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nSuppose D3 belongs to the dot in E4. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nSuppose D4 belongs to the dot in E4. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nD4 belongs to the dot between B4 and C4 and E4 to the dot in E4, so a wall goes between them.",
      set: [[30,1]] },
    // 103
    { hint: "E4 belongs to the dot in E4 and F4 to the dot between G4 and G5, so a wall goes between them.",
      set: [[31,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
