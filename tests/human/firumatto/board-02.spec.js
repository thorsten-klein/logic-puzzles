// Firumatto, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('firumatto', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoiZmlydW1hdHRvIiwiZCI6eyJyIjo1LCJjIjo1LCJnIjoiMCwwLDAsMCwxLDMsMiwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwzLDAsMCw0LDAsMCJ9fQ',
  steps: [
    // 1
    { hint: "No room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 2
    { hint: "No room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[4,1]] },
    // 3
    { hint: "No room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[24,1]] },
    // 4
    { hint: "Every room that can hold A2 also holds A3: they share a room.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[8,1]] },
    // 5
    { hint: "Every room that can hold A2 also holds A3: they share a room.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[31,1]] },
    // 6
    { hint: "From the walls so far:\nEvery room that can hold A2 also holds A3: they share a room.\nSuppose A4 and A5 share a room. Then:\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.\nNow A1 has no room left that follows the rules.\nSo a wall goes between A4 and A5.",
      set: [[35,1]] },
    // 7
    { hint: "From the walls so far:\nEvery room that can hold A2 also holds A3: they share a room.\nSuppose A1 and A2 share a room. Then:\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.\nNow B5 has no room left that follows the rules.\nSo a wall goes between A1 and A2.",
      set: [[20,1]] },
    // 8
    { hint: "Every room that can hold A2 also holds A3: they share a room.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[12,1]] },
    // 9
    { hint: "Every room that can hold A2 also holds A3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[5,1]] },
    // 10
    { hint: "Every room that can hold A2 also holds A3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[19,1]] },
    // 11
    { hint: "Every room that can hold A2 also holds A3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[13,1]] },
    // 12
    { hint: "From the walls so far:\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nSuppose E4 and E5 share a room. Then:\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.\nNow A2 has no room left that follows the rules.\nSo a wall goes between E4 and E5.",
      set: [[39,1]] },
    // 13
    { hint: "Every room that can hold A2 also holds A3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[33,1]] },
    // 14
    { hint: "Every room that can hold A2 also holds A3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[22,1]] },
    // 15
    { hint: "Every room that can hold A2 also holds A3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[28,1]] },
    // 16
    { hint: "From the walls so far:\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nSuppose A5 and B5 share a room. Then:\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.\nNow C2 has no room left that follows the rules.\nSo a wall goes between A5 and B5.",
      set: [[16,1]] },
    // 17
    { hint: "No room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[17,1]] },
    // 18
    { hint: "No room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[18,1]] },
    // 19
    { hint: "Every room that can hold A2 also holds A3: they share a room.\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 20
    { hint: "Every room that can hold A2 also holds A3: they share a room.\nNo room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 21
    { hint: "Every room that can hold A2 also holds A3: they share a room.\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 22
    { hint: "Every room that can hold A2 also holds A3: they share a room.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[6,1]] },
    // 23
    { hint: "Every room that can hold A2 also holds A3: they share a room.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[7,1]] },
    // 24
    { hint: "Every room that can hold A2 also holds A3: they share a room.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[9,1]] },
    // 25
    { hint: "Every room that can hold A2 also holds A3: they share a room.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[10,1]] },
    // 26
    { hint: "Every room that can hold A2 also holds A3: they share a room.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[11,1]] },
    // 27
    { hint: "Every room that can hold A2 also holds A3: they share a room.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[14,1]] },
    // 28
    { hint: "No room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[15,1]] },
    // 29
    { hint: "Every room that can hold A2 also holds A3: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[26,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
