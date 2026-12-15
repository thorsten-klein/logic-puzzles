// Sashikazune, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('sashikazune', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoic2FzaGlrYXp1bmUiLCJkIjp7InIiOjcsImMiOjcsImciOiI0LDIsMCwwLDIsMCwwLDMsMCwyLDIsMCwwLDEsMCwwLDAsMyw0LDAsMiwwLDAsMyw0LDMsMCwwLDIsMywwLDAsMiwwLDIsMSwyLDAsMCwyLDAsMiwwLDIsMCwyLDAsMCwwIn19',
  steps: [
    // 1
    { hint: "No room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 2
    { hint: "No room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[6,1]] },
    // 3
    { hint: "No room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[8,1]] },
    // 4
    { hint: "Every room that can hold E4 also holds F4: they share a room.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[24,1]] },
    // 5
    { hint: "Every room that can hold E4 also holds F4: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold B7 also holds C7: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[53,1]] },
    // 6
    { hint: "Every room that can hold E4 also holds F4: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold B7 also holds C7: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[60,1]] },
    // 7
    { hint: "Every room that can hold E4 also holds F4: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold B7 also holds C7: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[67,1]] },
    // 8
    { hint: "Every room that can hold E4 also holds F4: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold B7 also holds C7: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nNo room that follows the rules can hold both B5 and B6: a wall goes between them.",
      set: [[71,1]] },
    // 9
    { hint: "Every room that can hold E4 also holds F4: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold B7 also holds C7: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nNo room that follows the rules can hold both E5 and E6: a wall goes between them.",
      set: [[74,1]] },
    // 10
    { hint: "Every room that can hold E4 also holds F4: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold B7 also holds C7: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nNo room that follows the rules can hold both G5 and G6: a wall goes between them.",
      set: [[76,1]] },
    // 11
    { hint: "Every room that can hold E4 also holds F4: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold B7 also holds C7: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nNo room that follows the rules can hold both B6 and B7: a wall goes between them.",
      set: [[78,1]] },
    // 12
    { hint: "Every room that can hold E4 also holds F4: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold B7 also holds C7: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 13
    { hint: "Every room that can hold D1 also holds E1: they share a room.\nEvery room that can hold E4 also holds F4: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold B7 also holds C7: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[59,1]] },
    // 14
    { hint: "Every room that can hold D1 also holds E1: they share a room.\nEvery room that can hold E4 also holds F4: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold B7 also holds C7: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[66,1]] },
    // 15
    { hint: "Every room that can hold D1 also holds E1: they share a room.\nEvery room that can hold E4 also holds F4: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold B7 also holds C7: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[7,1]] },
    // 16
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold E4 also holds F4: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold B7 also holds C7: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[43,1]] },
    // 17
    { hint: "(1 steps: pairs that share a room)\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold E4 also holds F4: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold B7 also holds C7: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[9,1]] },
    // 18
    { hint: "(3 steps: pairs that share a room)\nEvery room that can hold E4 also holds F4: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold B7 also holds C7: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[12,1]] },
    // 19
    { hint: "(8 steps: pairs that share a room)\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nNo room that follows the rules can hold both F3 and G3: a wall goes between them.",
      set: [[17,1]] },
    // 20
    { hint: "(10 steps: pairs that share a room)\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[20,1]] },
    // 21
    { hint: "(14 steps: pairs that share a room)\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold F4 also holds G4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[27,1]] },
    // 22
    { hint: "(16 steps: pairs that share a room)\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold F4 also holds G4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nNo room that follows the rules can hold both F5 and G5: a wall goes between them.",
      set: [[29,1]] },
    // 23
    { hint: "(16 steps: pairs that share a room)\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold F4 also holds G4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nNo room that follows the rules can hold both B6 and C6: a wall goes between them.",
      set: [[31,1]] },
    // 24
    { hint: "(16 steps: pairs that share a room)\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold F4 also holds G4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nNo room that follows the rules can hold both C6 and D6: a wall goes between them.",
      set: [[32,1]] },
    // 25
    { hint: "(4 steps: pairs that share a room)\nEvery room that can hold E4 also holds F4: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold B7 also holds C7: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[58,1]] },
    // 26
    { hint: "(4 steps: pairs that share a room)\nEvery room that can hold E4 also holds F4: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold B7 also holds C7: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[65,1]] },
    // 27
    { hint: "(16 steps: pairs that share a room)\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold F4 also holds G4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nNo room that follows the rules can hold both D6 and E6: a wall goes between them.",
      set: [[33,1]] },
    // 28
    { hint: "(4 steps: pairs that share a room)\nEvery room that can hold E4 also holds F4: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold B7 also holds C7: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nNo room that follows the rules can hold both D6 and D7: a wall goes between them.",
      set: [[80,1]] },
    // 29
    { hint: "(16 steps: pairs that share a room)\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold F4 also holds G4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nNo room that follows the rules can hold both E6 and F6: a wall goes between them.",
      set: [[34,1]] },
    // 30
    { hint: "(17 steps: pairs that share a room)\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold F4 also holds G4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nNo room that follows the rules can hold both F6 and G6: a wall goes between them.",
      set: [[35,1]] },
    // 31
    { hint: "(19 steps: pairs that share a room)\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold F4 also holds G4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nNo room that follows the rules can hold both C7 and D7: a wall goes between them.",
      set: [[38,1]] },
    // 32
    { hint: "(20 steps: pairs that share a room)\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold F4 also holds G4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nNo room that follows the rules can hold both E7 and F7: a wall goes between them.",
      set: [[40,1]] },
    // 33
    { hint: "(22 steps: pairs that share a room)\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold F4 also holds G4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nNo room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[46,1]] },
    // 34
    { hint: "(22 steps: pairs that share a room)\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold F4 also holds G4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nNo room that follows the rules can hold both F1 and F2: a wall goes between them.",
      set: [[47,1]] },
    // 35
    { hint: "(22 steps: pairs that share a room)\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold F4 also holds G4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nNo room that follows the rules can hold both G1 and G2: a wall goes between them.",
      set: [[48,1]] },
    // 36
    { hint: "(23 steps: pairs that share a room)\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold F4 also holds G4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[51,1]] },
    // 37
    { hint: "(23 steps: pairs that share a room)\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold F4 also holds G4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[52,1]] },
    // 38
    { hint: "(23 steps: pairs that share a room)\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold F4 also holds G4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nNo room that follows the rules can hold both F2 and F3: a wall goes between them.",
      set: [[54,1]] },
    // 39
    { hint: "(23 steps: pairs that share a room)\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold F4 also holds G4: they share a room.\nEvery room that can hold B5 also holds C5: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[57,1]] },
    // 40
    { hint: "(10 steps: pairs that share a room)\nEvery room that can hold B7 also holds C7: they share a room.\nEvery room that can hold D7 also holds E7: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold A2 also holds A3: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[64,1]] },
    // 41
    { hint: "(23 steps: pairs that share a room)\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold F4 also holds G4: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nNo room that follows the rules can hold both F3 and F4: a wall goes between them.",
      set: [[61,1]] },
    // 42
    { hint: "(23 steps: pairs that share a room)\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold F4 also holds G4: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nNo room that follows the rules can hold both G3 and G4: a wall goes between them.",
      set: [[62,1]] },
    // 43
    { hint: "(23 steps: pairs that share a room)\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold F4 also holds G4: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nNo room that follows the rules can hold both A4 and A5: a wall goes between them.",
      set: [[63,1]] },
    // 44
    { hint: "(24 steps: pairs that share a room)\nEvery room that can hold F1 also holds G1: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold F4 also holds G4: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nNo room that follows the rules can hold both F4 and F5: a wall goes between them.",
      set: [[68,1]] },
    // 45
    { hint: "(26 steps: pairs that share a room)\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold F1 also holds G1: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nNo room that follows the rules can hold both C5 and C6: a wall goes between them.",
      set: [[72,1]] },
    // 46
    { hint: "(28 steps: pairs that share a room)\nEvery room that can hold G6 also holds G7: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold F1 also holds G1: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nNo room that follows the rules can hold both A6 and A7: a wall goes between them.",
      set: [[77,1]] },
    // 47
    { hint: "(28 steps: pairs that share a room)\nEvery room that can hold E6 also holds E7: they share a room.\nEvery room that can hold G6 also holds G7: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold F1 also holds G1: they share a room.\nEvery room that can hold C3 also holds D3: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nNo room that follows the rules can hold both F6 and F7: a wall goes between them.",
      set: [[82,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
