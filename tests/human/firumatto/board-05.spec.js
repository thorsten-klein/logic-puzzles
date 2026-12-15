// Firumatto, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('firumatto', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiZmlydW1hdHRvIiwiZCI6eyJyIjo3LCJjIjo3LCJnIjoiMCw0LDAsMCwwLDAsMCwyLDAsMiwwLDAsMCwwLDQsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDIsMCwwLDAsMCwwLDAsMCwwLDAsMCw0LDAsMCwwLDQsMCwwLDAsMCwwLDAsMCJ9fQ',
  steps: [
    // 1
    { hint: "No room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[49,1]] },
    // 2
    { hint: "No room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 3
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nNo room that follows the rules can hold both E1 and F1: a wall goes between them.",
      set: [[4,1]] },
    // 4
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[6,1]] },
    // 5
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[7,1]] },
    // 6
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nNo room that follows the rules can hold both F6 and G6: a wall goes between them.",
      set: [[35,1]] },
    // 7
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nNo room that follows the rules can hold both F4 and G4: a wall goes between them.",
      set: [[23,1]] },
    // 8
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nNo room that follows the rules can hold both F5 and G5: a wall goes between them.",
      set: [[29,1]] },
    // 9
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[43,1]] },
    // 10
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[44,1]] },
    // 11
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[45,1]] },
    // 12
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nNo room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[46,1]] },
    // 13
    { hint: "From the walls so far:\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold G4 also holds G5: they share a room.\nEvery room that can hold G5 also holds G6: they share a room.\nSuppose D2 and E2 share a room. Then:\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.\nNow G3 has no room left that follows the rules.\nSo a wall goes between D2 and E2.",
      set: [[9,1]] },
    // 14
    { hint: "From the walls so far:\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold G4 also holds G5: they share a room.\nEvery room that can hold G5 also holds G6: they share a room.\nSuppose F3 and G3 share a room. Then:\nNo room that follows the rules can hold both F2 and F3: a wall goes between them.\nNo room that follows the rules can hold both G2 and G3: a wall goes between them.\nNo room that follows the rules can hold both F3 and F4: a wall goes between them.\nNo room that follows the rules can hold both G3 and G4: a wall goes between them.\nEvery room that can hold G6 also holds G7: they share a room.\nNow F1 has no room left that follows the rules.\nSo a wall goes between F3 and G3.",
      set: [[17,1]] },
    // 15
    { hint: "From the walls so far:\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold G4 also holds G5: they share a room.\nEvery room that can hold G5 also holds G6: they share a room.\nSuppose A6 and B6 share a room. Then:\nEvery room that can hold A3 also holds B3: they share a room.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.\nNo room that follows the rules can hold both A5 and A6: a wall goes between them.\nNo room that follows the rules can hold both B5 and B6: a wall goes between them.\nNo room that follows the rules can hold both A6 and A7: a wall goes between them.\nNo room that follows the rules can hold both B6 and B7: a wall goes between them.\nNow F6 has no room left that follows the rules.\nSo a wall goes between A6 and B6.",
      set: [[30,1]] },
    // 16
    { hint: "From the walls so far:\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold G4 also holds G5: they share a room.\nEvery room that can hold G5 also holds G6: they share a room.\nSuppose G2 and G3 share a room. Then:\nNo room that follows the rules can hold both F2 and G2: a wall goes between them.\nNo room that follows the rules can hold both G3 and G4: a wall goes between them.\nEvery room that can hold G6 also holds G7: they share a room.\nNo room that follows the rules can hold both F1 and G1: a wall goes between them.\nNo room that follows the rules can hold both F7 and G7: a wall goes between them.\nEvery room that can hold G1 also holds G2: they share a room.\nNo room that follows the rules can hold both F2 and F3: a wall goes between them.\nNo room that follows the rules can hold both F3 and F4: a wall goes between them.\nNow F1 has no room left that follows the rules.\nSo a wall goes between G2 and G3.",
      set: [[55,1]] },
    // 17
    { hint: "From the walls so far:\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold G4 also holds G5: they share a room.\nEvery room that can hold G5 also holds G6: they share a room.\nSuppose A6 and A7 share a room. Then:\nEvery room that can hold A3 also holds B3: they share a room.\nNo room that follows the rules can hold both A7 and B7: a wall goes between them.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.\nNow B1 has no room left that follows the rules.\nSo a wall goes between A6 and A7.",
      set: [[77,1]] },
    // 18
    { hint: "From the walls so far:\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold G4 also holds G5: they share a room.\nEvery room that can hold G5 also holds G6: they share a room.\nSuppose A3 and B3 share a room. Then:\nEvery room that can hold B3 also holds C3: they share a room.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.\nNow B1 has no room left that follows the rules.\nSo a wall goes between A3 and B3.",
      set: [[12,1]] },
    // 19
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[13,1]] },
    // 20
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[18,1]] },
    // 21
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[19,1]] },
    // 22
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[21,1]] },
    // 23
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[24,1]] },
    // 24
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[25,1]] },
    // 25
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[26,1]] },
    // 26
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nNo room that follows the rules can hold both B6 and C6: a wall goes between them.",
      set: [[31,1]] },
    // 27
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nNo room that follows the rules can hold both C6 and D6: a wall goes between them.",
      set: [[32,1]] },
    // 28
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[14,1]] },
    // 29
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[20,1]] },
    // 30
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[64,1]] },
    // 31
    { hint: "(4 steps: pairs that share a room)\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold C4 also holds C5: they share a room.\nEvery room that can hold G4 also holds G5: they share a room.\nEvery room that can hold A5 also holds A6: they share a room.\nEvery room that can hold C5 also holds C6: they share a room.\nEvery room that can hold G5 also holds G6: they share a room.\nNo room that follows the rules can hold both E3 and F3: a wall goes between them.",
      set: [[16,1]] },
    // 32
    { hint: "From the walls so far:\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\n(7 more pairs that share a room)\nSuppose D3 and E3 share a room. Then:\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.\nNow B1 has no room left that follows the rules.\nSo a wall goes between D3 and E3.",
      set: [[15,1]] },
    // 33
    { hint: "From the walls so far:\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\n(7 more pairs that share a room)\nSuppose E4 and F4 share a room. Then:\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.\nNo room that follows the rules can hold both F3 and F4: a wall goes between them.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.\nNo room that follows the rules can hold both F4 and F5: a wall goes between them.\nNow E2 has no room left that follows the rules.\nSo a wall goes between E4 and F4.",
      set: [[22,1]] },
    // 34
    { hint: "From the walls so far:\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\n(7 more pairs that share a room)\nSuppose D6 and E6 share a room. Then:\nNo room that follows the rules can hold both D5 and D6: a wall goes between them.\nNo room that follows the rules can hold both E5 and E6: a wall goes between them.\nNo room that follows the rules can hold both D6 and D7: a wall goes between them.\nNo room that follows the rules can hold both E6 and E7: a wall goes between them.\nNow E4 has no room left that follows the rules.\nSo a wall goes between D6 and E6.",
      set: [[33,1]] },
    // 35
    { hint: "From the walls so far:\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\n(7 more pairs that share a room)\nSuppose E6 and F6 share a room. Then:\nNo room that follows the rules can hold both E5 and E6: a wall goes between them.\nNo room that follows the rules can hold both F5 and F6: a wall goes between them.\nNo room that follows the rules can hold both E6 and E7: a wall goes between them.\nNo room that follows the rules can hold both F6 and F7: a wall goes between them.\nNow E2 has no room left that follows the rules.\nSo a wall goes between E6 and F6.",
      set: [[34,1]] },
    // 36
    { hint: "From the walls so far:\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\n(7 more pairs that share a room)\nSuppose F5 and F6 share a room. Then:\nNo room that follows the rules can hold both E5 and F5: a wall goes between them.\nNo room that follows the rules can hold both F4 and F5: a wall goes between them.\nEvery room that can hold F6 also holds F7: they share a room.\nNow D3 has no room left that follows the rules.\nSo a wall goes between F5 and F6.",
      set: [[75,1]] },
    // 37
    { hint: "From the walls so far:\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\n(7 more pairs that share a room)\nSuppose E2 and E3 share a room. Then:\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.\nNo room that follows the rules can hold both F2 and G2: a wall goes between them.\nEvery room that can hold F2 also holds F3: they share a room.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.\nNow C2 has no room left that follows the rules.\nSo a wall goes between E2 and E3.",
      set: [[53,1]] },
    // 38
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[27,1]] },
    // 39
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nNo room that follows the rules can hold both E5 and F5: a wall goes between them.",
      set: [[28,1]] },
    // 40
    { hint: "From the walls so far:\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\n(8 more pairs that share a room)\nSuppose E6 and E7 share a room. Then:\nNo room that follows the rules can hold both C7 and D7: a wall goes between them.\nNo room that follows the rules can hold both D7 and E7: a wall goes between them.\nNo room that follows the rules can hold both E7 and F7: a wall goes between them.\nNow D2 has no room left that follows the rules.\nSo a wall goes between E6 and E7.",
      set: [[81,1]] },
    // 41
    { hint: "From the walls so far:\nEvery room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\n(8 more pairs that share a room)\nSuppose D4 and D5 share a room. Then:\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.\nEvery room that can hold E3 also holds E4: they share a room.\nNow D2 has no room left that follows the rules.\nSo a wall goes between D4 and D5.",
      set: [[66,1]] },
    // 42
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[8,1]] },
    // 43
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nNo room that follows the rules can hold both F1 and G1: a wall goes between them.",
      set: [[5,1]] },
    // 44
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[10,1]] },
    // 45
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nNo room that follows the rules can hold both F2 and G2: a wall goes between them.",
      set: [[11,1]] },
    // 46
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nNo room that follows the rules can hold both A7 and B7: a wall goes between them.",
      set: [[36,1]] },
    // 47
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nNo room that follows the rules can hold both B7 and C7: a wall goes between them.",
      set: [[37,1]] },
    // 48
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nNo room that follows the rules can hold both C7 and D7: a wall goes between them.",
      set: [[38,1]] },
    // 49
    { hint: "(3 steps: pairs that share a room)\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[58,1]] },
    // 50
    { hint: "(6 steps: pairs that share a room)\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nEvery room that can hold G1 also holds G2: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nNo room that follows the rules can hold both F3 and F4: a wall goes between them.",
      set: [[61,1]] },
    // 51
    { hint: "(13 steps: pairs that share a room)\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold G3 also holds G4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold C4 also holds C5: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold G4 also holds G5: they share a room.\nEvery room that can hold A5 also holds A6: they share a room.\nNo room that follows the rules can hold both B5 and B6: a wall goes between them.",
      set: [[71,1]] },
    // 52
    { hint: "(17 steps: pairs that share a room)\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold C4 also holds C5: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold G4 also holds G5: they share a room.\nEvery room that can hold A5 also holds A6: they share a room.\nEvery room that can hold C5 also holds C6: they share a room.\nEvery room that can hold E5 also holds E6: they share a room.\nEvery room that can hold G5 also holds G6: they share a room.\nEvery room that can hold B6 also holds B7: they share a room.\nNo room that follows the rules can hold both F6 and F7: a wall goes between them.",
      set: [[82,1]] },
    // 53
    { hint: "(18 steps: pairs that share a room)\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold C4 also holds C5: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold G4 also holds G5: they share a room.\nEvery room that can hold A5 also holds A6: they share a room.\nEvery room that can hold C5 also holds C6: they share a room.\nEvery room that can hold E5 also holds E6: they share a room.\nEvery room that can hold G5 also holds G6: they share a room.\nEvery room that can hold B6 also holds B7: they share a room.\nNo room that follows the rules can hold both G6 and G7: a wall goes between them.",
      set: [[83,1]] },
    // 54
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold C6 also holds C7: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nNo room that follows the rules can hold both D7 and E7: a wall goes between them.",
      set: [[39,1]] },
    // 55
    { hint: "(19 steps: pairs that share a room)\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold C4 also holds C5: they share a room.\nEvery room that can hold E4 also holds E5: they share a room.\nEvery room that can hold G4 also holds G5: they share a room.\nEvery room that can hold A5 also holds A6: they share a room.\nEvery room that can hold C5 also holds C6: they share a room.\nEvery room that can hold E5 also holds E6: they share a room.\nEvery room that can hold G5 also holds G6: they share a room.\nEvery room that can hold B6 also holds B7: they share a room.\nNo room that follows the rules can hold both D5 and D6: a wall goes between them.",
      set: [[73,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
