// Lighthouses, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('lighthouses', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoibGlnaHRob3VzZXMiLCJkIjp7InIiOjksImMiOjksImciOiIuLi4uLi4uLi4uLi4uLi4uLjMuLi4xLi4uLi4uLi4uLi4uLi4uLi4uLjIuLi4uMC4uLi4uLi4uLi4uLi4uLi4uLi4uMS4uMC4uLjIuLi4uLjIifX0',
  steps: [
    // 1
    { hint: "Ships never touch a lighthouse, not even at a corner.",
      set: [[7,2],[8,2],[16,2],[25,2],[26,2]] },
    // 2
    { hint: "Ships never touch a lighthouse, not even at a corner.",
      set: [[11,2],[12,2],[13,2],[20,2],[22,2],[29,2],[30,2],[31,2]] },
    // 3
    { hint: "Ships never touch a lighthouse, not even at a corner.",
      set: [[32,2],[33,2],[40,2],[42,2],[49,2],[50,2],[51,2]] },
    // 4
    { hint: "Ships never touch a lighthouse, not even at a corner.",
      set: [[36,2],[37,2],[38,2],[45,2],[47,2],[54,2],[55,2],[56,2]] },
    // 5
    { hint: "This lighthouse sees no ships. Its row and column are empty.",
      set: [[48,2],[52,2],[53,2],[1,2],[10,2],[19,2],[28,2],[64,2],[73,2]] },
    // 6
    { hint: "Ships never touch a lighthouse, not even at a corner.",
      set: [[57,2],[58,2],[59,2],[66,2],[68,2],[75,2],[76,2],[77,2]] },
    // 7
    { hint: "Ships never touch a lighthouse, not even at a corner.",
      set: [[60,2],[61,2],[62,2],[69,2],[71,2],[78,2],[79,2]] },
    // 8
    { hint: "This lighthouse sees no ships. Its row and column are empty.",
      set: [[63,2],[65,2],[34,2],[43,2]] },
    // 9
    { hint: "This lighthouse sees 1 ship, and only these cells are left.",
      set: [[4,1]] },
    // 10
    { hint: "This lighthouse sees 2 ships, and only these cells are left.",
      set: [[72,1],[2,1]] },
    // 11
    { hint: "No lighthouse shines here, so no ship can be here.",
      set: [[0,2],[6,2],[27,2]] },
    // 12
    { hint: "Ships never touch, not even at a corner.",
      set: [[3,2]] },
    // 13
    { hint: "Ships never touch, not even at a corner.",
      set: [[5,2],[14,2]] },
    // 14
    { hint: "Suppose A2 is a water cell.\nThen G2, I4 and I5 are ships, since this lighthouse sees 3 ships, and only these cells are left.\nNow a rule is broken at I9: This lighthouse already sees its 2 ships. No more ships in its row and column.\nThat is not possible, so A2 must be a ship.",
      set: [[9,1]] },
    // 15
    { hint: "Ships never touch, not even at a corner.",
      set: [[18,2]] },
    // 16
    { hint: "Suppose G2 is a water cell.\nThen I4 and I5 are ships, since this lighthouse sees 3 ships, and only these cells are left.\nNow a rule is broken at I9: This lighthouse already sees its 2 ships. No more ships in its row and column.\nThat is not possible, so G2 must be a ship.",
      set: [[15,1]] },
    // 17
    { hint: "Ships never touch, not even at a corner.",
      set: [[23,2],[24,2]] },
    // 18
    { hint: "This lighthouse sees 1 ship, and only these cells are left.",
      set: [[39,1]] },
    // 19
    { hint: "This lighthouse sees 2 ships, and only these cells are left.",
      set: [[44,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
