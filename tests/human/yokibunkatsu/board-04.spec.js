// Yokibunkatsu, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yokibunkatsu', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoieW9raWJ1bmthdHN1IiwiZCI6eyJyIjo3LCJjIjo3LCJnIjoiMCwwLDAsMSwwLDAsMCwwLDAsMSwwLDAsMCwwLDEsMCwwLDAsMCwxLDAsMCwwLDAsMSwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMSwwLDEsMCwwLDEsMCwwLDAsMCwwLDAsMCIsIngiOiIxMDEwMDExMDAwMDAxMDAwMDAwMDAwMDEwMDAwMDAwMDAwMDAwMTAxMDAwMTAwMDAwIn19',
  steps: [
    // 1
    { hint: "Every room that can hold D1 also holds E1: they share a room.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[6,1]] },
    // 2
    { hint: "Every room that can hold D1 also holds E1: they share a room.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[9,1]] },
    // 3
    { hint: "Every room that can hold D1 also holds E1: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[18,1]] },
    // 4
    { hint: "Every room that can hold D1 also holds E1: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold F6 also holds G6: they share a room.\nEvery room that can hold C7 also holds D7: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[45,1]] },
    // 5
    { hint: "(3 steps: pairs that share a room)\nEvery room that can hold F6 also holds G6: they share a room.\nEvery room that can hold C7 also holds D7: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[13,1]] },
    // 6
    { hint: "(3 steps: pairs that share a room)\nEvery room that can hold F6 also holds G6: they share a room.\nEvery room that can hold C7 also holds D7: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[14,1]] },
    // 7
    { hint: "(3 steps: pairs that share a room)\nEvery room that can hold F6 also holds G6: they share a room.\nEvery room that can hold C7 also holds D7: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[15,1]] },
    // 8
    { hint: "(3 steps: pairs that share a room)\nEvery room that can hold F6 also holds G6: they share a room.\nEvery room that can hold C7 also holds D7: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nNo room that follows the rules can hold both E3 and F3: a wall goes between them.",
      set: [[16,1]] },
    // 9
    { hint: "Every room that can hold D1 also holds E1: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold F3 also holds G3: they share a room.\nNo room that follows the rules can hold both F4 and G4: a wall goes between them.",
      set: [[23,1]] },
    // 10
    { hint: "(6 steps: pairs that share a room)\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold G4 also holds G5: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[21,1]] },
    // 11
    { hint: "(4 steps: pairs that share a room)\nEvery room that can hold F6 also holds G6: they share a room.\nEvery room that can hold C7 also holds D7: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold D4 also holds D5: they share a room.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[67,1]] },
    // 12
    { hint: "(7 steps: pairs that share a room)\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold D4 also holds D5: they share a room.\nEvery room that can hold G4 also holds G5: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nNo room that follows the rules can hold both E4 and F4: a wall goes between them.",
      set: [[22,1]] },
    // 13
    { hint: "(3 steps: pairs that share a room)\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold F6 also holds G6: they share a room.\nEvery room that can hold C7 also holds D7: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nNo room that follows the rules can hold both F3 and F4: a wall goes between them.",
      set: [[61,1]] },
    // 14
    { hint: "(9 steps: pairs that share a room)\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold G3 also holds G4: they share a room.\nEvery room that can hold D4 also holds D5: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold G4 also holds G5: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[24,1]] },
    // 15
    { hint: "(10 steps: pairs that share a room)\nEvery room that can hold G2 also holds G3: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold G3 also holds G4: they share a room.\nEvery room that can hold D4 also holds D5: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold G4 also holds G5: they share a room.\nEvery room that can hold A5 also holds A6: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[25,1]] },
    // 16
    { hint: "(9 steps: pairs that share a room)\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold G3 also holds G4: they share a room.\nEvery room that can hold D4 also holds D5: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold G4 also holds G5: they share a room.\nEvery room that can hold A5 also holds A6: they share a room.\nNo room that follows the rules can hold both B5 and B6: a wall goes between them.",
      set: [[71,1]] },
    // 17
    { hint: "(13 steps: pairs that share a room)\nEvery room that can hold G3 also holds G4: they share a room.\nEvery room that can hold D4 also holds D5: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold G4 also holds G5: they share a room.\nEvery room that can hold A5 also holds A6: they share a room.\nEvery room that can hold A6 also holds A7: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nNo room that follows the rules can hold both E5 and F5: a wall goes between them.",
      set: [[28,1]] },
    // 18
    { hint: "Every room that can hold D1 also holds E1: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold F3 also holds G3: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nNo room that follows the rules can hold both F5 and G5: a wall goes between them.",
      set: [[29,1]] },
    // 19
    { hint: "(10 steps: pairs that share a room)\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold G3 also holds G4: they share a room.\nEvery room that can hold D4 also holds D5: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold G4 also holds G5: they share a room.\nEvery room that can hold A5 also holds A6: they share a room.\nEvery room that can hold F5 also holds F6: they share a room.\nNo room that follows the rules can hold both G5 and G6: a wall goes between them.",
      set: [[76,1]] },
    // 20
    { hint: "(17 steps: pairs that share a room)\nEvery room that can hold A5 also holds A6: they share a room.\nEvery room that can hold F5 also holds F6: they share a room.\nEvery room that can hold A6 also holds A7: they share a room.\nEvery room that can hold D6 also holds D7: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold D7 also holds E7: they share a room.\nEvery room that can hold E7 also holds F7: they share a room.\nNo room that follows the rules can hold both F7 and G7: a wall goes between them.",
      set: [[41,1]] },
    // 21
    { hint: "(17 steps: pairs that share a room)\nEvery room that can hold A5 also holds A6: they share a room.\nEvery room that can hold F5 also holds F6: they share a room.\nEvery room that can hold A6 also holds A7: they share a room.\nEvery room that can hold D6 also holds D7: they share a room.\nEvery room that can hold B2 also holds C2: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold D7 also holds E7: they share a room.\nEvery room that can hold E7 also holds F7: they share a room.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[50,1]] },
    // 22
    { hint: "(5 steps: pairs that share a room)\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold F6 also holds G6: they share a room.\nEvery room that can hold C7 also holds D7: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[56,1]] },
    // 23
    { hint: "(21 steps: pairs that share a room)\nEvery room that can hold G4 also holds G5: they share a room.\nEvery room that can hold A5 also holds A6: they share a room.\nEvery room that can hold F5 also holds F6: they share a room.\nEvery room that can hold A6 also holds A7: they share a room.\nEvery room that can hold D6 also holds D7: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold D7 also holds E7: they share a room.\nEvery room that can hold E7 also holds F7: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[52,1]] },
    // 24
    { hint: "(22 steps: pairs that share a room)\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold G4 also holds G5: they share a room.\nEvery room that can hold A5 also holds A6: they share a room.\nEvery room that can hold F5 also holds F6: they share a room.\nEvery room that can hold A6 also holds A7: they share a room.\nEvery room that can hold D6 also holds D7: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold D7 also holds E7: they share a room.\nEvery room that can hold E7 also holds F7: they share a room.\nNo room that follows the rules can hold both D5 and D6: a wall goes between them.",
      set: [[73,1]] },
    // 25
    { hint: "(22 steps: pairs that share a room)\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold B4 also holds B5: they share a room.\nEvery room that can hold D4 also holds D5: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold G4 also holds G5: they share a room.\nEvery room that can hold A5 also holds A6: they share a room.\nEvery room that can hold F5 also holds F6: they share a room.\nEvery room that can hold A6 also holds A7: they share a room.\nEvery room that can hold D6 also holds D7: they share a room.\nNo room that follows the rules can hold both F6 and F7: a wall goes between them.",
      set: [[82,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
