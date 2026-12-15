// Sashigane, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sashigane', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoic2FzaGlnYW5lIiwiZCI6eyJyIjo3LCJjIjo3LCJnIjoiMCwwLDAsMCw0Miw0MSw0MSw0MCw0MSwwLDAsNDIsMCwwLDQxLDAsNDAsNDMsMCwxLDAsMCwwLDQzLDAsMCwwLDksMCwxLDAsMCw0Miw0LDAsMCw0MywwLDAsMCw0MCwwLDcsNDIsNDAsMCw0MywwLDEifX0',
  steps: [
    // 1
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nNo room that follows the rules can hold both E1 and F1: a wall goes between them.",
      set: [[4,1]] },
    // 2
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nNo room that follows the rules can hold both F1 and G1: a wall goes between them.",
      set: [[5,1]] },
    // 3
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[6,1]] },
    // 4
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[7,1]] },
    // 5
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[10,1]] },
    // 6
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[12,1]] },
    // 7
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[13,1]] },
    // 8
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[14,1]] },
    // 9
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[19,1]] },
    // 10
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nNo room that follows the rules can hold both E5 and F5: a wall goes between them.",
      set: [[28,1]] },
    // 11
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold F5 also holds G5: they share a room.\nNo room that follows the rules can hold both A6 and B6: a wall goes between them.",
      set: [[30,1]] },
    // 12
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold F5 also holds G5: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nNo room that follows the rules can hold both E6 and F6: a wall goes between them.",
      set: [[34,1]] },
    // 13
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold F5 also holds G5: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nNo room that follows the rules can hold both F6 and G6: a wall goes between them.",
      set: [[35,1]] },
    // 14
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold F5 also holds G5: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nNo room that follows the rules can hold both B7 and C7: a wall goes between them.",
      set: [[37,1]] },
    // 15
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold F5 also holds G5: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nNo room that follows the rules can hold both C7 and D7: a wall goes between them.",
      set: [[38,1]] },
    // 16
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold F5 also holds G5: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nNo room that follows the rules can hold both D7 and E7: a wall goes between them.",
      set: [[39,1]] },
    // 17
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold F5 also holds G5: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold E7 also holds F7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[43,1]] },
    // 18
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold F5 also holds G5: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold E7 also holds F7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nNo room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[46,1]] },
    // 19
    { hint: "(1 steps: pairs that share a room)\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold F5 also holds G5: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold E7 also holds F7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[49,1]] },
    // 20
    { hint: "(2 steps: pairs that share a room)\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold F5 also holds G5: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold E7 also holds F7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[52,1]] },
    // 21
    { hint: "(2 steps: pairs that share a room)\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold F5 also holds G5: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold E7 also holds F7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[53,1]] },
    // 22
    { hint: "(4 steps: pairs that share a room)\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold E7 also holds F7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[58,1]] },
    // 23
    { hint: "(4 steps: pairs that share a room)\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold E7 also holds F7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[59,1]] },
    // 24
    { hint: "(4 steps: pairs that share a room)\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold E7 also holds F7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[65,1]] },
    // 25
    { hint: "(4 steps: pairs that share a room)\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold E7 also holds F7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[67,1]] },
    // 26
    { hint: "(4 steps: pairs that share a room)\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold E7 also holds F7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nNo room that follows the rules can hold both G4 and G5: a wall goes between them.",
      set: [[69,1]] },
    // 27
    { hint: "(4 steps: pairs that share a room)\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold E7 also holds F7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nNo room that follows the rules can hold both B5 and B6: a wall goes between them.",
      set: [[71,1]] },
    // 28
    { hint: "(4 steps: pairs that share a room)\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold E7 also holds F7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nNo room that follows the rules can hold both E5 and E6: a wall goes between them.",
      set: [[74,1]] },
    // 29
    { hint: "(4 steps: pairs that share a room)\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold E7 also holds F7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nNo room that follows the rules can hold both B6 and B7: a wall goes between them.",
      set: [[78,1]] },
    // 30
    { hint: "(4 steps: pairs that share a room)\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold E7 also holds F7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nNo room that follows the rules can hold both E6 and E7: a wall goes between them.",
      set: [[81,1]] },
    // 31
    { hint: "(4 steps: pairs that share a room)\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold E7 also holds F7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nNo room that follows the rules can hold both F6 and F7: a wall goes between them.",
      set: [[82,1]] },
    // 32
    { hint: "(10 steps: pairs that share a room)\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold G6 also holds G7: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nNo room that follows the rules can hold both F2 and G2: a wall goes between them.",
      set: [[11,1]] },
    // 33
    { hint: "(13 steps: pairs that share a room)\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold G6 also holds G7: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nNo room that follows the rules can hold both F3 and G3: a wall goes between them.",
      set: [[17,1]] },
    // 34
    { hint: "(14 steps: pairs that share a room)\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold G3 also holds G4: they share a room.\nEvery room that can hold G6 also holds G7: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[18,1]] },
    // 35
    { hint: "(20 steps: pairs that share a room)\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold E4 also holds F4: they share a room.\nEvery room that can hold F4 also holds G4: they share a room.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[24,1]] },
    // 36
    { hint: "(24 steps: pairs that share a room)\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold E4 also holds F4: they share a room.\nEvery room that can hold F4 also holds G4: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nNo room that follows the rules can hold both C6 and D6: a wall goes between them.",
      set: [[32,1]] },
    // 37
    { hint: "(26 steps: pairs that share a room)\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold E4 also holds F4: they share a room.\nEvery room that can hold F4 also holds G4: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[44,1]] },
    // 38
    { hint: "(26 steps: pairs that share a room)\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold E4 also holds F4: they share a room.\nEvery room that can hold F4 also holds G4: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[45,1]] },
    // 39
    { hint: "(27 steps: pairs that share a room)\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold E4 also holds F4: they share a room.\nEvery room that can hold F4 also holds G4: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[60,1]] },
    // 40
    { hint: "(27 steps: pairs that share a room)\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold E4 also holds F4: they share a room.\nEvery room that can hold F4 also holds G4: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nNo room that follows the rules can hold both F3 and F4: a wall goes between them.",
      set: [[61,1]] },
    // 41
    { hint: "(27 steps: pairs that share a room)\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold E4 also holds F4: they share a room.\nEvery room that can hold F4 also holds G4: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[66,1]] },
    // 42
    { hint: "(27 steps: pairs that share a room)\nEvery room that can hold G6 also holds G7: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold F4 also holds G4: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nNo room that follows the rules can hold both F4 and F5: a wall goes between them.",
      set: [[68,1]] },
    // 43
    { hint: "(28 steps: pairs that share a room)\nEvery room that can hold A6 also holds A7: they share a room.\nEvery room that can hold G6 also holds G7: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nNo room that follows the rules can hold both C5 and C6: a wall goes between them.",
      set: [[72,1]] },
    // 44
    { hint: "(29 steps: pairs that share a room)\nEvery room that can hold C6 also holds C7: they share a room.\nEvery room that can hold G6 also holds G7: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nNo room that follows the rules can hold both D5 and D6: a wall goes between them.",
      set: [[73,1]] },
    // 45
    { hint: "(30 steps: pairs that share a room)\nEvery room that can hold C6 also holds C7: they share a room.\nEvery room that can hold D6 also holds D7: they share a room.\nEvery room that can hold G6 also holds G7: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nNo room that follows the rules can hold both G5 and G6: a wall goes between them.",
      set: [[76,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
