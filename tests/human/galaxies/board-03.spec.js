// Galaxies, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('galaxies', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiZ2FsYXhpZXMiLCJkIjp7InIiOjgsImMiOjgsImQiOiIxLjgsNy42LDQuNSwxMi4xMiw0LjEsMTMuNCw5LjEsMy4xMiwxNS4xMSwxMy45LDYuMTAsNy4zLDUuMTQsMTUuMywxMC45LDkuMTUsMTUuMSw4LjEzLDEuMTUsMTMuMTUsOS43LDExLjEsMy4zIn19',
  steps: [
    // 1
    { hint: "A1 belongs to the dot between A2 and A3, but B1 can not: its mirror cell around the dot between A2 and A3 is off the board. So a wall goes between them.",
      set: [[0,1]] },
    // 2
    { hint: "G1 belongs to the dot between D1 and E1 and H1 to the dot in H1, so a wall goes between them.",
      set: [[6,1]] },
    // 3
    { hint: "A2 belongs to the dot between A2 and A3 and B2 to the dot in B2, so a wall goes between them.",
      set: [[7,1]] },
    // 4
    { hint: "B2 belongs to the dot in B2 and C2 to the dot between C2 and C3, so a wall goes between them.",
      set: [[8,1]] },
    // 5
    { hint: "A3 belongs to the dot between A2 and A3, but B3 can not: its mirror cell around the dot between A2 and A3 is off the board. So a wall goes between them.",
      set: [[14,1]] },
    // 6
    { hint: "C3 belongs to the dot between C2 and C3 and D3 to the dot between C4 and D4, so a wall goes between them.",
      set: [[16,1]] },
    // 7
    { hint: "D3 belongs to the dot between C4 and D4 and E3 to the dot between E3 and F4, so a wall goes between them.",
      set: [[17,1]] },
    // 8
    { hint: "F3 belongs to the dot between E3 and F4 and G3 to the dot between G3 and H3, so a wall goes between them.",
      set: [[19,1]] },
    // 9
    { hint: "A4 belongs to the dot between A2 and A3 and B4 to the dot in B4, so a wall goes between them.",
      set: [[21,1]] },
    // 10
    { hint: "B4 belongs to the dot in B4 and C4 to the dot between C4 and D4, so a wall goes between them.",
      set: [[22,1]] },
    // 11
    { hint: "D4 belongs to the dot between C4 and D4 and E4 to the dot between E3 and F4, so a wall goes between them.",
      set: [[24,1]] },
    // 12
    { hint: "F4 belongs to the dot between E3 and F4 and G4 to the dot between G4 and G5, so a wall goes between them.",
      set: [[26,1]] },
    // 13
    { hint: "A5 belongs to the dot in A5 and B5 to the dot in B4, so a wall goes between them.",
      set: [[28,1]] },
    // 14
    { hint: "B5 belongs to the dot in B4 and C5 to the dot between C4 and D4, so a wall goes between them.",
      set: [[29,1]] },
    // 15
    { hint: "C5 belongs to the dot between C4 and D4 and D5 to the dot in D5, so a wall goes between them.",
      set: [[30,1]] },
    // 16
    { hint: "D5 belongs to the dot in D5 and E5 to the dot between E5 and E6, so a wall goes between them.",
      set: [[31,1]] },
    // 17
    { hint: "G5 belongs to the dot between G4 and G5 and H5 to the dot in H5, so a wall goes between them.",
      set: [[34,1]] },
    // 18
    { hint: "A6 belongs to the dot in A6, but B6 can not: its mirror cell around the dot in A6 is off the board. So a wall goes between them.",
      set: [[35,1]] },
    // 19
    { hint: "C6 belongs to the dot between C4 and D4 and D6 to the dot between E5 and E6, so a wall goes between them.",
      set: [[37,1]] },
    // 20
    { hint: "E6 belongs to the dot between E5 and E6 and F6 to the dot between F6 and G7, so a wall goes between them.",
      set: [[39,1]] },
    // 21
    { hint: "G6 belongs to the dot between F6 and G7, but H6 can not: its mirror cell E7 can not belong to the dot between F6 and G7. So a wall goes between them.",
      set: [[41,1]] },
    // 22
    { hint: "D7 belongs to the dot between B7 and C7 and E7 to the dot in E7, so a wall goes between them.",
      set: [[45,1]] },
    // 23
    { hint: "E7 belongs to the dot in E7 and F7 to the dot between F6 and G7, so a wall goes between them.",
      set: [[46,1]] },
    // 24
    { hint: "G7 belongs to the dot between F6 and G7 and H7 to the dot in H7, so a wall goes between them.",
      set: [[48,1]] },
    // 25
    { hint: "A8 belongs to the dot in A8 and B8 to the dot in B8, so a wall goes between them.",
      set: [[49,1]] },
    // 26
    { hint: "B8 belongs to the dot in B8 and C8 to the dot between B7 and C7, so a wall goes between them.",
      set: [[50,1]] },
    // 27
    { hint: "C8 belongs to the dot between B7 and C7 and D8 to the dot in F8, so a wall goes between them.",
      set: [[51,1]] },
    // 28
    { hint: "C1 belongs to the dot between D1 and E1 and C2 to the dot between C2 and C3, so a wall goes between them.",
      set: [[58,1]] },
    // 29
    { hint: "D1 belongs to the dot between D1 and E1, but D2 can not: its mirror cell around the dot between D1 and E1 is off the board. So a wall goes between them.",
      set: [[59,1]] },
    // 30
    { hint: "E1 belongs to the dot between D1 and E1, but E2 can not: its mirror cell around the dot between D1 and E1 is off the board. So a wall goes between them.",
      set: [[60,1]] },
    // 31
    { hint: "F1 belongs to the dot between D1 and E1 and F2 to the dot between F2 and G2, so a wall goes between them.",
      set: [[61,1]] },
    // 32
    { hint: "G1 belongs to the dot between D1 and E1 and G2 to the dot between F2 and G2, so a wall goes between them.",
      set: [[62,1]] },
    // 33
    { hint: "H1 belongs to the dot in H1 and H2 to the dot between F2 and G2, so a wall goes between them.",
      set: [[63,1]] },
    // 34
    { hint: "F2 belongs to the dot between F2 and G2 and F3 to the dot between E3 and F4, so a wall goes between them.",
      set: [[69,1]] },
    // 35
    { hint: "G2 belongs to the dot between F2 and G2 and G3 to the dot between G3 and H3, so a wall goes between them.",
      set: [[70,1]] },
    // 36
    { hint: "H2 belongs to the dot between F2 and G2 and H3 to the dot between G3 and H3, so a wall goes between them.",
      set: [[71,1]] },
    // 37
    { hint: "C3 belongs to the dot between C2 and C3 and C4 to the dot between C4 and D4, so a wall goes between them.",
      set: [[74,1]] },
    // 38
    { hint: "G3 belongs to the dot between G3 and H3 and G4 to the dot between G4 and G5, so a wall goes between them.",
      set: [[78,1]] },
    // 39
    { hint: "H3 belongs to the dot between G3 and H3, but H4 can not: its mirror cell G2 can not belong to the dot between G3 and H3. So a wall goes between them.",
      set: [[79,1]] },
    // 40
    { hint: "A4 belongs to the dot between A2 and A3 and A5 to the dot in A5, so a wall goes between them.",
      set: [[80,1]] },
    // 41
    { hint: "D4 belongs to the dot between C4 and D4 and D5 to the dot in D5, so a wall goes between them.",
      set: [[83,1]] },
    // 42
    { hint: "E4 belongs to the dot between E3 and F4 and E5 to the dot between E5 and E6, so a wall goes between them.",
      set: [[84,1]] },
    // 43
    { hint: "A5 belongs to the dot in A5 and A6 to the dot in A6, so a wall goes between them.",
      set: [[88,1]] },
    // 44
    { hint: "B5 belongs to the dot in B4, but B6 can not: its mirror cell B2 can not belong to the dot in B4. So a wall goes between them.",
      set: [[89,1]] },
    // 45
    { hint: "D5 belongs to the dot in D5 and D6 to the dot between E5 and E6, so a wall goes between them.",
      set: [[91,1]] },
    // 46
    { hint: "G5 belongs to the dot between G4 and G5 and G6 to the dot between F6 and G7, so a wall goes between them.",
      set: [[94,1]] },
    // 47
    { hint: "A6 belongs to the dot in A6 and A7 to the dot between B7 and C7, so a wall goes between them.",
      set: [[96,1]] },
    // 48
    { hint: "C6 belongs to the dot between C4 and D4 and C7 to the dot between B7 and C7, so a wall goes between them.",
      set: [[98,1]] },
    // 49
    { hint: "D6 belongs to the dot between E5 and E6 and D7 to the dot between B7 and C7, so a wall goes between them.",
      set: [[99,1]] },
    // 50
    { hint: "E6 belongs to the dot between E5 and E6 and E7 to the dot in E7, so a wall goes between them.",
      set: [[100,1]] },
    // 51
    { hint: "A7 belongs to the dot between B7 and C7 and A8 to the dot in A8, so a wall goes between them.",
      set: [[104,1]] },
    // 52
    { hint: "B7 belongs to the dot between B7 and C7 and B8 to the dot in B8, so a wall goes between them.",
      set: [[105,1]] },
    // 53
    { hint: "D7 belongs to the dot between B7 and C7 and D8 to the dot in F8, so a wall goes between them.",
      set: [[107,1]] },
    // 54
    { hint: "E7 belongs to the dot in E7 and E8 to the dot in F8, so a wall goes between them.",
      set: [[108,1]] },
    // 55
    { hint: "F7 belongs to the dot between F6 and G7 and F8 to the dot in F8, so a wall goes between them.",
      set: [[109,1]] },
    // 56
    { hint: "Suppose B1 belongs to the dot in B2. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nB1 belongs to the dot between D1 and E1 and B2 to the dot in B2, so a wall goes between them.",
      set: [[57,1]] },
    // 57
    { hint: "B2 belongs to the dot in B2, but B3 can not: its mirror cell B1 can not belong to the dot in B2. So a wall goes between them.",
      set: [[65,1]] },
    // 58
    { hint: "Suppose D2 belongs to the dot between C2 and C3. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nC2 belongs to the dot between C2 and C3 and D2 to the dot between C4 and D4, so a wall goes between them.",
      set: [[9,1]] },
    // 59
    { hint: "B3 belongs to the dot in B4 and C3 to the dot between C2 and C3, so a wall goes between them.",
      set: [[15,1]] },
    // 60
    { hint: "Suppose B6 belongs to the dot between C4 and D4. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nD2 belongs to the dot between C4 and D4, but E2 can not: its mirror cell B6 can not belong to the dot between C4 and D4. So a wall goes between them.",
      set: [[10,1]] },
    // 61
    { hint: "B6 belongs to the dot between B7 and C7 and C6 to the dot between C4 and D4, so a wall goes between them.",
      set: [[36,1]] },
    // 62
    { hint: "Suppose E2 belongs to the dot between E3 and F4. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nE2 belongs to the dot between F2 and G2 and E3 to the dot between E3 and F4, so a wall goes between them.",
      set: [[68,1]] },
    // 63
    { hint: "F4 belongs to the dot between E3 and F4, but F5 can not: its mirror cell E2 can not belong to the dot between E3 and F4. So a wall goes between them.",
      set: [[85,1]] },
    // 64
    { hint: "Suppose G8 belongs to the dot between F6 and G7. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nF6 belongs to the dot between F6 and G7, but F5 can not: its mirror cell G8 can not belong to the dot between F6 and G7. So a wall goes between them.",
      set: [[93,1]] },
    // 65
    { hint: "G7 belongs to the dot between F6 and G7 and G8 to the dot in F8, so a wall goes between them.",
      set: [[110,1]] },
    // 66
    { hint: "Suppose F5 belongs to the dot between G4 and G5. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nG4 belongs to the dot between G4 and G5 and H4 to the dot in H5, so a wall goes between them.",
      set: [[27,1]] },
    // 67
    { hint: "F5 belongs to the dot between E5 and E6 and G5 to the dot between G4 and G5, so a wall goes between them.",
      set: [[33,1]] },
    // 68
    { hint: "Suppose H6 belongs to the dot in H7. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nH6 belongs to the dot in H5 and H7 to the dot in H7, so a wall goes between them.",
      set: [[103,1]] },
    // 69
    { hint: "H7 belongs to the dot in H7 and H8 to the dot in F8, so a wall goes between them.",
      set: [[111,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
