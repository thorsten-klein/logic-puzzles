// Yokibunkatsu, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('yokibunkatsu', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoieW9raWJ1bmthdHN1IiwiZCI6eyJyIjo4LCJjIjo4LCJnIjoiMCwwLDAsMCwwLDAsMCwwLDAsMSwxLDAsMCwwLDEsMCwwLDAsMCwwLDAsMCwxLDAsMCwwLDEsMCwwLDAsMCwwLDAsMCwwLDAsMCwxLDAsMCwwLDAsMSwxLDAsMCwwLDAsMCwxLDAsMSwwLDEsMCwwLDAsMCwwLDAsMCwwLDEsMCIsIngiOiIxMDAwMDAwMDEwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAxMDAwMDAwMDAwMDAwMDAwMTAwIn19',
  steps: [
    // 1
    { hint: "No room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[8,1]] },
    // 2
    { hint: "No room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[10,1]] },
    // 3
    { hint: "No room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[11,1]] },
    // 4
    { hint: "Every room that can hold A3 also holds B3: they share a room.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[21,1]] },
    // 5
    { hint: "Every room that can hold A3 also holds B3: they share a room.\nNo room that follows the rules can hold both G5 and H5: a wall goes between them.",
      set: [[34,1]] },
    // 6
    { hint: "Every room that can hold A3 also holds B3: they share a room.\nNo room that follows the rules can hold both C6 and D6: a wall goes between them.",
      set: [[37,1]] },
    // 7
    { hint: "Every room that can hold A3 also holds B3: they share a room.\nNo room that follows the rules can hold both G6 and H6: a wall goes between them.",
      set: [[41,1]] },
    // 8
    { hint: "Every room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nNo room that follows the rules can hold both G7 and H7: a wall goes between them.",
      set: [[48,1]] },
    // 9
    { hint: "Every room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold G8 also holds H8: they share a room.\nNo room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[60,1]] },
    // 10
    { hint: "Every room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold G8 also holds H8: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nNo room that follows the rules can hold both G2 and G3: a wall goes between them.",
      set: [[70,1]] },
    // 11
    { hint: "Every room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold G8 also holds H8: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[72,1]] },
    // 12
    { hint: "Every room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold G8 also holds H8: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nNo room that follows the rules can hold both D6 and D7: a wall goes between them.",
      set: [[99,1]] },
    // 13
    { hint: "Every room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold G8 also holds H8: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nNo room that follows the rules can hold both G7 and G8: a wall goes between them.",
      set: [[110,1]] },
    // 14
    { hint: "Every room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold G8 also holds H8: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold H7 also holds H8: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nNo room that follows the rules can hold both F1 and G1: a wall goes between them.",
      set: [[5,1]] },
    // 15
    { hint: "Every room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold G8 also holds H8: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold H7 also holds H8: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nNo room that follows the rules can hold both G1 and H1: a wall goes between them.",
      set: [[6,1]] },
    // 16
    { hint: "Every room that can hold A3 also holds B3: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold G8 also holds H8: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold H7 also holds H8: they share a room.\nNo room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 17
    { hint: "(5 steps: pairs that share a room)\nEvery room that can hold C1 also holds C2: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold H7 also holds H8: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[9,1]] },
    // 18
    { hint: "(7 steps: pairs that share a room)\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold H7 also holds H8: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nNo room that follows the rules can hold both G2 and H2: a wall goes between them.",
      set: [[13,1]] },
    // 19
    { hint: "(10 steps: pairs that share a room)\nEvery room that can hold E2 also holds E3: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold H2 also holds H3: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold H7 also holds H8: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[16,1]] },
    // 20
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[17,1]] },
    // 21
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nNo room that follows the rules can hold both E3 and F3: a wall goes between them.",
      set: [[18,1]] },
    // 22
    { hint: "(12 steps: pairs that share a room)\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold H2 also holds H3: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold H7 also holds H8: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nNo room that follows the rules can hold both F3 and G3: a wall goes between them.",
      set: [[19,1]] },
    // 23
    { hint: "(14 steps: pairs that share a room)\nEvery room that can hold H2 also holds H3: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold F3 also holds F4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold H7 also holds H8: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold G3 also holds H3: they share a room.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[22,1]] },
    // 24
    { hint: "(16 steps: pairs that share a room)\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold F3 also holds F4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold B4 also holds B5: they share a room.\nEvery room that can hold H7 also holds H8: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold G3 also holds H3: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[24,1]] },
    // 25
    { hint: "(16 steps: pairs that share a room)\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold F3 also holds F4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold B4 also holds B5: they share a room.\nEvery room that can hold H7 also holds H8: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold G3 also holds H3: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nNo room that follows the rules can hold both E4 and F4: a wall goes between them.",
      set: [[25,1]] },
    // 26
    { hint: "(17 steps: pairs that share a room)\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold F3 also holds F4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold B4 also holds B5: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold H7 also holds H8: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nNo room that follows the rules can hold both F4 and G4: a wall goes between them.",
      set: [[26,1]] },
    // 27
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold G3 also holds H3: they share a room.\nNo room that follows the rules can hold both G4 and H4: a wall goes between them.",
      set: [[27,1]] },
    // 28
    { hint: "(17 steps: pairs that share a room)\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold F3 also holds F4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold B4 also holds B5: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold H7 also holds H8: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[28,1]] },
    // 29
    { hint: "(18 steps: pairs that share a room)\nEvery room that can hold F3 also holds F4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold B4 also holds B5: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold A5 also holds A6: they share a room.\nEvery room that can hold H7 also holds H8: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[29,1]] },
    // 30
    { hint: "(20 steps: pairs that share a room)\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold B4 also holds B5: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold A5 also holds A6: they share a room.\nEvery room that can hold B5 also holds B6: they share a room.\nEvery room that can hold H7 also holds H8: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[30,1]] },
    // 31
    { hint: "Every room that can hold C1 also holds D1: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold A3 also holds B3: they share a room.\nEvery room that can hold G3 also holds H3: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[31,1]] },
    // 32
    { hint: "(17 steps: pairs that share a room)\nEvery room that can hold H2 also holds H3: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold F3 also holds F4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold B4 also holds B5: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold A5 also holds A6: they share a room.\nEvery room that can hold B5 also holds B6: they share a room.\nNo room that follows the rules can hold both C5 and C6: a wall goes between them.",
      set: [[90,1]] },
    // 33
    { hint: "(21 steps: pairs that share a room)\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold B4 also holds B5: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold A5 also holds A6: they share a room.\nEvery room that can hold B5 also holds B6: they share a room.\nEvery room that can hold H7 also holds H8: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nNo room that follows the rules can hold both F5 and G5: a wall goes between them.",
      set: [[33,1]] },
    // 34
    { hint: "(23 steps: pairs that share a room)\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold A5 also holds A6: they share a room.\nEvery room that can hold B5 also holds B6: they share a room.\nEvery room that can hold G5 also holds G6: they share a room.\nEvery room that can hold G6 also holds G7: they share a room.\nEvery room that can hold H7 also holds H8: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nNo room that follows the rules can hold both A6 and B6: a wall goes between them.",
      set: [[35,1]] },
    // 35
    { hint: "(25 steps: pairs that share a room)\nEvery room that can hold B5 also holds B6: they share a room.\nEvery room that can hold G5 also holds G6: they share a room.\nEvery room that can hold A6 also holds A7: they share a room.\nEvery room that can hold G6 also holds G7: they share a room.\nEvery room that can hold H7 also holds H8: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nNo room that follows the rules can hold both B7 and C7: a wall goes between them.",
      set: [[43,1]] },
    // 36
    { hint: "(25 steps: pairs that share a room)\nEvery room that can hold B5 also holds B6: they share a room.\nEvery room that can hold G5 also holds G6: they share a room.\nEvery room that can hold A6 also holds A7: they share a room.\nEvery room that can hold G6 also holds G7: they share a room.\nEvery room that can hold H7 also holds H8: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nNo room that follows the rules can hold both C7 and D7: a wall goes between them.",
      set: [[44,1]] },
    // 37
    { hint: "(20 steps: pairs that share a room)\nEvery room that can hold F3 also holds F4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold B4 also holds B5: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold A5 also holds A6: they share a room.\nEvery room that can hold B5 also holds B6: they share a room.\nEvery room that can hold G5 also holds G6: they share a room.\nEvery room that can hold A6 also holds A7: they share a room.\nEvery room that can hold G6 also holds G7: they share a room.\nNo room that follows the rules can hold both C7 and C8: a wall goes between them.",
      set: [[106,1]] },
    // 38
    { hint: "(25 steps: pairs that share a room)\nEvery room that can hold B5 also holds B6: they share a room.\nEvery room that can hold G5 also holds G6: they share a room.\nEvery room that can hold A6 also holds A7: they share a room.\nEvery room that can hold G6 also holds G7: they share a room.\nEvery room that can hold H7 also holds H8: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nNo room that follows the rules can hold both D7 and E7: a wall goes between them.",
      set: [[45,1]] },
    // 39
    { hint: "(26 steps: pairs that share a room)\nEvery room that can hold G5 also holds G6: they share a room.\nEvery room that can hold A6 also holds A7: they share a room.\nEvery room that can hold G6 also holds G7: they share a room.\nEvery room that can hold D7 also holds D8: they share a room.\nEvery room that can hold H7 also holds H8: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nNo room that follows the rules can hold both E7 and F7: a wall goes between them.",
      set: [[46,1]] },
    // 40
    { hint: "(30 steps: pairs that share a room)\nEvery room that can hold D7 also holds D8: they share a room.\nEvery room that can hold H7 also holds H8: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold A8 also holds B8: they share a room.\nEvery room that can hold B8 also holds C8: they share a room.\nEvery room that can hold C8 also holds D8: they share a room.\nNo room that follows the rules can hold both D8 and E8: a wall goes between them.",
      set: [[52,1]] },
    // 41
    { hint: "(30 steps: pairs that share a room)\nEvery room that can hold D7 also holds D8: they share a room.\nEvery room that can hold H7 also holds H8: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold A8 also holds B8: they share a room.\nEvery room that can hold B8 also holds C8: they share a room.\nEvery room that can hold C8 also holds D8: they share a room.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[59,1]] },
    // 42
    { hint: "(30 steps: pairs that share a room)\nEvery room that can hold D7 also holds D8: they share a room.\nEvery room that can hold H7 also holds H8: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold A8 also holds B8: they share a room.\nEvery room that can hold B8 also holds C8: they share a room.\nEvery room that can hold C8 also holds D8: they share a room.\nNo room that follows the rules can hold both F1 and F2: a wall goes between them.",
      set: [[61,1]] },
    // 43
    { hint: "(30 steps: pairs that share a room)\nEvery room that can hold D7 also holds D8: they share a room.\nEvery room that can hold H7 also holds H8: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold A8 also holds B8: they share a room.\nEvery room that can hold B8 also holds C8: they share a room.\nEvery room that can hold C8 also holds D8: they share a room.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[66,1]] },
    // 44
    { hint: "(30 steps: pairs that share a room)\nEvery room that can hold G6 also holds G7: they share a room.\nEvery room that can hold D7 also holds D8: they share a room.\nEvery room that can hold H7 also holds H8: they share a room.\nEvery room that can hold B3 also holds C3: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold A8 also holds B8: they share a room.\nEvery room that can hold B8 also holds C8: they share a room.\nEvery room that can hold C8 also holds D8: they share a room.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[73,1]] },
    // 45
    { hint: "(31 steps: pairs that share a room)\nEvery room that can hold C6 also holds C7: they share a room.\nEvery room that can hold G6 also holds G7: they share a room.\nEvery room that can hold D7 also holds D8: they share a room.\nEvery room that can hold H7 also holds H8: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold A8 also holds B8: they share a room.\nEvery room that can hold B8 also holds C8: they share a room.\nEvery room that can hold C8 also holds D8: they share a room.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[74,1]] },
    // 46
    { hint: "(31 steps: pairs that share a room)\nEvery room that can hold C6 also holds C7: they share a room.\nEvery room that can hold G6 also holds G7: they share a room.\nEvery room that can hold D7 also holds D8: they share a room.\nEvery room that can hold H7 also holds H8: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold A8 also holds B8: they share a room.\nEvery room that can hold B8 also holds C8: they share a room.\nEvery room that can hold C8 also holds D8: they share a room.\nNo room that follows the rules can hold both G3 and G4: a wall goes between them.",
      set: [[78,1]] },
    // 47
    { hint: "(34 steps: pairs that share a room)\nEvery room that can hold G6 also holds G7: they share a room.\nEvery room that can hold D7 also holds D8: they share a room.\nEvery room that can hold H7 also holds H8: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold A8 also holds B8: they share a room.\nEvery room that can hold B8 also holds C8: they share a room.\nEvery room that can hold C8 also holds D8: they share a room.\nEvery room that can hold C4 also holds C5: they share a room.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[83,1]] },
    // 48
    { hint: "(35 steps: pairs that share a room)\nEvery room that can hold C6 also holds C7: they share a room.\nEvery room that can hold G6 also holds G7: they share a room.\nEvery room that can hold D7 also holds D8: they share a room.\nEvery room that can hold H7 also holds H8: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold A8 also holds B8: they share a room.\nEvery room that can hold B8 also holds C8: they share a room.\nEvery room that can hold C8 also holds D8: they share a room.\nNo room that follows the rules can hold both F4 and F5: a wall goes between them.",
      set: [[85,1]] },
    // 49
    { hint: "(35 steps: pairs that share a room)\nEvery room that can hold C6 also holds C7: they share a room.\nEvery room that can hold G6 also holds G7: they share a room.\nEvery room that can hold D7 also holds D8: they share a room.\nEvery room that can hold H7 also holds H8: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold A8 also holds B8: they share a room.\nEvery room that can hold B8 also holds C8: they share a room.\nEvery room that can hold C8 also holds D8: they share a room.\nNo room that follows the rules can hold both H4 and H5: a wall goes between them.",
      set: [[87,1]] },
    // 50
    { hint: "(37 steps: pairs that share a room)\nEvery room that can hold G6 also holds G7: they share a room.\nEvery room that can hold H6 also holds H7: they share a room.\nEvery room that can hold D7 also holds D8: they share a room.\nEvery room that can hold H7 also holds H8: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold A8 also holds B8: they share a room.\nEvery room that can hold B8 also holds C8: they share a room.\nEvery room that can hold C8 also holds D8: they share a room.\nNo room that follows the rules can hold both E5 and E6: a wall goes between them.",
      set: [[92,1]] },
    // 51
    { hint: "(39 steps: pairs that share a room)\nEvery room that can hold G6 also holds G7: they share a room.\nEvery room that can hold H6 also holds H7: they share a room.\nEvery room that can hold D7 also holds D8: they share a room.\nEvery room that can hold E7 also holds E8: they share a room.\nEvery room that can hold H7 also holds H8: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold A8 also holds B8: they share a room.\nEvery room that can hold B8 also holds C8: they share a room.\nEvery room that can hold C8 also holds D8: they share a room.\nNo room that follows the rules can hold both B6 and B7: a wall goes between them.",
      set: [[97,1]] },
    // 52
    { hint: "(39 steps: pairs that share a room)\nEvery room that can hold E6 also holds E7: they share a room.\nEvery room that can hold G6 also holds G7: they share a room.\nEvery room that can hold H6 also holds H7: they share a room.\nEvery room that can hold D7 also holds D8: they share a room.\nEvery room that can hold E7 also holds E8: they share a room.\nEvery room that can hold H7 also holds H8: they share a room.\nEvery room that can hold A8 also holds B8: they share a room.\nEvery room that can hold B8 also holds C8: they share a room.\nEvery room that can hold C8 also holds D8: they share a room.\nNo room that follows the rules can hold both A7 and A8: a wall goes between them.",
      set: [[104,1]] },
    // 53
    { hint: "(39 steps: pairs that share a room)\nEvery room that can hold C6 also holds C7: they share a room.\nEvery room that can hold E6 also holds E7: they share a room.\nEvery room that can hold G6 also holds G7: they share a room.\nEvery room that can hold H6 also holds H7: they share a room.\nEvery room that can hold D7 also holds D8: they share a room.\nEvery room that can hold E7 also holds E8: they share a room.\nEvery room that can hold H7 also holds H8: they share a room.\nEvery room that can hold B8 also holds C8: they share a room.\nEvery room that can hold C8 also holds D8: they share a room.\nNo room that follows the rules can hold both B7 and B8: a wall goes between them.",
      set: [[105,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
