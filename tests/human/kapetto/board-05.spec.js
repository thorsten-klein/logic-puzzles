// Kapetto, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('kapetto', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoia2FwZXR0byIsImQiOnsiciI6NywiYyI6NywiZyI6IjAsMCwxLDAsMCwwLDMsMiwyLDIsMCwyLDAsMCwwLDAsMCw2LDAsMCwwLDMsMCwwLDAsMCwwLDAsMCwxLDAsMSwwLDAsOSwyLDAsNiwwLDEsMSwwLDAsMCwwLDAsMywwLDAifX0',
  steps: [
    // 1
    { hint: "No room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 2
    { hint: "No room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 3
    { hint: "No room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 4
    { hint: "No room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 5
    { hint: "No room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[6,1]] },
    // 6
    { hint: "No room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[7,1]] },
    // 7
    { hint: "No room that follows the rules can hold both F2 and G2: a wall goes between them.",
      set: [[11,1]] },
    // 8
    { hint: "No room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[24,1]] },
    // 9
    { hint: "No room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[25,1]] },
    // 10
    { hint: "No room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[26,1]] },
    // 11
    { hint: "No room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[27,1]] },
    // 12
    { hint: "Every room that can hold C6 also holds D6: they share a room.\nNo room that follows the rules can hold both D6 and E6: a wall goes between them.",
      set: [[33,1]] },
    // 13
    { hint: "Every room that can hold C6 also holds D6: they share a room.\nNo room that follows the rules can hold both E6 and F6: a wall goes between them.",
      set: [[34,1]] },
    // 14
    { hint: "Every room that can hold C6 also holds D6: they share a room.\nNo room that follows the rules can hold both F6 and G6: a wall goes between them.",
      set: [[35,1]] },
    // 15
    { hint: "Every room that can hold C6 also holds D6: they share a room.\nNo room that follows the rules can hold both A7 and B7: a wall goes between them.",
      set: [[36,1]] },
    // 16
    { hint: "Every room that can hold C6 also holds D6: they share a room.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[44,1]] },
    // 17
    { hint: "Every room that can hold C6 also holds D6: they share a room.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[45,1]] },
    // 18
    { hint: "Every room that can hold C6 also holds D6: they share a room.\nNo room that follows the rules can hold both F1 and F2: a wall goes between them.",
      set: [[47,1]] },
    // 19
    { hint: "Every room that can hold C6 also holds D6: they share a room.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[52,1]] },
    // 20
    { hint: "Every room that can hold C6 also holds D6: they share a room.\nNo room that follows the rules can hold both F2 and F3: a wall goes between them.",
      set: [[54,1]] },
    // 21
    { hint: "Every room that can hold C6 also holds D6: they share a room.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[64,1]] },
    // 22
    { hint: "Every room that can hold C6 also holds D6: they share a room.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[65,1]] },
    // 23
    { hint: "Every room that can hold C6 also holds D6: they share a room.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[66,1]] },
    // 24
    { hint: "Every room that can hold C6 also holds D6: they share a room.\nNo room that follows the rules can hold both B5 and B6: a wall goes between them.",
      set: [[71,1]] },
    // 25
    { hint: "Every room that can hold C6 also holds D6: they share a room.\nNo room that follows the rules can hold both C5 and C6: a wall goes between them.",
      set: [[72,1]] },
    // 26
    { hint: "Every room that can hold C6 also holds D6: they share a room.\nNo room that follows the rules can hold both D5 and D6: a wall goes between them.",
      set: [[73,1]] },
    // 27
    { hint: "Every room that can hold C6 also holds D6: they share a room.\nNo room that follows the rules can hold both E5 and E6: a wall goes between them.",
      set: [[74,1]] },
    // 28
    { hint: "Every room that can hold C6 also holds D6: they share a room.\nNo room that follows the rules can hold both F5 and F6: a wall goes between them.",
      set: [[75,1]] },
    // 29
    { hint: "Every room that can hold C6 also holds D6: they share a room.\nNo room that follows the rules can hold both G5 and G6: a wall goes between them.",
      set: [[76,1]] },
    // 30
    { hint: "Every room that can hold C6 also holds D6: they share a room.\nEvery room that can hold C6 also holds C7: they share a room.\nNo room that follows the rules can hold both E6 and E7: a wall goes between them.",
      set: [[81,1]] },
    // 31
    { hint: "Every room that can hold C6 also holds D6: they share a room.\nEvery room that can hold C6 also holds C7: they share a room.\nNo room that follows the rules can hold both F6 and F7: a wall goes between them.",
      set: [[82,1]] },
    // 32
    { hint: "Every room that can hold C6 also holds D6: they share a room.\nEvery room that can hold C6 also holds C7: they share a room.\nNo room that follows the rules can hold both G6 and G7: a wall goes between them.",
      set: [[83,1]] },
    // 33
    { hint: "Every room that can hold C6 also holds D6: they share a room.\nEvery room that can hold C6 also holds C7: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold F1 also holds G1: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[9,1]] },
    // 34
    { hint: "Every room that can hold C6 also holds D6: they share a room.\nEvery room that can hold C6 also holds C7: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold F1 also holds G1: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold E2 also holds F2: they share a room.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[12,1]] },
    // 35
    { hint: "Every room that can hold C6 also holds D6: they share a room.\nEvery room that can hold C6 also holds C7: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold F1 also holds G1: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[15,1]] },
    // 36
    { hint: "No room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[21,1]] },
    // 37
    { hint: "(2 steps: pairs that share a room)\nEvery room that can hold C6 also holds C7: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold F1 also holds G1: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold F3 also holds G3: they share a room.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[18,1]] },
    // 38
    { hint: "(9 steps: pairs that share a room)\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold F3 also holds G3: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold E4 also holds F4: they share a room.\nEvery room that can hold F4 also holds G4: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold F5 also holds G5: they share a room.\nNo room that follows the rules can hold both A6 and B6: a wall goes between them.",
      set: [[30,1]] },
    // 39
    { hint: "(12 steps: pairs that share a room)\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold E4 also holds F4: they share a room.\nEvery room that can hold F4 also holds G4: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold F5 also holds G5: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold B7 also holds C7: they share a room.\nEvery room that can hold C7 also holds D7: they share a room.\nNo room that follows the rules can hold both D7 and E7: a wall goes between them.",
      set: [[39,1]] },
    // 40
    { hint: "(16 steps: pairs that share a room)\nEvery room that can hold F4 also holds G4: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold F5 also holds G5: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold B7 also holds C7: they share a room.\nEvery room that can hold C7 also holds D7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nNo room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[46,1]] },
    // 41
    { hint: "(16 steps: pairs that share a room)\nEvery room that can hold F4 also holds G4: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold F5 also holds G5: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold B7 also holds C7: they share a room.\nEvery room that can hold C7 also holds D7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nNo room that follows the rules can hold both G1 and G2: a wall goes between them.",
      set: [[48,1]] },
    // 42
    { hint: "Every room that can hold C6 also holds D6: they share a room.\nEvery room that can hold E7 also holds F7: they share a room.\nNo room that follows the rules can hold both G2 and G3: a wall goes between them.",
      set: [[55,1]] },
    // 43
    { hint: "(16 steps: pairs that share a room)\nEvery room that can hold F4 also holds G4: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold F5 also holds G5: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold B7 also holds C7: they share a room.\nEvery room that can hold C7 also holds D7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[49,1]] },
    // 44
    { hint: "(16 steps: pairs that share a room)\nEvery room that can hold F4 also holds G4: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold F5 also holds G5: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold B7 also holds C7: they share a room.\nEvery room that can hold C7 also holds D7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[50,1]] },
    // 45
    { hint: "(16 steps: pairs that share a room)\nEvery room that can hold F4 also holds G4: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold F5 also holds G5: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold B7 also holds C7: they share a room.\nEvery room that can hold C7 also holds D7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[51,1]] },
    // 46
    { hint: "(16 steps: pairs that share a room)\nEvery room that can hold F4 also holds G4: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold F5 also holds G5: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold B7 also holds C7: they share a room.\nEvery room that can hold C7 also holds D7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[53,1]] },
    // 47
    { hint: "(25 steps: pairs that share a room)\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold C3 also holds C4: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold F3 also holds F4: they share a room.\nEvery room that can hold G3 also holds G4: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold G4 also holds G5: they share a room.\nNo room that follows the rules can hold both A5 and A6: a wall goes between them.",
      set: [[70,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
