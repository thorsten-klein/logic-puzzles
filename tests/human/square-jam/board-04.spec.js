// Square Jam, board 04 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('square-jam', 4, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic3F1YXJlLWphbSIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjAsMCwwLDEsMCwwLDAsMCwwLDAsMCwyLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMywwLDAsMCwyIn19',
  steps: [
    // 1
    { hint: "No room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 2
    { hint: "No room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 3
    { hint: "Every room that can hold B6 also holds C6: they share a room.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[33,1]] },
    // 4
    { hint: "Every room that can hold B6 also holds C6: they share a room.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[8,1]] },
    // 5
    { hint: "Every room that can hold B6 also holds C6: they share a room.\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[23,1]] },
    // 6
    { hint: "Every room that can hold B6 also holds C6: they share a room.\nNo room that follows the rules can hold both D6 and E6: a wall goes between them.",
      set: [[28,1]] },
    // 7
    { hint: "Every room that can hold B6 also holds C6: they share a room.\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold E6 also holds F6: they share a room.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[40,1]] },
    // 8
    { hint: "Every room that can hold B6 also holds C6: they share a room.\nNo room that follows the rules can hold both F2 and F3: a wall goes between them.",
      set: [[41,1]] },
    // 9
    { hint: "Every room that can hold B6 also holds C6: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold E6 also holds F6: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[42,1]] },
    // 10
    { hint: "Every room that can hold B6 also holds C6: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold E6 also holds F6: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[43,1]] },
    // 11
    { hint: "Every room that can hold B6 also holds C6: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold E6 also holds F6: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[44,1]] },
    // 12
    { hint: "(2 steps: pairs that share a room)\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold E6 also holds F6: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold B4 also holds B5: they share a room.\nEvery room that can hold C4 also holds C5: they share a room.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[52,1]] },
    // 13
    { hint: "Every room that can hold B6 also holds C6: they share a room.\nNo room that follows the rules can hold both F4 and F5: a wall goes between them.",
      set: [[53,1]] },
    // 14
    { hint: "From the walls so far:\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\n(9 more pairs that share a room)\nSuppose F3 and F4 share a room. Then:\nNow A3 has no room left that follows the rules.\nSo a wall goes between F3 and F4.",
      set: [[47,1]] },
    // 15
    { hint: "No room that follows the rules can hold both E3 and F3: a wall goes between them.",
      set: [[14,1]] },
    // 16
    { hint: "No room that follows the rules can hold both E4 and F4: a wall goes between them.",
      set: [[19,1]] },
    // 17
    { hint: "Every room that can hold B6 also holds C6: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[7,1]] },
    // 18
    { hint: "No room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[12,1]] },
    // 19
    { hint: "Every room that can hold B6 also holds C6: they share a room.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[39,1]] },
    // 20
    { hint: "Every room that can hold B6 also holds C6: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[17,1]] },
    // 21
    { hint: "Every room that can hold B6 also holds C6: they share a room.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[51,1]] },
    // 22
    { hint: "(2 steps: pairs that share a room)\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[22,1]] },
    // 23
    { hint: "Every room that can hold B6 also holds C6: they share a room.\nNo room that follows the rules can hold both C6 and D6: a wall goes between them.",
      set: [[27,1]] },
    // 24
    { hint: "Every room that can hold B6 also holds C6: they share a room.\nNo room that follows the rules can hold both D5 and D6: a wall goes between them.",
      set: [[57,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
