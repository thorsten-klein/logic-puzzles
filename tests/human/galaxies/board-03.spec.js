// Galaxies, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('galaxies', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiZ2FsYXhpZXMiLCJkIjp7InIiOjgsImMiOjgsImQiOiIxMy4xMiwzLjksOC4xMiw4LjQsMTUuNSwxMS43LDEuNywxLjEyLDQuMTQsMTEuMTMsMTMuMiwzLjIsMy41LDEwLjE1LDE1LjExLDcuNywxMS4xLDcuOSw4LjEsMS4xNSw3LjE1LDExLjUsNS43LDUuMTEsMS41In19',
  steps: [
    // 1
    { hint: "B1 belongs to the dot between A2 and B2 and C1 to the dot in C1, so a wall goes between them.",
      set: [[1,1]] },
    // 2
    { hint: "C1 belongs to the dot in C1 and D1 to the dot in D1, so a wall goes between them.",
      set: [[2,1]] },
    // 3
    { hint: "D1 belongs to the dot in D1 and E1 to the dot in E2, so a wall goes between them.",
      set: [[3,1]] },
    // 4
    { hint: "E1 belongs to the dot in E2 and F1 to the dot between F1 and G1, so a wall goes between them.",
      set: [[4,1]] },
    // 5
    { hint: "G1 belongs to the dot between F1 and G1 and H1 to the dot in H1, so a wall goes between them.",
      set: [[6,1]] },
    // 6
    { hint: "B2 belongs to the dot between A2 and B2 and C2 to the dot in C2, so a wall goes between them.",
      set: [[8,1]] },
    // 7
    { hint: "C2 belongs to the dot in C2 and D2 to the dot in E2, so a wall goes between them.",
      set: [[9,1]] },
    // 8
    { hint: "F2 belongs to the dot in E2 and G2 to the dot between G2 and H3, so a wall goes between them.",
      set: [[12,1]] },
    // 9
    { hint: "B3 belongs to the dot between A2 and B2, but C3 can not: its mirror cell around the dot between A2 and B2 is off the board. So a wall goes between them.",
      set: [[15,1]] },
    // 10
    { hint: "F3 belongs to the dot in F3, but E3 can not: its mirror cell G3 can not belong to the dot in F3. So a wall goes between them.",
      set: [[18,1]] },
    // 11
    { hint: "F3 belongs to the dot in F3 and G3 to the dot between G2 and H3, so a wall goes between them.",
      set: [[19,1]] },
    // 12
    { hint: "A4 belongs to the dot between A4 and A5 and B4 to the dot between B4 and C5, so a wall goes between them.",
      set: [[21,1]] },
    // 13
    { hint: "C4 belongs to the dot between B4 and C5 and D4 to the dot in D4, so a wall goes between them.",
      set: [[23,1]] },
    // 14
    { hint: "D4 belongs to the dot in D4 and E4 to the dot in E4, so a wall goes between them.",
      set: [[24,1]] },
    // 15
    { hint: "E4 belongs to the dot in E4 and F4 to the dot between F4 and G5, so a wall goes between them.",
      set: [[25,1]] },
    // 16
    { hint: "G4 belongs to the dot between F4 and G5 and H4 to the dot in H4, so a wall goes between them.",
      set: [[27,1]] },
    // 17
    { hint: "A5 belongs to the dot between A4 and A5 and B5 to the dot between B4 and C5, so a wall goes between them.",
      set: [[28,1]] },
    // 18
    { hint: "C5 belongs to the dot between B4 and C5 and D5 to the dot in D6, so a wall goes between them.",
      set: [[30,1]] },
    // 19
    { hint: "F5 belongs to the dot between F4 and G5, but E5 can not: its mirror cell H4 can not belong to the dot between F4 and G5. So a wall goes between them.",
      set: [[32,1]] },
    // 20
    { hint: "G5 belongs to the dot between F4 and G5 and H5 to the dot between H5 and H6, so a wall goes between them.",
      set: [[34,1]] },
    // 21
    { hint: "A6 belongs to the dot in A6, but B6 can not: its mirror cell around the dot in A6 is off the board. So a wall goes between them.",
      set: [[35,1]] },
    // 22
    { hint: "C6 belongs to the dot in C6, but B6 can not: its mirror cell D6 can not belong to the dot in C6. So a wall goes between them.",
      set: [[36,1]] },
    // 23
    { hint: "C6 belongs to the dot in C6 and D6 to the dot in D6, so a wall goes between them.",
      set: [[37,1]] },
    // 24
    { hint: "D6 belongs to the dot in D6 and E6 to the dot between F7 and G7, so a wall goes between them.",
      set: [[38,1]] },
    // 25
    { hint: "F6 belongs to the dot between F7 and G7 and G6 to the dot in G6, so a wall goes between them.",
      set: [[40,1]] },
    // 26
    { hint: "G6 belongs to the dot in G6 and H6 to the dot between H5 and H6, so a wall goes between them.",
      set: [[41,1]] },
    // 27
    { hint: "B7 belongs to the dot between A7 and B7 and C7 to the dot in D6, so a wall goes between them.",
      set: [[43,1]] },
    // 28
    { hint: "D7 belongs to the dot in D6 and E7 to the dot between F7 and G7, so a wall goes between them.",
      set: [[45,1]] },
    // 29
    { hint: "C1 belongs to the dot in C1 and C2 to the dot in C2, so a wall goes between them.",
      set: [[58,1]] },
    // 30
    { hint: "D1 belongs to the dot in D1 and D2 to the dot in E2, so a wall goes between them.",
      set: [[59,1]] },
    // 31
    { hint: "F1 belongs to the dot between F1 and G1 and F2 to the dot in E2, so a wall goes between them.",
      set: [[61,1]] },
    // 32
    { hint: "G1 belongs to the dot between F1 and G1 and G2 to the dot between G2 and H3, so a wall goes between them.",
      set: [[62,1]] },
    // 33
    { hint: "H1 belongs to the dot in H1 and H2 to the dot between G2 and H3, so a wall goes between them.",
      set: [[63,1]] },
    // 34
    { hint: "C2 belongs to the dot in C2, but C3 can not: its mirror cell C1 can not belong to the dot in C2. So a wall goes between them.",
      set: [[66,1]] },
    // 35
    { hint: "D2 belongs to the dot in E2 and D3 to the dot in D3, so a wall goes between them.",
      set: [[67,1]] },
    // 36
    { hint: "F2 belongs to the dot in E2 and F3 to the dot in F3, so a wall goes between them.",
      set: [[69,1]] },
    // 37
    { hint: "A3 belongs to the dot between A2 and B2 and A4 to the dot between A4 and A5, so a wall goes between them.",
      set: [[72,1]] },
    // 38
    { hint: "B3 belongs to the dot between A2 and B2 and B4 to the dot between B4 and C5, so a wall goes between them.",
      set: [[73,1]] },
    // 39
    { hint: "D3 belongs to the dot in D3 and D4 to the dot in D4, so a wall goes between them.",
      set: [[75,1]] },
    // 40
    { hint: "F3 belongs to the dot in F3 and F4 to the dot between F4 and G5, so a wall goes between them.",
      set: [[77,1]] },
    // 41
    { hint: "G3 belongs to the dot between G2 and H3 and G4 to the dot between F4 and G5, so a wall goes between them.",
      set: [[78,1]] },
    // 42
    { hint: "H3 belongs to the dot between G2 and H3 and H4 to the dot in H4, so a wall goes between them.",
      set: [[79,1]] },
    // 43
    { hint: "D4 belongs to the dot in D4 and D5 to the dot in D6, so a wall goes between them.",
      set: [[83,1]] },
    // 44
    { hint: "H4 belongs to the dot in H4 and H5 to the dot between H5 and H6, so a wall goes between them.",
      set: [[87,1]] },
    // 45
    { hint: "A5 belongs to the dot between A4 and A5 and A6 to the dot in A6, so a wall goes between them.",
      set: [[88,1]] },
    // 46
    { hint: "C5 belongs to the dot between B4 and C5 and C6 to the dot in C6, so a wall goes between them.",
      set: [[90,1]] },
    // 47
    { hint: "E6 belongs to the dot between F7 and G7, but E5 can not: its mirror cell around the dot between F7 and G7 is off the board. So a wall goes between them.",
      set: [[92,1]] },
    // 48
    { hint: "F5 belongs to the dot between F4 and G5 and F6 to the dot between F7 and G7, so a wall goes between them.",
      set: [[93,1]] },
    // 49
    { hint: "G5 belongs to the dot between F4 and G5 and G6 to the dot in G6, so a wall goes between them.",
      set: [[94,1]] },
    // 50
    { hint: "A6 belongs to the dot in A6 and A7 to the dot between A7 and B7, so a wall goes between them.",
      set: [[96,1]] },
    // 51
    { hint: "C6 belongs to the dot in C6 and C7 to the dot in D6, so a wall goes between them.",
      set: [[98,1]] },
    // 52
    { hint: "G6 belongs to the dot in G6 and G7 to the dot between F7 and G7, so a wall goes between them.",
      set: [[102,1]] },
    // 53
    { hint: "H6 belongs to the dot between H5 and H6 and H7 to the dot between F7 and G7, so a wall goes between them.",
      set: [[103,1]] },
    // 54
    { hint: "B7 belongs to the dot between A7 and B7 and B8 to the dot in C8, so a wall goes between them.",
      set: [[105,1]] },
    // 55
    { hint: "C7 belongs to the dot in D6 and C8 to the dot in C8, so a wall goes between them.",
      set: [[106,1]] },
    // 56
    { hint: "D7 belongs to the dot in D6, but D8 can not: its mirror cell D4 can not belong to the dot in D6. So a wall goes between them.",
      set: [[107,1]] },
    // 57
    { hint: "E7 belongs to the dot between F7 and G7, but E8 can not: its mirror cell H6 can not belong to the dot between F7 and G7. So a wall goes between them.",
      set: [[108,1]] },
    // 58
    { hint: "F7 belongs to the dot between F7 and G7 and F8 to the dot in F8, so a wall goes between them.",
      set: [[109,1]] },
    // 59
    { hint: "Suppose E5 belongs to the dot in E4. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nE4 belongs to the dot in E4, but E3 can not: its mirror cell E5 can not belong to the dot in E4. So a wall goes between them.",
      set: [[76,1]] },
    // 60
    { hint: "E4 belongs to the dot in E4 and E5 to the dot in D6, so a wall goes between them.",
      set: [[84,1]] },
    // 61
    { hint: "Suppose E3 belongs to the dot in D3. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nC3 belongs to the dot between B4 and C5 and D3 to the dot in D3, so a wall goes between them.",
      set: [[16,1]] },
    // 62
    { hint: "D3 belongs to the dot in D3 and E3 to the dot in E2, so a wall goes between them.",
      set: [[17,1]] },
    // 63
    { hint: "Suppose B6 belongs to the dot between A7 and B7. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nB6 belongs to the dot between B4 and C5 and B7 to the dot between A7 and B7, so a wall goes between them.",
      set: [[97,1]] },
    // 64
    { hint: "A7 belongs to the dot between A7 and B7 and A8 to the dot in C8, so a wall goes between them.",
      set: [[104,1]] },
    // 65
    { hint: "Suppose D8 belongs to the dot in F8. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nSuppose E8 belongs to the dot in F8. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nE8 belongs to the dot in C8 and F8 to the dot in F8, so a wall goes between them.",
      set: [[53,1]] },
    // 66
    { hint: "F8 belongs to the dot in F8 and G8 to the dot between F7 and G7, so a wall goes between them.",
      set: [[54,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
