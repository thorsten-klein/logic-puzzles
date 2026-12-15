// Square Jam, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('square-jam', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic3F1YXJlLWphbSIsImQiOnsiciI6NiwiYyI6NiwiZyI6IjAsMCwwLDAsMCwwLDAsMywwLDAsMCwwLDAsMCwwLDAsMCwwLDEsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMSwwIn19',
  steps: [
    // 1
    { hint: "Every room that can hold B2 also holds C2: they share a room.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[15,1]] },
    // 2
    { hint: "Every room that can hold B2 also holds C2: they share a room.\nNo room that follows the rules can hold both D6 and E6: a wall goes between them.",
      set: [[28,1]] },
    // 3
    { hint: "Every room that can hold B2 also holds C2: they share a room.\nNo room that follows the rules can hold both E6 and F6: a wall goes between them.",
      set: [[29,1]] },
    // 4
    { hint: "Every room that can hold B2 also holds C2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[42,1]] },
    // 5
    { hint: "Every room that can hold B2 also holds C2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nNo room that follows the rules can hold both A4 and A5: a wall goes between them.",
      set: [[48,1]] },
    // 6
    { hint: "Every room that can hold B2 also holds C2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nNo room that follows the rules can hold both E5 and E6: a wall goes between them.",
      set: [[58,1]] },
    // 7
    { hint: "Every room that can hold B2 also holds C2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nNo room that follows the rules can hold both F5 and F6: a wall goes between them.",
      set: [[59,1]] },
    // 8
    { hint: "Every room that can hold B2 also holds C2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 9
    { hint: "From the walls so far:\nEvery room that can hold B2 also holds C2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold E4 also holds F4: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\n(2 more pairs that share a room)\nSuppose F3 and F4 share a room. Then:\nNo room that follows the rules can hold both F2 and F3: a wall goes between them.\nNow A1 has no room left that follows the rules.\nSo a wall goes between F3 and F4.",
      set: [[47,1]] },
    // 10
    { hint: "Every room that can hold B2 also holds C2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[18,1]] },
    // 11
    { hint: "Every room that can hold B2 also holds C2: they share a room.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[23,1]] },
    // 12
    { hint: "Every room that can hold B2 also holds C2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[46,1]] },
    // 13
    { hint: "From the walls so far:\nEvery room that can hold B2 also holds C2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold E4 also holds F4: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\n(8 more pairs that share a room)\nSuppose D3 and D4 share a room. Then:\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.\nNo room that follows the rules can hold both B6 and C6: a wall goes between them.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.\nNow A1 has no room left that follows the rules.\nSo a wall goes between D3 and D4.",
      set: [[45,1]] },
    // 14
    { hint: "Every room that can hold B2 also holds C2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[7,1]] },
    // 15
    { hint: "Every room that can hold B2 also holds C2: they share a room.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[12,1]] },
    // 16
    { hint: "(5 steps: pairs that share a room)\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold E4 also holds F4: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[43,1]] },
    // 17
    { hint: "Every room that can hold B2 also holds C2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[44,1]] },
    // 18
    { hint: "(13 steps: pairs that share a room)\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold D4 also holds D5: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold D5 also holds D6: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[20,1]] },
    // 19
    { hint: "Every room that can hold B2 also holds C2: they share a room.\nNo room that follows the rules can hold both A6 and B6: a wall goes between them.",
      set: [[25,1]] },
    // 20
    { hint: "Every room that can hold B2 also holds C2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nNo room that follows the rules can hold both A5 and A6: a wall goes between them.",
      set: [[54,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
