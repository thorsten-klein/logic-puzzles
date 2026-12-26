// Galaxies, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('galaxies', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZ2FsYXhpZXMiLCJkIjp7InIiOjUsImMiOjUsImQiOiI0LjEsOS4xLDYuMywzLjYsNy41LDcuOCwxLjMsMi45LDkuNSw5LjkifX0',
  steps: [
    // 1
    { hint: "D1 belongs to the dot between C2 and D2 and E1 to the dot between E1 and E2, so a wall goes between them.",
      set: [[3,1]] },
    // 2
    { hint: "A2 belongs to the dot between A2 and A3 and B2 to the dot between B3 and B4, so a wall goes between them.",
      set: [[4,1]] },
    // 3
    { hint: "B2 belongs to the dot between B3 and B4 and C2 to the dot between C2 and D2, so a wall goes between them.",
      set: [[5,1]] },
    // 4
    { hint: "D2 belongs to the dot between C2 and D2 and E2 to the dot between E1 and E2, so a wall goes between them.",
      set: [[7,1]] },
    // 5
    { hint: "A3 belongs to the dot between A2 and A3 and B3 to the dot between B3 and B4, so a wall goes between them.",
      set: [[8,1]] },
    // 6
    { hint: "D3 belongs to the dot between C2 and D2 and E3 to the dot between D4 and E4, so a wall goes between them.",
      set: [[11,1]] },
    // 7
    { hint: "B4 belongs to the dot between B3 and B4 and C4 to the dot in C4, so a wall goes between them.",
      set: [[13,1]] },
    // 8
    { hint: "C4 belongs to the dot in C4 and D4 to the dot between D4 and E4, so a wall goes between them.",
      set: [[14,1]] },
    // 9
    { hint: "A5 belongs to the dot in A5, but B5 can not: its mirror cell around the dot in A5 is off the board. So a wall goes between them.",
      set: [[16,1]] },
    // 10
    { hint: "E5 belongs to the dot in E5, but D5 can not: its mirror cell around the dot in E5 is off the board. So a wall goes between them.",
      set: [[19,1]] },
    // 11
    { hint: "B1 belongs to the dot in B1 and B2 to the dot between B3 and B4, so a wall goes between them.",
      set: [[21,1]] },
    // 12
    { hint: "E2 belongs to the dot between E1 and E2 and E3 to the dot between D4 and E4, so a wall goes between them.",
      set: [[29,1]] },
    // 13
    { hint: "C4 belongs to the dot in C4, but C3 can not: its mirror cell C5 can not belong to the dot in C4. So a wall goes between them.",
      set: [[32,1]] },
    // 14
    { hint: "D3 belongs to the dot between C2 and D2 and D4 to the dot between D4 and E4, so a wall goes between them.",
      set: [[33,1]] },
    // 15
    { hint: "A5 belongs to the dot in A5, but A4 can not: its mirror cell around the dot in A5 is off the board. So a wall goes between them.",
      set: [[35,1]] },
    // 16
    { hint: "C4 belongs to the dot in C4 and C5 to the dot in C5, so a wall goes between them.",
      set: [[37,1]] },
    // 17
    { hint: "E4 belongs to the dot between D4 and E4 and E5 to the dot in E5, so a wall goes between them.",
      set: [[39,1]] },
    // 18
    { hint: "Suppose C1 belongs to the dot in B1. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nA1 belongs to the dot between A2 and A3 and B1 to the dot in B1, so a wall goes between them.",
      set: [[0,1]] },
    // 19
    { hint: "B1 belongs to the dot in B1 and C1 to the dot between C2 and D2, so a wall goes between them.",
      set: [[1,1]] },
    // 20
    { hint: "Suppose C3 belongs to the dot between B3 and B4. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nB3 belongs to the dot between B3 and B4 and C3 to the dot between C2 and D2, so a wall goes between them.",
      set: [[9,1]] },
    // 21
    { hint: "A4 belongs to the dot between A2 and A3 and B4 to the dot between B3 and B4, so a wall goes between them.",
      set: [[12,1]] },
    // 22
    { hint: "Suppose B5 belongs to the dot in C5. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nB5 belongs to the dot between B3 and B4 and C5 to the dot in C5, so a wall goes between them.",
      set: [[17,1]] },
    // 23
    { hint: "C5 belongs to the dot in C5 and D5 to the dot between D4 and E4, so a wall goes between them.",
      set: [[18,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
