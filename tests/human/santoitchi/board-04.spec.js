// Santoitchi, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('santoitchi', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoic2FudG9pdGNoaSIsImQiOnsiciI6NywiYyI6NywiZyI6IjAsMCwwLDAsMCwwLDAsMCwyLDEsMiwxLDAsMSwwLDAsMCwwLDAsMCwxLDAsMiwwLDMsMCwwLDAsMCwwLDAsMywwLDIsMCwwLDIsMiwwLDIsMiwwLDAsMSwwLDAsMCwwLDAifX0',
  steps: [
    // 1
    { hint: "No room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[7,1]] },
    // 2
    { hint: "No room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[8,1]] },
    // 3
    { hint: "No room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[9,1]] },
    // 4
    { hint: "No room that follows the rules can hold both B6 and C6: a wall goes between them.",
      set: [[31,1]] },
    // 5
    { hint: "No room that follows the rules can hold both E6 and F6: a wall goes between them.",
      set: [[34,1]] },
    // 6
    { hint: "No room that follows the rules can hold both G2 and G3: a wall goes between them.",
      set: [[55,1]] },
    // 7
    { hint: "No room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[66,1]] },
    // 8
    { hint: "No room that follows the rules can hold both F5 and F6: a wall goes between them.",
      set: [[75,1]] },
    // 9
    { hint: "No room that follows the rules can hold both B6 and B7: a wall goes between them.",
      set: [[78,1]] },
    // 10
    { hint: "No room that follows the rules can hold both F1 and F2: a wall goes between them.",
      set: [[47,1]] },
    // 11
    { hint: "From the walls so far:\nEvery room that can hold G1 also holds G2: they share a room.\nSuppose A1 and B1 share a room. Then:\nNo room that follows the rules can hold both B1 and C1: a wall goes between them.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.\nEvery room that can hold B1 also holds B2: they share a room.\nNow D2 has no room left that follows the rules.\nSo a wall goes between A1 and B1.",
      set: [[0,1]] },
    // 12
    { hint: "From the walls so far:\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nSuppose B4 and C4 share a room. Then:\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.\nNo room that follows the rules can hold both A4 and A5: a wall goes between them.\nNow A3 has no room left that follows the rules.\nSo a wall goes between B4 and C4.",
      set: [[19,1]] },
    // 13
    { hint: "Every room that can hold A2 also holds B2: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[49,1]] },
    // 14
    { hint: "From the walls so far:\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nSuppose A4 and A5 share a room. Then:\nEvery room that can hold A4 also holds B4: they share a room.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.\nNo room that follows the rules can hold both A5 and A6: a wall goes between them.\nNow A1 has no room left that follows the rules.\nSo a wall goes between A4 and A5.",
      set: [[63,1]] },
    // 15
    { hint: "Every room that can hold A2 also holds B2: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[50,1]] },
    // 16
    { hint: "From the walls so far:\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nSuppose B4 and B5 share a room. Then:\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.\nNo room that follows the rules can hold both B5 and B6: a wall goes between them.\nNow A1 has no room left that follows the rules.\nSo a wall goes between B4 and B5.",
      set: [[64,1]] },
    // 17
    { hint: "From the walls so far:\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nSuppose B1 and B2 share a room. Then:\nNo room that follows the rules can hold both B1 and C1: a wall goes between them.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.\nEvery room that can hold A3 also holds B3: they share a room.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.\nEvery room that can hold B3 also holds B4: they share a room.\n(16 more steps of the same kind)\nNow D1 has no room left that follows the rules.\nSo a wall goes between B1 and B2.",
      set: [[43,1]] },
    // 18
    { hint: "From the walls so far:\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nSuppose E4 and F4 share a room. Then:\nNo room that follows the rules can hold both F4 and G4: a wall goes between them.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.\nNo room that follows the rules can hold both F3 and F4: a wall goes between them.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.\nEvery room that can hold F3 also holds G3: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.\nEvery room that can hold D1 also holds D2: they share a room.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.\nNo room that follows the rules can hold both B1 and C1: a wall goes between them.\nEvery room that can hold C1 also holds D1: they share a room.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.\n(8 more steps of the same kind)\nNow F2 has no room left that follows the rules.\nSo a wall goes between E4 and F4.",
      set: [[22,1]] },
    // 19
    { hint: "From the walls so far:\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nSuppose E3 and F3 share a room. Then:\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.\nNo room that follows the rules can hold both F2 and F3: a wall goes between them.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.\nNo room that follows the rules can hold both F3 and F4: a wall goes between them.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.\nEvery room that can hold F3 also holds G3: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold F4 also holds G4: they share a room.\nNo room that follows the rules can hold both E5 and F5: a wall goes between them.\nNo room that follows the rules can hold both F5 and G5: a wall goes between them.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\n(7 more steps of the same kind)\nNow D4 has no room left that follows the rules.\nSo a wall goes between E3 and F3.",
      set: [[16,1]] },
    // 20
    { hint: "From the walls so far:\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nSuppose B3 and C3 share a room. Then:\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.\nNo room that follows the rules can hold both B1 and C1: a wall goes between them.\nEvery room that can hold C1 also holds D1: they share a room.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.\nEvery room that can hold A7 also holds B7: they share a room.\n(10 more steps of the same kind)\nNow D5 has no room left that follows the rules.\nSo a wall goes between B3 and C3.",
      set: [[13,1]] },
    // 21
    { hint: "From the walls so far:\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nSuppose F2 and G2 share a room. Then:\nNo room that follows the rules can hold both F1 and G1: a wall goes between them.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.\nNo room that follows the rules can hold both F2 and F3: a wall goes between them.\nNow E3 has no room left that follows the rules.\nSo a wall goes between F2 and G2.",
      set: [[11,1]] },
    // 22
    { hint: "No room that follows the rules can hold both E1 and F1: a wall goes between them.",
      set: [[4,1]] },
    // 23
    { hint: "From the walls so far:\nEvery room that can hold F1 also holds G1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nSuppose E4 and E5 share a room. Then:\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.\nNow D4 has no room left that follows the rules.\nSo a wall goes between E4 and E5.",
      set: [[67,1]] },
    // 24
    { hint: "From the walls so far:\nEvery room that can hold F1 also holds G1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nSuppose B5 and C5 share a room. Then:\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.\nNow D5 has no room left that follows the rules.\nSo a wall goes between B5 and C5.",
      set: [[25,1]] },
    // 25
    { hint: "Every room that can hold F1 also holds G1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[59,1]] },
    // 26
    { hint: "Every room that can hold F1 also holds G1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nNo room that follows the rules can hold both D6 and D7: a wall goes between them.",
      set: [[80,1]] },
    // 27
    { hint: "From the walls so far:\nEvery room that can hold F1 also holds G1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nSuppose D7 and E7 share a room. Then:\nNo room that follows the rules can hold both C7 and D7: a wall goes between them.\nNo room that follows the rules can hold both E7 and F7: a wall goes between them.\nNow D6 has no room left that follows the rules.\nSo a wall goes between D7 and E7.",
      set: [[39,1]] },
    // 28
    { hint: "Every room that can hold F1 also holds G1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nNo room that follows the rules can hold both A6 and B6: a wall goes between them.",
      set: [[30,1]] },
    // 29
    { hint: "No room that follows the rules can hold both A5 and A6: a wall goes between them.",
      set: [[70,1]] },
    // 30
    { hint: "Every room that can hold F1 also holds G1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nNo room that follows the rules can hold both B7 and C7: a wall goes between them.",
      set: [[37,1]] },
    // 31
    { hint: "From the walls so far:\nEvery room that can hold F1 also holds G1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\n(4 more pairs that share a room)\nSuppose F7 and G7 share a room. Then:\nNo room that follows the rules can hold both E7 and F7: a wall goes between them.\nNo room that follows the rules can hold both G6 and G7: a wall goes between them.\nNow E3 has no room left that follows the rules.\nSo a wall goes between F7 and G7.",
      set: [[41,1]] },
    // 32
    { hint: "From the walls so far:\nEvery room that can hold F1 also holds G1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\n(5 more pairs that share a room)\nSuppose A3 and B3 share a room. Then:\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.\nEvery room that can hold B3 also holds B4: they share a room.\nNow C4 has no room left that follows the rules.\nSo a wall goes between A3 and B3.",
      set: [[12,1]] },
    // 33
    { hint: "(2 steps: pairs that share a room)\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nEvery room that can hold B5 also holds B6: they share a room.\nEvery room that can hold A6 also holds A7: they share a room.\nEvery room that can hold C6 also holds C7: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nNo room that follows the rules can hold both E5 and F5: a wall goes between them.",
      set: [[28,1]] },
    // 34
    { hint: "Every room that can hold F1 also holds G1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nNo room that follows the rules can hold both D6 and E6: a wall goes between them.",
      set: [[33,1]] },
    // 35
    { hint: "(2 steps: pairs that share a room)\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold F6 also holds G6: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold E7 also holds F7: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[65,1]] },
    // 36
    { hint: "(3 steps: pairs that share a room)\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold F6 also holds G6: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold E7 also holds F7: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nEvery room that can hold B5 also holds B6: they share a room.\nNo room that follows the rules can hold both E5 and E6: a wall goes between them.",
      set: [[74,1]] },
    // 37
    { hint: "Every room that can hold E6 also holds E7: they share a room.\nEvery room that can hold F1 also holds G1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold F4 also holds G4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nNo room that follows the rules can hold both F5 and G5: a wall goes between them.",
      set: [[29,1]] },
    // 38
    { hint: "(5 steps: pairs that share a room)\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold F4 also holds G4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold F6 also holds G6: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold E7 also holds F7: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[60,1]] },
    // 39
    { hint: "Every room that can hold E6 also holds E7: they share a room.\nEvery room that can hold F1 also holds G1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[10,1]] },
    // 40
    { hint: "Every room that can hold E6 also holds E7: they share a room.\nEvery room that can hold F1 also holds G1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold F3 also holds G3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[21,1]] },
    // 41
    { hint: "Every room that can hold E6 also holds E7: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 42
    { hint: "Every room that can hold E6 also holds E7: they share a room.\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold F1 also holds G1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[14,1]] },
    // 43
    { hint: "(8 steps: pairs that share a room)\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold F4 also holds G4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold F6 also holds G6: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold E7 also holds F7: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[45,1]] },
    // 44
    { hint: "(11 steps: pairs that share a room)\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold F6 also holds G6: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold E7 also holds F7: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[51,1]] },
    // 45
    { hint: "(11 steps: pairs that share a room)\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nEvery room that can hold F6 also holds G6: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold E7 also holds F7: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[53,1]] },
    // 46
    { hint: "(13 steps: pairs that share a room)\nEvery room that can hold F6 also holds G6: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold E7 also holds F7: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold C3 also holds C4: they share a room.\nNo room that follows the rules can hold both F3 and F4: a wall goes between them.",
      set: [[61,1]] },
    // 47
    { hint: "(4 steps: pairs that share a room)\nEvery room that can hold F1 also holds G1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold F3 also holds G3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold F4 also holds G4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold D5 also holds E5: they share a room.\nNo room that follows the rules can hold both C6 and D6: a wall goes between them.",
      set: [[32,1]] },
    // 48
    { hint: "(14 steps: pairs that share a room)\nEvery room that can hold F6 also holds G6: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold E7 also holds F7: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold C3 also holds C4: they share a room.\nNo room that follows the rules can hold both G3 and G4: a wall goes between them.",
      set: [[62,1]] },
    // 49
    { hint: "Every room that can hold D2 also holds D3: they share a room.\nNo room that follows the rules can hold both G4 and G5: a wall goes between them.",
      set: [[69,1]] },
    // 50
    { hint: "(18 steps: pairs that share a room)\nEvery room that can hold C1 also holds C2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold C3 also holds C4: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold B5 also holds B6: they share a room.\nEvery room that can hold G5 also holds G6: they share a room.\nEvery room that can hold A6 also holds A7: they share a room.\nNo room that follows the rules can hold both F6 and F7: a wall goes between them.",
      set: [[82,1]] },
    // 51
    { hint: "(18 steps: pairs that share a room)\nEvery room that can hold C1 also holds C2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold C3 also holds C4: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold B5 also holds B6: they share a room.\nEvery room that can hold G5 also holds G6: they share a room.\nEvery room that can hold A6 also holds A7: they share a room.\nNo room that follows the rules can hold both G6 and G7: a wall goes between them.",
      set: [[83,1]] },
    // 52
    { hint: "(5 steps: pairs that share a room)\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold F1 also holds G1: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold F3 also holds G3: they share a room.\nEvery room that can hold A4 also holds B4: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold F4 also holds G4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[26,1]] },
    // 53
    { hint: "(18 steps: pairs that share a room)\nEvery room that can hold E7 also holds F7: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold C3 also holds C4: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold B5 also holds B6: they share a room.\nNo room that follows the rules can hold both C5 and C6: a wall goes between them.",
      set: [[72,1]] },
    // 54
    { hint: "(15 steps: pairs that share a room)\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold A7 also holds B7: they share a room.\nEvery room that can hold C7 also holds D7: they share a room.\nEvery room that can hold E7 also holds F7: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold C1 also holds C2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[56,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
