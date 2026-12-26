// Galaxies, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('galaxies', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZ2FsYXhpZXMiLCJkIjp7InIiOjYsImMiOjYsImQiOiI5LjUsNC44LDExLjUsMS45LDguMTEsNy4xLDExLjEwLDUuMyw4LjksMS40LDcuNywxLjEsMTEuMSJ9fQ',
  steps: [
    // 1
    { hint: "A1 belongs to the dot in A1 and B1 to the dot between B1 and C1, so a wall goes between them.",
      set: [[0,1]] },
    // 2
    { hint: "C1 belongs to the dot between B1 and C1 and D1 to the dot in E1, so a wall goes between them.",
      set: [[2,1]] },
    // 3
    { hint: "B2 belongs to the dot in B3 and C2 to the dot between D2 and E3, so a wall goes between them.",
      set: [[6,1]] },
    // 4
    { hint: "A4 belongs to the dot in A4, but B4 can not: its mirror cell around the dot in A4 is off the board. So a wall goes between them.",
      set: [[15,1]] },
    // 5
    { hint: "D4 belongs to the dot in D4, but C4 can not: its mirror cell E4 can not belong to the dot in D4. So a wall goes between them.",
      set: [[17,1]] },
    // 6
    { hint: "D4 belongs to the dot in D4 and E4 to the dot between E4 and E5, so a wall goes between them.",
      set: [[18,1]] },
    // 7
    { hint: "E4 belongs to the dot between E4 and E5 and F4 to the dot between F4 and F5, so a wall goes between them.",
      set: [[19,1]] },
    // 8
    { hint: "A5 belongs to the dot in A4 and B5 to the dot in C5, so a wall goes between them.",
      set: [[20,1]] },
    // 9
    { hint: "D5 belongs to the dot in C5 and E5 to the dot between E4 and E5, so a wall goes between them.",
      set: [[23,1]] },
    // 10
    { hint: "E5 belongs to the dot between E4 and E5 and F5 to the dot between F4 and F5, so a wall goes between them.",
      set: [[24,1]] },
    // 11
    { hint: "A6 belongs to the dot in A6 and B6 to the dot in C6, so a wall goes between them.",
      set: [[25,1]] },
    // 12
    { hint: "E6 belongs to the dot between E6 and F6, but D6 can not: its mirror cell around the dot between E6 and F6 is off the board. So a wall goes between them.",
      set: [[28,1]] },
    // 13
    { hint: "A1 belongs to the dot in A1 and A2 to the dot in B3, so a wall goes between them.",
      set: [[30,1]] },
    // 14
    { hint: "B1 belongs to the dot between B1 and C1 and B2 to the dot in B3, so a wall goes between them.",
      set: [[31,1]] },
    // 15
    { hint: "C1 belongs to the dot between B1 and C1 and C2 to the dot between D2 and E3, so a wall goes between them.",
      set: [[32,1]] },
    // 16
    { hint: "D1 belongs to the dot in E1 and D2 to the dot between D2 and E3, so a wall goes between them.",
      set: [[33,1]] },
    // 17
    { hint: "E1 belongs to the dot in E1 and E2 to the dot between D2 and E3, so a wall goes between them.",
      set: [[34,1]] },
    // 18
    { hint: "D3 belongs to the dot between D2 and E3 and D4 to the dot in D4, so a wall goes between them.",
      set: [[45,1]] },
    // 19
    { hint: "E3 belongs to the dot between D2 and E3 and E4 to the dot between E4 and E5, so a wall goes between them.",
      set: [[46,1]] },
    // 20
    { hint: "F3 belongs to the dot between D2 and E3 and F4 to the dot between F4 and F5, so a wall goes between them.",
      set: [[47,1]] },
    // 21
    { hint: "C5 belongs to the dot in C5, but C4 can not: its mirror cell C6 can not belong to the dot in C5. So a wall goes between them.",
      set: [[50,1]] },
    // 22
    { hint: "D4 belongs to the dot in D4 and D5 to the dot in C5, so a wall goes between them.",
      set: [[51,1]] },
    // 23
    { hint: "A5 belongs to the dot in A4 and A6 to the dot in A6, so a wall goes between them.",
      set: [[54,1]] },
    // 24
    { hint: "B5 belongs to the dot in C5 and B6 to the dot in C6, so a wall goes between them.",
      set: [[55,1]] },
    // 25
    { hint: "C5 belongs to the dot in C5 and C6 to the dot in C6, so a wall goes between them.",
      set: [[56,1]] },
    // 26
    { hint: "E5 belongs to the dot between E4 and E5 and E6 to the dot between E6 and F6, so a wall goes between them.",
      set: [[58,1]] },
    // 27
    { hint: "F5 belongs to the dot between F4 and F5 and F6 to the dot between E6 and F6, so a wall goes between them.",
      set: [[59,1]] },
    // 28
    { hint: "Suppose F1 belongs to the dot between D2 and E3. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nF1 belongs to the dot in E1 and F2 to the dot between D2 and E3, so a wall goes between them.",
      set: [[35,1]] },
    // 29
    { hint: "Suppose A3 belongs to the dot in B3. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nA3 belongs to the dot in A4 and B3 to the dot in B3, so a wall goes between them.",
      set: [[10,1]] },
    // 30
    { hint: "B3 belongs to the dot in B3 and C3 to the dot between D2 and E3, so a wall goes between them.",
      set: [[11,1]] },
    // 31
    { hint: "A2 belongs to the dot in B3 and A3 to the dot in A4, so a wall goes between them.",
      set: [[36,1]] },
    // 32
    { hint: "C3 belongs to the dot between D2 and E3 and C4 to the dot in B3, so a wall goes between them.",
      set: [[44,1]] },
    // 33
    { hint: "Suppose B4 belongs to the dot in C5. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nB4 belongs to the dot in B3 and B5 to the dot in C5, so a wall goes between them.",
      set: [[49,1]] },
    // 34
    { hint: "D5 belongs to the dot in C5 and D6 to the dot in C6, so a wall goes between them.",
      set: [[57,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
