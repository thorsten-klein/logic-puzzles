// Neibadomino, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('neibadomino', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoibmVpYmFkb21pbm8iLCJkIjp7InIiOjgsImMiOjgsImciOiIwLDIsMCwzLDAsMCwwLDEsMCwwLDAsMCwwLDAsMCwxLDAsMCwwLDAsMiwwLDAsMCwyLDAsMCw1LDAsMCwwLDEsMCwzLDAsMCwwLDAsMCwwLDAsMCwwLDMsMiwyLDAsMSwwLDEsMCwwLDAsMCwwLDAsMCwxLDAsMCwwLDAsMSwwIn19',
  steps: [
    // 1
    { hint: "No room that follows the rules can hold both F1 and G1: a wall goes between them.",
      set: [[5,1]] },
    // 2
    { hint: "No room that follows the rules can hold both G1 and H1: a wall goes between them.",
      set: [[6,1]] },
    // 3
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nNo room that follows the rules can hold both F2 and G2: a wall goes between them.",
      set: [[12,1]] },
    // 4
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nNo room that follows the rules can hold both G2 and H2: a wall goes between them.",
      set: [[13,1]] },
    // 5
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nNo room that follows the rules can hold both G3 and H3: a wall goes between them.",
      set: [[20,1]] },
    // 6
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[22,1]] },
    // 7
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nNo room that follows the rules can hold both F4 and G4: a wall goes between them.",
      set: [[26,1]] },
    // 8
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[31,1]] },
    // 9
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nNo room that follows the rules can hold both E5 and F5: a wall goes between them.",
      set: [[32,1]] },
    // 10
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nNo room that follows the rules can hold both F5 and G5: a wall goes between them.",
      set: [[33,1]] },
    // 11
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nNo room that follows the rules can hold both G5 and H5: a wall goes between them.",
      set: [[34,1]] },
    // 12
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nNo room that follows the rules can hold both A6 and B6: a wall goes between them.",
      set: [[35,1]] },
    // 13
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nNo room that follows the rules can hold both B6 and C6: a wall goes between them.",
      set: [[36,1]] },
    // 14
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nNo room that follows the rules can hold both F6 and G6: a wall goes between them.",
      set: [[40,1]] },
    // 15
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nNo room that follows the rules can hold both G6 and H6: a wall goes between them.",
      set: [[41,1]] },
    // 16
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nNo room that follows the rules can hold both A7 and B7: a wall goes between them.",
      set: [[42,1]] },
    // 17
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nNo room that follows the rules can hold both B7 and C7: a wall goes between them.",
      set: [[43,1]] },
    // 18
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nNo room that follows the rules can hold both C7 and D7: a wall goes between them.",
      set: [[44,1]] },
    // 19
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nNo room that follows the rules can hold both D7 and E7: a wall goes between them.",
      set: [[45,1]] },
    // 20
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nNo room that follows the rules can hold both E7 and F7: a wall goes between them.",
      set: [[46,1]] },
    // 21
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nNo room that follows the rules can hold both F7 and G7: a wall goes between them.",
      set: [[47,1]] },
    // 22
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nNo room that follows the rules can hold both G7 and H7: a wall goes between them.",
      set: [[48,1]] },
    // 23
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nNo room that follows the rules can hold both A8 and B8: a wall goes between them.",
      set: [[49,1]] },
    // 24
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nNo room that follows the rules can hold both B8 and C8: a wall goes between them.",
      set: [[50,1]] },
    // 25
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nNo room that follows the rules can hold both C8 and D8: a wall goes between them.",
      set: [[51,1]] },
    // 26
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nNo room that follows the rules can hold both E8 and F8: a wall goes between them.",
      set: [[53,1]] },
    // 27
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nNo room that follows the rules can hold both G8 and H8: a wall goes between them.",
      set: [[55,1]] },
    // 28
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nNo room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[60,1]] },
    // 29
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nNo room that follows the rules can hold both G1 and G2: a wall goes between them.",
      set: [[62,1]] },
    // 30
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nNo room that follows the rules can hold both G2 and G3: a wall goes between them.",
      set: [[70,1]] },
    // 31
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nNo room that follows the rules can hold both H2 and H3: a wall goes between them.",
      set: [[71,1]] },
    // 32
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[73,1]] },
    // 33
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nNo room that follows the rules can hold both G3 and G4: a wall goes between them.",
      set: [[78,1]] },
    // 34
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nNo room that follows the rules can hold both H3 and H4: a wall goes between them.",
      set: [[79,1]] },
    // 35
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nNo room that follows the rules can hold both G4 and G5: a wall goes between them.",
      set: [[86,1]] },
    // 36
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nNo room that follows the rules can hold both H4 and H5: a wall goes between them.",
      set: [[87,1]] },
    // 37
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nNo room that follows the rules can hold both F3 and G3: a wall goes between them.",
      set: [[19,1]] },
    // 38
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[24,1]] },
    // 39
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nNo room that follows the rules can hold both E4 and F4: a wall goes between them.",
      set: [[25,1]] },
    // 40
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nNo room that follows the rules can hold both F3 and F4: a wall goes between them.",
      set: [[77,1]] },
    // 41
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nNo room that follows the rules can hold both F4 and F5: a wall goes between them.",
      set: [[85,1]] },
    // 42
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nNo room that follows the rules can hold both A5 and A6: a wall goes between them.",
      set: [[88,1]] },
    // 43
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nNo room that follows the rules can hold both B5 and B6: a wall goes between them.",
      set: [[89,1]] },
    // 44
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nNo room that follows the rules can hold both E5 and E6: a wall goes between them.",
      set: [[92,1]] },
    // 45
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nNo room that follows the rules can hold both G5 and G6: a wall goes between them.",
      set: [[94,1]] },
    // 46
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nNo room that follows the rules can hold both H5 and H6: a wall goes between them.",
      set: [[95,1]] },
    // 47
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H6 also holds H7: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nNo room that follows the rules can hold both D8 and E8: a wall goes between them.",
      set: [[52,1]] },
    // 48
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H6 also holds H7: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nNo room that follows the rules can hold both A6 and A7: a wall goes between them.",
      set: [[96,1]] },
    // 49
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H6 also holds H7: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nNo room that follows the rules can hold both B6 and B7: a wall goes between them.",
      set: [[97,1]] },
    // 50
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H6 also holds H7: they share a room.\nEvery room that can hold B7 also holds B8: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nNo room that follows the rules can hold both C6 and C7: a wall goes between them.",
      set: [[98,1]] },
    // 51
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H6 also holds H7: they share a room.\nEvery room that can hold B7 also holds B8: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nNo room that follows the rules can hold both E6 and E7: a wall goes between them.",
      set: [[100,1]] },
    // 52
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H6 also holds H7: they share a room.\nEvery room that can hold B7 also holds B8: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nNo room that follows the rules can hold both F6 and F7: a wall goes between them.",
      set: [[101,1]] },
    // 53
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H6 also holds H7: they share a room.\nEvery room that can hold B7 also holds B8: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nNo room that follows the rules can hold both G6 and G7: a wall goes between them.",
      set: [[102,1]] },
    // 54
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H6 also holds H7: they share a room.\nEvery room that can hold B7 also holds B8: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nNo room that follows the rules can hold both A7 and A8: a wall goes between them.",
      set: [[104,1]] },
    // 55
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H6 also holds H7: they share a room.\nEvery room that can hold B7 also holds B8: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nNo room that follows the rules can hold both C7 and C8: a wall goes between them.",
      set: [[106,1]] },
    // 56
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H6 also holds H7: they share a room.\nEvery room that can hold B7 also holds B8: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nNo room that follows the rules can hold both E7 and E8: a wall goes between them.",
      set: [[108,1]] },
    // 57
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H6 also holds H7: they share a room.\nEvery room that can hold B7 also holds B8: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nNo room that follows the rules can hold both F7 and F8: a wall goes between them.",
      set: [[109,1]] },
    // 58
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H6 also holds H7: they share a room.\nEvery room that can hold B7 also holds B8: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nNo room that follows the rules can hold both G7 and G8: a wall goes between them.",
      set: [[110,1]] },
    // 59
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H6 also holds H7: they share a room.\nEvery room that can hold B7 also holds B8: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nNo room that follows the rules can hold both H7 and H8: a wall goes between them.",
      set: [[111,1]] },
    // 60
    { hint: "From the walls so far:\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H6 also holds H7: they share a room.\nEvery room that can hold B7 also holds B8: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nSuppose E4 and E5 share a room. Then:\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.\nNow C4 has no room left that follows the rules.\nSo a wall goes between E4 and E5.",
      set: [[84,1]] },
    // 61
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H6 also holds H7: they share a room.\nEvery room that can hold B7 also holds B8: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[83,1]] },
    // 62
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H6 also holds H7: they share a room.\nEvery room that can hold B7 also holds B8: they share a room.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[16,1]] },
    // 63
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H6 also holds H7: they share a room.\nEvery room that can hold B7 also holds B8: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[74,1]] },
    // 64
    { hint: "From the walls so far:\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H6 also holds H7: they share a room.\nEvery room that can hold B7 also holds B8: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nSuppose B3 and C3 share a room. Then:\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.\nNow C4 has no room left that follows the rules.\nSo a wall goes between B3 and C3.",
      set: [[15,1]] },
    // 65
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H6 also holds H7: they share a room.\nEvery room that can hold B7 also holds B8: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[30,1]] },
    // 66
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H6 also holds H7: they share a room.\nEvery room that can hold B7 also holds B8: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[58,1]] },
    // 67
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H6 also holds H7: they share a room.\nEvery room that can hold B7 also holds B8: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[75,1]] },
    // 68
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H6 also holds H7: they share a room.\nEvery room that can hold B7 also holds B8: they share a room.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[10,1]] },
    // 69
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H6 also holds H7: they share a room.\nEvery room that can hold B7 also holds B8: they share a room.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[11,1]] },
    // 70
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H6 also holds H7: they share a room.\nEvery room that can hold B7 also holds B8: they share a room.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[21,1]] },
    // 71
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H6 also holds H7: they share a room.\nEvery room that can hold B7 also holds B8: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nNo room that follows the rules can hold both F2 and F3: a wall goes between them.",
      set: [[69,1]] },
    // 72
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H6 also holds H7: they share a room.\nEvery room that can hold B7 also holds B8: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[82,1]] },
    // 73
    { hint: "From the walls so far:\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H6 also holds H7: they share a room.\nEvery room that can hold B7 also holds B8: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nSuppose F5 and F6 share a room. Then:\nNo room that follows the rules can hold both E6 and F6: a wall goes between them.\nNow C4 has no room left that follows the rules.\nSo a wall goes between F5 and F6.",
      set: [[93,1]] },
    // 74
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H6 also holds H7: they share a room.\nEvery room that can hold B7 also holds B8: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nNo room that follows the rules can hold both D6 and E6: a wall goes between them.",
      set: [[38,1]] },
    // 75
    { hint: "From the walls so far:\nEvery room that can hold E6 also holds F6: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H6 also holds H7: they share a room.\nEvery room that can hold B7 also holds B8: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\n(1 more pairs that share a room)\nSuppose D7 and D8 share a room. Then:\nNo room that follows the rules can hold both D6 and D7: a wall goes between them.\nNow C4 has no room left that follows the rules.\nSo a wall goes between D7 and D8.",
      set: [[107,1]] },
    // 76
    { hint: "Every room that can hold E6 also holds F6: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H6 also holds H7: they share a room.\nEvery room that can hold B7 also holds B8: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nNo room that follows the rules can hold both C6 and D6: a wall goes between them.",
      set: [[37,1]] },
    // 77
    { hint: "From the walls so far:\nEvery room that can hold E6 also holds F6: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H6 also holds H7: they share a room.\nEvery room that can hold B7 also holds B8: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\n(1 more pairs that share a room)\nSuppose C5 and C6 share a room. Then:\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.\nNow C4 has no room left that follows the rules.\nSo a wall goes between C5 and C6.",
      set: [[90,1]] },
    // 78
    { hint: "Every room that can hold E6 also holds F6: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H6 also holds H7: they share a room.\nEvery room that can hold B7 also holds B8: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[28,1]] },
    // 79
    { hint: "Every room that can hold E6 also holds F6: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H6 also holds H7: they share a room.\nEvery room that can hold B7 also holds B8: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[29,1]] },
    // 80
    { hint: "Every room that can hold E6 also holds F6: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H6 also holds H7: they share a room.\nEvery room that can hold B7 also holds B8: they share a room.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[7,1]] },
    // 81
    { hint: "Every room that can hold E6 also holds F6: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H6 also holds H7: they share a room.\nEvery room that can hold B7 also holds B8: they share a room.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[9,1]] },
    // 82
    { hint: "Every room that can hold E6 also holds F6: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H6 also holds H7: they share a room.\nEvery room that can hold B7 also holds B8: they share a room.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[14,1]] },
    // 83
    { hint: "Every room that can hold E6 also holds F6: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H6 also holds H7: they share a room.\nEvery room that can hold B7 also holds B8: they share a room.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[17,1]] },
    // 84
    { hint: "Every room that can hold E6 also holds F6: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H6 also holds H7: they share a room.\nEvery room that can hold B7 also holds B8: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[56,1]] },
    // 85
    { hint: "Every room that can hold E6 also holds F6: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H6 also holds H7: they share a room.\nEvery room that can hold B7 also holds B8: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[64,1]] },
    // 86
    { hint: "Every room that can hold E6 also holds F6: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H6 also holds H7: they share a room.\nEvery room that can hold B7 also holds B8: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[65,1]] },
    // 87
    { hint: "Every room that can hold E6 also holds F6: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H6 also holds H7: they share a room.\nEvery room that can hold B7 also holds B8: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[68,1]] },
    // 88
    { hint: "Every room that can hold E6 also holds F6: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H6 also holds H7: they share a room.\nEvery room that can hold B7 also holds B8: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nNo room that follows the rules can hold both A4 and A5: a wall goes between them.",
      set: [[80,1]] },
    // 89
    { hint: "(1 steps: pairs that share a room)\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H6 also holds H7: they share a room.\nEvery room that can hold B7 also holds B8: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold B4 also holds B5: they share a room.\nEvery room that can hold D5 also holds D6: they share a room.\nNo room that follows the rules can hold both D6 and D7: a wall goes between them.",
      set: [[99,1]] },
    // 90
    { hint: "From the walls so far:\nEvery room that can hold E6 also holds F6: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H6 also holds H7: they share a room.\nEvery room that can hold B7 also holds B8: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\n(4 more pairs that share a room)\nSuppose E3 and F3 share a room. Then:\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.\nNow C2 has no room left that follows the rules.\nSo a wall goes between E3 and F3.",
      set: [[18,1]] },
    // 91
    { hint: "Every room that can hold E6 also holds F6: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold H6 also holds H7: they share a room.\nEvery room that can hold B7 also holds B8: they share a room.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[8,1]] },
    // 92
    { hint: "Every room that can hold E6 also holds F6: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold H6 also holds H7: they share a room.\nEvery room that can hold B7 also holds B8: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[67,1]] },
    // 93
    { hint: "(3 steps: pairs that share a room)\nEvery room that can hold H6 also holds H7: they share a room.\nEvery room that can hold B7 also holds B8: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold B4 also holds B5: they share a room.\nEvery room that can hold D5 also holds D6: they share a room.\nNo room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 94
    { hint: "Every room that can hold E6 also holds F6: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold H6 also holds H7: they share a room.\nEvery room that can hold B7 also holds B8: they share a room.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 95
    { hint: "From the walls so far:\nEvery room that can hold E6 also holds F6: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold H6 also holds H7: they share a room.\nEvery room that can hold B7 also holds B8: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\n(6 more pairs that share a room)\nSuppose A1 and B1 share a room. Then:\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.\nNow A1 has no room left that follows the rules.\nSo a wall goes between A1 and B1.",
      set: [[0,1]] },
    // 96
    { hint: "(4 steps: pairs that share a room)\nEvery room that can hold H6 also holds H7: they share a room.\nEvery room that can hold B7 also holds B8: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold B4 also holds B5: they share a room.\nEvery room that can hold D5 also holds D6: they share a room.\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 97
    { hint: "(2 steps: pairs that share a room)\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold H6 also holds H7: they share a room.\nEvery room that can hold B7 also holds B8: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold C4 also holds D4: they share a room.\nEvery room that can hold G4 also holds H4: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nNo room that follows the rules can hold both F1 and F2: a wall goes between them.",
      set: [[61,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
