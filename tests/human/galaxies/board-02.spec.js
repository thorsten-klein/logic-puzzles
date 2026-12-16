// Galaxies, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('galaxies', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoiZ2FsYXhpZXMiLCJkIjp7InIiOjYsImMiOjYsImQiOiIxLjQsMTEuNiw3LjEwLDUuMTEsMi4xMSw0LjEsNi42LDMuNyw5LjIsOS44LDkuNSwxLjksMy40LDUuMyw3LjEifX0',
  steps: [
    // 1
    { hint: "D1 belongs to the dot between B1 and C1 and E1 to the dot in E1, so a wall goes between them.",
      set: [[3,1]] },
    // 2
    { hint: "E1 belongs to the dot in E1 and F1 to the dot between F1 and F2, so a wall goes between them.",
      set: [[4,1]] },
    // 3
    { hint: "A2 belongs to the dot between A2 and A3 and B2 to the dot between B2 and C2, so a wall goes between them.",
      set: [[5,1]] },
    // 4
    { hint: "C2 belongs to the dot between B2 and C2 and D2 to the dot in D2, so a wall goes between them.",
      set: [[7,1]] },
    // 5
    { hint: "D2 belongs to the dot in D2 and E2 to the dot between E4 and F4, so a wall goes between them.",
      set: [[8,1]] },
    // 6
    { hint: "E2 belongs to the dot between E4 and F4 and F2 to the dot between F1 and F2, so a wall goes between them.",
      set: [[9,1]] },
    // 7
    { hint: "A3 belongs to the dot between A2 and A3 and B3 to the dot in B3, so a wall goes between them.",
      set: [[10,1]] },
    // 8
    { hint: "B3 belongs to the dot in B3 and C3 to the dot between C3 and D4, so a wall goes between them.",
      set: [[11,1]] },
    // 9
    { hint: "F3 belongs to the dot in F3, but E3 can not: its mirror cell around the dot in F3 is off the board. So a wall goes between them.",
      set: [[14,1]] },
    // 10
    { hint: "A4 belongs to the dot in A4, but B4 can not: its mirror cell around the dot in A4 is off the board. So a wall goes between them.",
      set: [[15,1]] },
    // 11
    { hint: "D4 belongs to the dot between C3 and D4 and E4 to the dot between E4 and F4, so a wall goes between them.",
      set: [[18,1]] },
    // 12
    { hint: "B5 belongs to the dot between A5 and B5 and C5 to the dot in C5, so a wall goes between them.",
      set: [[21,1]] },
    // 13
    { hint: "C5 belongs to the dot in C5 and D5 to the dot between D5 and E5, so a wall goes between them.",
      set: [[22,1]] },
    // 14
    { hint: "E5 belongs to the dot between D5 and E5 and F5 to the dot between E4 and F4, so a wall goes between them.",
      set: [[24,1]] },
    // 15
    { hint: "A1 belongs to the dot between B1 and C1 and A2 to the dot between A2 and A3, so a wall goes between them.",
      set: [[30,1]] },
    // 16
    { hint: "B1 belongs to the dot between B1 and C1 and B2 to the dot between B2 and C2, so a wall goes between them.",
      set: [[31,1]] },
    // 17
    { hint: "C1 belongs to the dot between B1 and C1 and C2 to the dot between B2 and C2, so a wall goes between them.",
      set: [[32,1]] },
    // 18
    { hint: "D1 belongs to the dot between B1 and C1 and D2 to the dot in D2, so a wall goes between them.",
      set: [[33,1]] },
    // 19
    { hint: "E1 belongs to the dot in E1 and E2 to the dot between E4 and F4, so a wall goes between them.",
      set: [[34,1]] },
    // 20
    { hint: "B2 belongs to the dot between B2 and C2 and B3 to the dot in B3, so a wall goes between them.",
      set: [[37,1]] },
    // 21
    { hint: "C2 belongs to the dot between B2 and C2 and C3 to the dot between C3 and D4, so a wall goes between them.",
      set: [[38,1]] },
    // 22
    { hint: "D2 belongs to the dot in D2 and D3 to the dot between C3 and D4, so a wall goes between them.",
      set: [[39,1]] },
    // 23
    { hint: "F2 belongs to the dot between F1 and F2 and F3 to the dot in F3, so a wall goes between them.",
      set: [[41,1]] },
    // 24
    { hint: "A3 belongs to the dot between A2 and A3 and A4 to the dot in A4, so a wall goes between them.",
      set: [[42,1]] },
    // 25
    { hint: "B3 belongs to the dot in B3, but B4 can not: its mirror cell B2 can not belong to the dot in B3. So a wall goes between them.",
      set: [[43,1]] },
    // 26
    { hint: "F3 belongs to the dot in F3 and F4 to the dot between E4 and F4, so a wall goes between them.",
      set: [[47,1]] },
    // 27
    { hint: "A4 belongs to the dot in A4 and A5 to the dot between A5 and B5, so a wall goes between them.",
      set: [[48,1]] },
    // 28
    { hint: "C4 belongs to the dot between C3 and D4 and C5 to the dot in C5, so a wall goes between them.",
      set: [[50,1]] },
    // 29
    { hint: "D4 belongs to the dot between C3 and D4 and D5 to the dot between D5 and E5, so a wall goes between them.",
      set: [[51,1]] },
    // 30
    { hint: "E4 belongs to the dot between E4 and F4 and E5 to the dot between D5 and E5, so a wall goes between them.",
      set: [[52,1]] },
    // 31
    { hint: "B5 belongs to the dot between A5 and B5 and B6 to the dot between C6 and D6, so a wall goes between them.",
      set: [[55,1]] },
    // 32
    { hint: "C5 belongs to the dot in C5 and C6 to the dot between C6 and D6, so a wall goes between them.",
      set: [[56,1]] },
    // 33
    { hint: "D5 belongs to the dot between D5 and E5 and D6 to the dot between C6 and D6, so a wall goes between them.",
      set: [[57,1]] },
    // 34
    { hint: "E5 belongs to the dot between D5 and E5 and E6 to the dot between C6 and D6, so a wall goes between them.",
      set: [[58,1]] },
    // 35
    { hint: "Suppose E3 belongs to the dot between C3 and D4. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nD3 belongs to the dot between C3 and D4 and E3 to the dot between E4 and F4, so a wall goes between them.",
      set: [[13,1]] },
    // 36
    { hint: "B4 belongs to the dot between A5 and B5 and C4 to the dot between C3 and D4, so a wall goes between them.",
      set: [[16,1]] },
    // 37
    { hint: "Suppose A6 belongs to the dot between C6 and D6. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nA6 belongs to the dot between A5 and B5 and B6 to the dot between C6 and D6, so a wall goes between them.",
      set: [[25,1]] },
    // 38
    { hint: "E6 belongs to the dot between C6 and D6 and F6 to the dot between E4 and F4, so a wall goes between them.",
      set: [[29,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
