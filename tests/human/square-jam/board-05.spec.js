// Square Jam, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('square-jam', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoic3F1YXJlLWphbSIsImQiOnsiciI6NywiYyI6NywiZyI6IjIsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMywwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMywwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMSwwLDAifX0',
  steps: [
    // 1
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nNo room that follows the rules can hold both D7 and E7: a wall goes between them.",
      set: [[39,1]] },
    // 2
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nNo room that follows the rules can hold both E7 and F7: a wall goes between them.",
      set: [[40,1]] },
    // 3
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nNo room that follows the rules can hold both E6 and E7: a wall goes between them.",
      set: [[81,1]] },
    // 4
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nNo room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 5
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 6
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold F1 also holds G1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[7,1]] },
    // 7
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold F1 also holds G1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[9,1]] },
    // 8
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold F1 also holds G1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[15,1]] },
    // 9
    { hint: "(3 steps: pairs that share a room)\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold F1 also holds G1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold F3 also holds G3: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[21,1]] },
    // 10
    { hint: "(6 steps: pairs that share a room)\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold F3 also holds G3: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold E4 also holds F4: they share a room.\nEvery room that can hold F4 also holds G4: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[27,1]] },
    // 11
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nNo room that follows the rules can hold both D6 and E6: a wall goes between them.",
      set: [[33,1]] },
    // 12
    { hint: "(8 steps: pairs that share a room)\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold F3 also holds G3: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold E4 also holds F4: they share a room.\nEvery room that can hold F4 also holds G4: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold F5 also holds G5: they share a room.\nNo room that follows the rules can hold both B6 and C6: a wall goes between them.",
      set: [[31,1]] },
    // 13
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nNo room that follows the rules can hold both B7 and C7: a wall goes between them.",
      set: [[37,1]] },
    // 14
    { hint: "(12 steps: pairs that share a room)\nEvery room that can hold E4 also holds F4: they share a room.\nEvery room that can hold F4 also holds G4: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold F5 also holds G5: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nEvery room that can hold E6 also holds F6: they share a room.\nEvery room that can hold F6 also holds G6: they share a room.\nEvery room that can hold C7 also holds D7: they share a room.\nNo room that follows the rules can hold both F7 and G7: a wall goes between them.",
      set: [[41,1]] },
    // 15
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nNo room that follows the rules can hold both F6 and F7: a wall goes between them.",
      set: [[82,1]] },
    // 16
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nNo room that follows the rules can hold both G6 and G7: a wall goes between them.",
      set: [[83,1]] },
    // 17
    { hint: "(16 steps: pairs that share a room)\nEvery room that can hold F5 also holds G5: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nEvery room that can hold E6 also holds F6: they share a room.\nEvery room that can hold F6 also holds G6: they share a room.\nEvery room that can hold C7 also holds D7: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[49,1]] },
    // 18
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[50,1]] },
    // 19
    { hint: "(16 steps: pairs that share a room)\nEvery room that can hold F5 also holds G5: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nEvery room that can hold E6 also holds F6: they share a room.\nEvery room that can hold F6 also holds G6: they share a room.\nEvery room that can hold C7 also holds D7: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[51,1]] },
    // 20
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[52,1]] },
    // 21
    { hint: "(20 steps: pairs that share a room)\nEvery room that can hold C7 also holds D7: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold C3 also holds C4: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[60,1]] },
    // 22
    { hint: "(21 steps: pairs that share a room)\nEvery room that can hold C7 also holds D7: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold C3 also holds C4: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nNo room that follows the rules can hold both F3 and F4: a wall goes between them.",
      set: [[61,1]] },
    // 23
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nNo room that follows the rules can hold both G3 and G4: a wall goes between them.",
      set: [[62,1]] },
    // 24
    { hint: "(26 steps: pairs that share a room)\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold C3 also holds C4: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold C4 also holds C5: they share a room.\nEvery room that can hold D4 also holds D5: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold G4 also holds G5: they share a room.\nNo room that follows the rules can hold both C5 and C6: a wall goes between them.",
      set: [[72,1]] },
    // 25
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nNo room that follows the rules can hold both D5 and D6: a wall goes between them.",
      set: [[73,1]] },
    // 26
    { hint: "(30 steps: pairs that share a room)\nEvery room that can hold C4 also holds C5: they share a room.\nEvery room that can hold D4 also holds D5: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold G4 also holds G5: they share a room.\nEvery room that can hold E5 also holds E6: they share a room.\nEvery room that can hold F5 also holds F6: they share a room.\nEvery room that can hold C6 also holds C7: they share a room.\nEvery room that can hold D6 also holds D7: they share a room.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[12,1]] },
    // 27
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[56,1]] },
    // 28
    { hint: "(27 steps: pairs that share a room)\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold C3 also holds C4: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold B4 also holds B5: they share a room.\nEvery room that can hold C4 also holds C5: they share a room.\nEvery room that can hold D4 also holds D5: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold G4 also holds G5: they share a room.\nNo room that follows the rules can hold both A5 and A6: a wall goes between them.",
      set: [[70,1]] },
    // 29
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nNo room that follows the rules can hold both B5 and B6: a wall goes between them.",
      set: [[71,1]] },
    // 30
    { hint: "(32 steps: pairs that share a room)\nEvery room that can hold D4 also holds D5: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold G4 also holds G5: they share a room.\nEvery room that can hold E5 also holds E6: they share a room.\nEvery room that can hold F5 also holds F6: they share a room.\nEvery room that can hold C6 also holds C7: they share a room.\nEvery room that can hold D6 also holds D7: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[18,1]] },
    // 31
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[24,1]] },
    // 32
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nNo room that follows the rules can hold both A4 and A5: a wall goes between them.",
      set: [[63,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
