// Galaxies, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('galaxies', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZ2FsYXhpZXMiLCJkIjp7InIiOjUsImMiOjUsImQiOiIyLjIsNy45LDQuNSwyLjgsOC4zLDguNyw1LjEsNS4zLDUuNywxLjUifX0',
  steps: [
    // 1
    { hint: "B1 belongs to the dot between A1 and B2 and C1 to the dot in C1, so a wall goes between them.",
      set: [[1,1]] },
    // 2
    { hint: "C1 belongs to the dot in C1 and D1 to the dot between D1 and E2, so a wall goes between them.",
      set: [[2,1]] },
    // 3
    { hint: "B2 belongs to the dot between A1 and B2 and C2 to the dot between C2 and C3, so a wall goes between them.",
      set: [[5,1]] },
    // 4
    { hint: "C2 belongs to the dot between C2 and C3 and D2 to the dot between D1 and E2, so a wall goes between them.",
      set: [[6,1]] },
    // 5
    { hint: "A3 belongs to the dot in A3 and B3 to the dot in B3, so a wall goes between them.",
      set: [[8,1]] },
    // 6
    { hint: "B3 belongs to the dot in B3 and C3 to the dot between C2 and C3, so a wall goes between them.",
      set: [[9,1]] },
    // 7
    { hint: "C3 belongs to the dot between C2 and C3 and D3 to the dot in D3, so a wall goes between them.",
      set: [[10,1]] },
    // 8
    { hint: "D3 belongs to the dot in D3 and E3 to the dot in E4, so a wall goes between them.",
      set: [[11,1]] },
    // 9
    { hint: "D4 belongs to the dot between D4 and D5 and E4 to the dot in E4, so a wall goes between them.",
      set: [[15,1]] },
    // 10
    { hint: "C5 belongs to the dot between B4 and B5 and D5 to the dot between D4 and D5, so a wall goes between them.",
      set: [[18,1]] },
    // 11
    { hint: "C1 belongs to the dot in C1 and C2 to the dot between C2 and C3, so a wall goes between them.",
      set: [[22,1]] },
    // 12
    { hint: "A2 belongs to the dot between A1 and B2 and A3 to the dot in A3, so a wall goes between them.",
      set: [[25,1]] },
    // 13
    { hint: "B2 belongs to the dot between A1 and B2 and B3 to the dot in B3, so a wall goes between them.",
      set: [[26,1]] },
    // 14
    { hint: "D2 belongs to the dot between D1 and E2 and D3 to the dot in D3, so a wall goes between them.",
      set: [[28,1]] },
    // 15
    { hint: "E2 belongs to the dot between D1 and E2 and E3 to the dot in E4, so a wall goes between them.",
      set: [[29,1]] },
    // 16
    { hint: "A3 belongs to the dot in A3 and A4 to the dot between B4 and B5, so a wall goes between them.",
      set: [[30,1]] },
    // 17
    { hint: "B3 belongs to the dot in B3 and B4 to the dot between B4 and B5, so a wall goes between them.",
      set: [[31,1]] },
    // 18
    { hint: "C3 belongs to the dot between C2 and C3, but C4 can not: its mirror cell C1 can not belong to the dot between C2 and C3. So a wall goes between them.",
      set: [[32,1]] },
    // 19
    { hint: "D3 belongs to the dot in D3 and D4 to the dot between D4 and D5, so a wall goes between them.",
      set: [[33,1]] },
    // 20
    { hint: "Suppose C4 belongs to the dot between D4 and D5. Then its mirror cells and paths clash, and some cell has no galaxy left. So it does not.\nC4 belongs to the dot between B4 and B5 and D4 to the dot between D4 and D5, so a wall goes between them.",
      set: [[14,1]] },
    // 21
    { hint: "D5 belongs to the dot between D4 and D5 and E5 to the dot in E4, so a wall goes between them.",
      set: [[19,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
