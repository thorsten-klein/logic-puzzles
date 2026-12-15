// Lighthouses, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('lighthouses', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoibGlnaHRob3VzZXMiLCJkIjp7InIiOjgsImMiOjgsImciOiIuLi4yLi4uLi4uLi4uLi4yLi4uLi4uLi4yLi4wLi4uLi4uLi4uLi4uMi4uLi4uLi4uLi4yLi4uLi4uLi4uLi4uIn19',
  steps: [
    // 1
    { hint: "Ships never touch a lighthouse, not even at a corner.",
      set: [[2,2],[4,2],[10,2],[11,2],[12,2]] },
    // 2
    { hint: "Ships never touch a lighthouse, not even at a corner.",
      set: [[6,2],[7,2],[14,2],[22,2],[23,2]] },
    // 3
    { hint: "Ships never touch a lighthouse, not even at a corner.",
      set: [[16,2],[17,2],[25,2],[32,2],[33,2]] },
    // 4
    { hint: "Ships never touch a lighthouse, not even at a corner.",
      set: [[18,2],[19,2],[20,2],[26,2],[28,2],[34,2],[35,2],[36,2]] },
    // 5
    { hint: "This lighthouse sees no ships. Its row and column are empty.",
      set: [[29,2],[30,2],[31,2],[43,2],[59,2]] },
    // 6
    { hint: "Ships never touch a lighthouse, not even at a corner.",
      set: [[41,2],[48,2],[49,2]] },
    // 7
    { hint: "Ships never touch a lighthouse, not even at a corner.",
      set: [[42,2],[44,2],[50,2],[52,2],[58,2],[60,2]] },
    // 8
    { hint: "No lighthouse shines here, so no ship can be here.",
      set: [[21,2],[37,2],[38,2],[57,2],[61,2],[62,2]] },
    // 9
    { hint: "Suppose F1 is a water cell.\nThen A1 and B1 are ships, since this lighthouse sees 2 ships, and only these cells are left.\nNow a rule is broken at A1, B1, A2 and B2: Ships never touch, not even at a corner.\nThat is not possible, so F1 must be a ship.",
      set: [[5,1]] },
    // 10
    { hint: "Ships never touch, not even at a corner.",
      set: [[13,2]] },
    // 11
    { hint: "Suppose H8 is a ship.\nThen G7 and H7 are water cells, since ships never touch, not even at a corner.\nNow a rule is broken at D7: This lighthouse already sees its 2 ships. No more ships in its row and column.\nThat is not possible, so H8 must be a water cell.",
      set: [[63,2]] },
    // 12
    { hint: "Suppose A2 is a ship.\nThen A1, B1 and B2 are water cells, since ships never touch, not even at a corner.\nNow a rule is broken at D1: This lighthouse already sees its 2 ships. No more ships in its row and column.\nThat is not possible, so A2 must be a water cell.",
      set: [[8,2]] },
    // 13
    { hint: "This lighthouse sees 2 ships, and only these cells are left.",
      set: [[0,1],[56,1]] },
    // 14
    { hint: "This lighthouse already sees its 2 ships. No more ships in its row and column.",
      set: [[1,2]] },
    // 15
    { hint: "This lighthouse already sees its 2 ships. No more ships in its row and column.",
      set: [[45,2],[46,2],[47,2]] },
    // 16
    { hint: "Ships never touch, not even at a corner.",
      set: [[9,2]] },
    // 17
    { hint: "This lighthouse sees 2 ships, and only these cells are left.",
      set: [[39,1],[55,1]] },
    // 18
    { hint: "Ships never touch, not even at a corner.",
      set: [[54,2]] },
    // 19
    { hint: "This lighthouse sees 2 ships, and only these cells are left.",
      set: [[53,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
