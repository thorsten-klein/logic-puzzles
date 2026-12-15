// Santoitchi, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('santoitchi', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoic2FudG9pdGNoaSIsImQiOnsiciI6OCwiYyI6OCwiZyI6IjAsMCwyLDAsMiwwLDAsMCwwLDIsMCwzLDAsMCwzLDAsMiwwLDAsMCwyLDAsMCwxLDEsMCwwLDAsMCwwLDAsMSwwLDAsMCwyLDIsMCwwLDAsMCwwLDAsMSwwLDEsMiwwLDEsMSwwLDAsMSwwLDAsMCwxLDAsMCwwLDAsMCwxLDAifX0',
  steps: [
    // 1
    { hint: "No room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[31,1]] },
    // 2
    { hint: "No room that follows the rules can hold both F6 and G6: a wall goes between them.",
      set: [[40,1]] },
    // 3
    { hint: "No room that follows the rules can hold both A7 and B7: a wall goes between them.",
      set: [[42,1]] },
    // 4
    { hint: "Every room that can hold A8 also holds B8: they share a room.\nNo room that follows the rules can hold both C8 and D8: a wall goes between them.",
      set: [[51,1]] },
    // 5
    { hint: "Every room that can hold A8 also holds B8: they share a room.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[72,1]] },
    // 6
    { hint: "Every room that can hold A8 also holds B8: they share a room.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[74,1]] },
    // 7
    { hint: "Every room that can hold A8 also holds B8: they share a room.\nNo room that follows the rules can hold both H3 and H4: a wall goes between them.",
      set: [[79,1]] },
    // 8
    { hint: "Every room that can hold A8 also holds B8: they share a room.\nNo room that follows the rules can hold both D5 and D6: a wall goes between them.",
      set: [[91,1]] },
    // 9
    { hint: "Every room that can hold A8 also holds B8: they share a room.\nNo room that follows the rules can hold both A7 and A8: a wall goes between them.",
      set: [[104,1]] },
    // 10
    { hint: "Every room that can hold A8 also holds B8: they share a room.\nNo room that follows the rules can hold both G1 and H1: a wall goes between them.",
      set: [[6,1]] },
    // 11
    { hint: "Every room that can hold A8 also holds B8: they share a room.\nNo room that follows the rules can hold both D7 and E7: a wall goes between them.",
      set: [[45,1]] },
    // 12
    { hint: "Every room that can hold A8 also holds B8: they share a room.\nEvery room that can hold B8 also holds C8: they share a room.\nEvery room that can hold G8 also holds H8: they share a room.\nEvery room that can hold A6 also holds A7: they share a room.\nNo room that follows the rules can hold both B7 and B8: a wall goes between them.",
      set: [[105,1]] },
    // 13
    { hint: "Every room that can hold A8 also holds B8: they share a room.\nEvery room that can hold B8 also holds C8: they share a room.\nEvery room that can hold G8 also holds H8: they share a room.\nEvery room that can hold A6 also holds A7: they share a room.\nNo room that follows the rules can hold both C7 and C8: a wall goes between them.",
      set: [[106,1]] },
    // 14
    { hint: "Every room that can hold A8 also holds B8: they share a room.\nEvery room that can hold B8 also holds C8: they share a room.\nEvery room that can hold G8 also holds H8: they share a room.\nEvery room that can hold A6 also holds A7: they share a room.\nEvery room that can hold E7 also holds E8: they share a room.\nNo room that follows the rules can hold both G6 and H6: a wall goes between them.",
      set: [[41,1]] },
    // 15
    { hint: "Every room that can hold A8 also holds B8: they share a room.\nNo room that follows the rules can hold both H6 and H7: a wall goes between them.",
      set: [[103,1]] },
    // 16
    { hint: "Every room that can hold A8 also holds B8: they share a room.\nEvery room that can hold B8 also holds C8: they share a room.\nEvery room that can hold G8 also holds H8: they share a room.\nEvery room that can hold A6 also holds A7: they share a room.\nEvery room that can hold E7 also holds E8: they share a room.\nNo room that follows the rules can hold both G7 and G8: a wall goes between them.",
      set: [[110,1]] },
    // 17
    { hint: "Every room that can hold A8 also holds B8: they share a room.\nEvery room that can hold B8 also holds C8: they share a room.\nEvery room that can hold G8 also holds H8: they share a room.\nEvery room that can hold A6 also holds A7: they share a room.\nEvery room that can hold E7 also holds E8: they share a room.\nNo room that follows the rules can hold both F4 and G4: a wall goes between them.",
      set: [[26,1]] },
    // 18
    { hint: "Every room that can hold A8 also holds B8: they share a room.\nEvery room that can hold B8 also holds C8: they share a room.\nEvery room that can hold G8 also holds H8: they share a room.\nEvery room that can hold A6 also holds A7: they share a room.\nEvery room that can hold E7 also holds E8: they share a room.\nNo room that follows the rules can hold both G4 and H4: a wall goes between them.",
      set: [[27,1]] },
    // 19
    { hint: "Every room that can hold A8 also holds B8: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nNo room that follows the rules can hold both G5 and H5: a wall goes between them.",
      set: [[34,1]] },
    // 20
    { hint: "Every room that can hold A8 also holds B8: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nNo room that follows the rules can hold both G7 and H7: a wall goes between them.",
      set: [[48,1]] },
    // 21
    { hint: "Every room that can hold A8 also holds B8: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nNo room that follows the rules can hold both E7 and F7: a wall goes between them.",
      set: [[46,1]] },
    // 22
    { hint: "Every room that can hold A8 also holds B8: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nEvery room that can hold E7 also holds E8: they share a room.\nEvery room that can hold B8 also holds C8: they share a room.\nNo room that follows the rules can hold both D8 and E8: a wall goes between them.",
      set: [[52,1]] },
    // 23
    { hint: "Every room that can hold A8 also holds B8: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nEvery room that can hold E7 also holds E8: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nNo room that follows the rules can hold both B6 and C6: a wall goes between them.",
      set: [[36,1]] },
    // 24
    { hint: "Every room that can hold A8 also holds B8: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nEvery room that can hold E7 also holds E8: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nNo room that follows the rules can hold both C6 and D6: a wall goes between them.",
      set: [[37,1]] },
    // 25
    { hint: "Every room that can hold A8 also holds B8: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nEvery room that can hold D6 also holds D7: they share a room.\nEvery room that can hold E7 also holds E8: they share a room.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[23,1]] },
    // 26
    { hint: "Every room that can hold A8 also holds B8: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nEvery room that can hold D6 also holds D7: they share a room.\nEvery room that can hold E7 also holds E8: they share a room.\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[29,1]] },
    // 27
    { hint: "Every room that can hold A8 also holds B8: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nEvery room that can hold D6 also holds D7: they share a room.\nEvery room that can hold E7 also holds E8: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nNo room that follows the rules can hold both D6 and E6: a wall goes between them.",
      set: [[38,1]] },
    // 28
    { hint: "Every room that can hold A8 also holds B8: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nEvery room that can hold D6 also holds D7: they share a room.\nEvery room that can hold E7 also holds E8: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nNo room that follows the rules can hold both E6 and F6: a wall goes between them.",
      set: [[39,1]] },
    // 29
    { hint: "Every room that can hold A8 also holds B8: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nEvery room that can hold D6 also holds D7: they share a room.\nEvery room that can hold E7 also holds E8: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold B7 also holds C7: they share a room.\nNo room that follows the rules can hold both C7 and D7: a wall goes between them.",
      set: [[44,1]] },
    // 30
    { hint: "Every room that can hold A8 also holds B8: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nEvery room that can hold D6 also holds D7: they share a room.\nEvery room that can hold E7 also holds E8: they share a room.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[22,1]] },
    // 31
    { hint: "Every room that can hold A8 also holds B8: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nEvery room that can hold D6 also holds D7: they share a room.\nEvery room that can hold E7 also holds E8: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold B7 also holds C7: they share a room.\nEvery room that can hold B8 also holds C8: they share a room.\nNo room that follows the rules can hold both F8 and G8: a wall goes between them.",
      set: [[54,1]] },
    // 32
    { hint: "Every room that can hold A8 also holds B8: they share a room.\nEvery room that can hold G8 also holds H8: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nEvery room that can hold D6 also holds D7: they share a room.\nEvery room that can hold E7 also holds E8: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold B7 also holds C7: they share a room.\nEvery room that can hold B8 also holds C8: they share a room.\nNo room that follows the rules can hold both B5 and B6: a wall goes between them.",
      set: [[89,1]] },
    // 33
    { hint: "(1 steps: pairs that share a room)\nEvery room that can hold G8 also holds H8: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nEvery room that can hold D6 also holds D7: they share a room.\nEvery room that can hold E7 also holds E8: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold B7 also holds C7: they share a room.\nEvery room that can hold B8 also holds C8: they share a room.\nEvery room that can hold H5 also holds H6: they share a room.\nEvery room that can hold A6 also holds A7: they share a room.\nNo room that follows the rules can hold both G6 and G7: a wall goes between them.",
      set: [[102,1]] },
    // 34
    { hint: "(1 steps: pairs that share a room)\nEvery room that can hold G8 also holds H8: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nEvery room that can hold D6 also holds D7: they share a room.\nEvery room that can hold E7 also holds E8: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold B7 also holds C7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nEvery room that can hold B8 also holds C8: they share a room.\nEvery room that can hold E8 also holds F8: they share a room.\nNo room that follows the rules can hold both F5 and F6: a wall goes between them.",
      set: [[93,1]] },
    // 35
    { hint: "(5 steps: pairs that share a room)\nEvery room that can hold E7 also holds E8: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold B7 also holds C7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nEvery room that can hold B8 also holds C8: they share a room.\nEvery room that can hold E8 also holds F8: they share a room.\nEvery room that can hold G5 also holds G6: they share a room.\nEvery room that can hold H5 also holds H6: they share a room.\nEvery room that can hold A6 also holds A7: they share a room.\nNo room that follows the rules can hold both E6 and E7: a wall goes between them.",
      set: [[100,1]] },
    // 36
    { hint: "(2 steps: pairs that share a room)\nEvery room that can hold H4 also holds H5: they share a room.\nEvery room that can hold D6 also holds D7: they share a room.\nEvery room that can hold F6 also holds F7: they share a room.\nEvery room that can hold E7 also holds E8: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold B7 also holds C7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nEvery room that can hold B8 also holds C8: they share a room.\nEvery room that can hold E8 also holds F8: they share a room.\nNo room that follows the rules can hold both F4 and F5: a wall goes between them.",
      set: [[85,1]] },
    // 37
    { hint: "(7 steps: pairs that share a room)\nEvery room that can hold B7 also holds C7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nEvery room that can hold B8 also holds C8: they share a room.\nEvery room that can hold E8 also holds F8: they share a room.\nEvery room that can hold E5 also holds E6: they share a room.\nEvery room that can hold G5 also holds G6: they share a room.\nEvery room that can hold H5 also holds H6: they share a room.\nEvery room that can hold A6 also holds A7: they share a room.\nEvery room that can hold D7 also holds D8: they share a room.\nNo room that follows the rules can hold both F7 and F8: a wall goes between them.",
      set: [[109,1]] },
    // 38
    { hint: "From the walls so far:\nEvery room that can hold A8 also holds B8: they share a room.\nEvery room that can hold G8 also holds H8: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nEvery room that can hold D6 also holds D7: they share a room.\nEvery room that can hold F6 also holds F7: they share a room.\nEvery room that can hold E7 also holds E8: they share a room.\n(11 more pairs that share a room)\nSuppose C2 and D2 share a room. Then:\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.\nNow A2 has no room left that follows the rules.\nSo a wall goes between C2 and D2.",
      set: [[9,1]] },
    // 39
    { hint: "From the walls so far:\nEvery room that can hold A8 also holds B8: they share a room.\nEvery room that can hold G8 also holds H8: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nEvery room that can hold D6 also holds D7: they share a room.\nEvery room that can hold F6 also holds F7: they share a room.\nEvery room that can hold E7 also holds E8: they share a room.\n(11 more pairs that share a room)\nSuppose G2 and H2 share a room. Then:\nNo room that follows the rules can hold both G2 and G3: a wall goes between them.\nNo room that follows the rules can hold both H2 and H3: a wall goes between them.\nNow F5 has no room left that follows the rules.\nSo a wall goes between G2 and H2.",
      set: [[13,1]] },
    // 40
    { hint: "Every room that can hold A8 also holds B8: they share a room.\nEvery room that can hold G8 also holds H8: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nEvery room that can hold D6 also holds D7: they share a room.\nEvery room that can hold F6 also holds F7: they share a room.\nEvery room that can hold E7 also holds E8: they share a room.\nNo room that follows the rules can hold both G3 and H3: a wall goes between them.",
      set: [[20,1]] },
    // 41
    { hint: "Every room that can hold A8 also holds B8: they share a room.\nEvery room that can hold G8 also holds H8: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nEvery room that can hold D6 also holds D7: they share a room.\nEvery room that can hold F6 also holds F7: they share a room.\nEvery room that can hold E7 also holds E8: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nNo room that follows the rules can hold both F5 and G5: a wall goes between them.",
      set: [[33,1]] },
    // 42
    { hint: "(3 steps: pairs that share a room)\nEvery room that can hold D6 also holds D7: they share a room.\nEvery room that can hold F6 also holds F7: they share a room.\nEvery room that can hold E7 also holds E8: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold B7 also holds C7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nEvery room that can hold B8 also holds C8: they share a room.\nEvery room that can hold E8 also holds F8: they share a room.\nNo room that follows the rules can hold both F1 and F2: a wall goes between them.",
      set: [[61,1]] },
    // 43
    { hint: "(4 steps: pairs that share a room)\nEvery room that can hold F6 also holds F7: they share a room.\nEvery room that can hold E7 also holds E8: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold B7 also holds C7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nEvery room that can hold B8 also holds C8: they share a room.\nEvery room that can hold E8 also holds F8: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nNo room that follows the rules can hold both F2 and F3: a wall goes between them.",
      set: [[69,1]] },
    // 44
    { hint: "(5 steps: pairs that share a room)\nEvery room that can hold E7 also holds E8: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold B7 also holds C7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nEvery room that can hold B8 also holds C8: they share a room.\nEvery room that can hold E8 also holds F8: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H2 also holds H3: they share a room.\nNo room that follows the rules can hold both G3 and G4: a wall goes between them.",
      set: [[78,1]] },
    // 45
    { hint: "(5 steps: pairs that share a room)\nEvery room that can hold E7 also holds E8: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold B7 also holds C7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nEvery room that can hold B8 also holds C8: they share a room.\nEvery room that can hold E8 also holds F8: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H2 also holds H3: they share a room.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[84,1]] },
    // 46
    { hint: "(6 steps: pairs that share a room)\nEvery room that can hold F6 also holds F7: they share a room.\nEvery room that can hold E7 also holds E8: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold B7 also holds C7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nEvery room that can hold B8 also holds C8: they share a room.\nEvery room that can hold E8 also holds F8: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H2 also holds H3: they share a room.\nNo room that follows the rules can hold both F3 and F4: a wall goes between them.",
      set: [[77,1]] },
    // 47
    { hint: "(12 steps: pairs that share a room)\nEvery room that can hold E8 also holds F8: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H2 also holds H3: they share a room.\nEvery room that can hold G4 also holds G5: they share a room.\nEvery room that can hold G5 also holds G6: they share a room.\nEvery room that can hold H5 also holds H6: they share a room.\nEvery room that can hold A6 also holds A7: they share a room.\nEvery room that can hold D7 also holds D8: they share a room.\nEvery room that can hold H7 also holds H8: they share a room.\nNo room that follows the rules can hold both F2 and G2: a wall goes between them.",
      set: [[12,1]] },
    // 48
    { hint: "(5 steps: pairs that share a room)\nEvery room that can hold D6 also holds D7: they share a room.\nEvery room that can hold F6 also holds F7: they share a room.\nEvery room that can hold E7 also holds E8: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold B7 also holds C7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nEvery room that can hold B8 also holds C8: they share a room.\nEvery room that can hold E8 also holds F8: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[68,1]] },
    // 49
    { hint: "(13 steps: pairs that share a room)\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nEvery room that can hold H2 also holds H3: they share a room.\nEvery room that can hold G4 also holds G5: they share a room.\nEvery room that can hold G5 also holds G6: they share a room.\nEvery room that can hold H5 also holds H6: they share a room.\nEvery room that can hold A6 also holds A7: they share a room.\nEvery room that can hold D7 also holds D8: they share a room.\nEvery room that can hold H7 also holds H8: they share a room.\nNo room that follows the rules can hold both E3 and F3: a wall goes between them.",
      set: [[18,1]] },
    // 50
    { hint: "(14 steps: pairs that share a room)\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nEvery room that can hold H2 also holds H3: they share a room.\nEvery room that can hold G4 also holds G5: they share a room.\nEvery room that can hold G5 also holds G6: they share a room.\nEvery room that can hold H5 also holds H6: they share a room.\nEvery room that can hold A6 also holds A7: they share a room.\nEvery room that can hold D7 also holds D8: they share a room.\nEvery room that can hold H7 also holds H8: they share a room.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 51
    { hint: "(17 steps: pairs that share a room)\nEvery room that can hold G4 also holds G5: they share a room.\nEvery room that can hold G5 also holds G6: they share a room.\nEvery room that can hold H5 also holds H6: they share a room.\nEvery room that can hold A6 also holds A7: they share a room.\nEvery room that can hold D7 also holds D8: they share a room.\nEvery room that can hold H7 also holds H8: they share a room.\nEvery room that can hold E1 also holds F1: they share a room.\nEvery room that can hold F1 also holds G1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[11,1]] },
    // 52
    { hint: "(2 steps: pairs that share a room)\nEvery room that can hold A8 also holds B8: they share a room.\nEvery room that can hold G8 also holds H8: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nEvery room that can hold E5 also holds E6: they share a room.\nEvery room that can hold D6 also holds D7: they share a room.\nEvery room that can hold F6 also holds F7: they share a room.\nEvery room that can hold E7 also holds E8: they share a room.\nEvery room that can hold F1 also holds G1: they share a room.\nEvery room that can hold F3 also holds G3: they share a room.\nNo room that follows the rules can hold both E4 and F4: a wall goes between them.",
      set: [[25,1]] },
    // 53
    { hint: "(2 steps: pairs that share a room)\nEvery room that can hold A8 also holds B8: they share a room.\nEvery room that can hold G8 also holds H8: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nEvery room that can hold E5 also holds E6: they share a room.\nEvery room that can hold D6 also holds D7: they share a room.\nEvery room that can hold F6 also holds F7: they share a room.\nEvery room that can hold E7 also holds E8: they share a room.\nEvery room that can hold F1 also holds G1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[16,1]] },
    // 54
    { hint: "(8 steps: pairs that share a room)\nEvery room that can hold E7 also holds E8: they share a room.\nEvery room that can hold F1 also holds G1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold F3 also holds G3: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold B7 also holds C7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nEvery room that can hold B8 also holds C8: they share a room.\nEvery room that can hold E8 also holds F8: they share a room.\nNo room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[60,1]] },
    // 55
    { hint: "(8 steps: pairs that share a room)\nEvery room that can hold E7 also holds E8: they share a room.\nEvery room that can hold F1 also holds G1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold F3 also holds G3: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold B7 also holds C7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nEvery room that can hold B8 also holds C8: they share a room.\nEvery room that can hold E8 also holds F8: they share a room.\nNo room that follows the rules can hold both G1 and G2: a wall goes between them.",
      set: [[62,1]] },
    // 56
    { hint: "(11 steps: pairs that share a room)\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold F3 also holds G3: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold B7 also holds C7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nEvery room that can hold B8 also holds C8: they share a room.\nEvery room that can hold E8 also holds F8: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H2 also holds H3: they share a room.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[75,1]] },
    // 57
    { hint: "(13 steps: pairs that share a room)\nEvery room that can hold F3 also holds G3: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold B7 also holds C7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nEvery room that can hold B8 also holds C8: they share a room.\nEvery room that can hold E8 also holds F8: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H2 also holds H3: they share a room.\nEvery room that can hold G4 also holds G5: they share a room.\nNo room that follows the rules can hold both C5 and C6: a wall goes between them.",
      set: [[90,1]] },
    // 58
    { hint: "(5 steps: pairs that share a room)\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nEvery room that can hold E5 also holds E6: they share a room.\nEvery room that can hold D6 also holds D7: they share a room.\nEvery room that can hold F6 also holds F7: they share a room.\nEvery room that can hold E7 also holds E8: they share a room.\nEvery room that can hold F1 also holds G1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nEvery room that can hold F3 also holds G3: they share a room.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[21,1]] },
    // 59
    { hint: "Every room that can hold E1 also holds F1: they share a room.\nEvery room that can hold E5 also holds F5: they share a room.\nEvery room that can hold A8 also holds B8: they share a room.\nEvery room that can hold G8 also holds H8: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[81,1]] },
    // 60
    { hint: "(5 steps: pairs that share a room)\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nEvery room that can hold E5 also holds E6: they share a room.\nEvery room that can hold D6 also holds D7: they share a room.\nEvery room that can hold F6 also holds F7: they share a room.\nEvery room that can hold E7 also holds E8: they share a room.\nEvery room that can hold F1 also holds G1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[15,1]] },
    // 61
    { hint: "(5 steps: pairs that share a room)\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nEvery room that can hold E5 also holds E6: they share a room.\nEvery room that can hold D6 also holds D7: they share a room.\nEvery room that can hold F6 also holds F7: they share a room.\nEvery room that can hold E7 also holds E8: they share a room.\nEvery room that can hold F1 also holds G1: they share a room.\nEvery room that can hold D2 also holds E2: they share a room.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[17,1]] },
    // 62
    { hint: "(5 steps: pairs that share a room)\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nEvery room that can hold E5 also holds E6: they share a room.\nEvery room that can hold D6 also holds D7: they share a room.\nEvery room that can hold F6 also holds F7: they share a room.\nEvery room that can hold E7 also holds E8: they share a room.\nEvery room that can hold C1 also holds D1: they share a room.\nEvery room that can hold F1 also holds G1: they share a room.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[8,1]] },
    // 63
    { hint: "(3 steps: pairs that share a room)\nEvery room that can hold G8 also holds H8: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nEvery room that can hold E5 also holds E6: they share a room.\nEvery room that can hold D6 also holds D7: they share a room.\nEvery room that can hold F6 also holds F7: they share a room.\nEvery room that can hold E7 also holds E8: they share a room.\nNo room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 64
    { hint: "(16 steps: pairs that share a room)\nEvery room that can hold F3 also holds G3: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold B7 also holds C7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nEvery room that can hold B8 also holds C8: they share a room.\nEvery room that can hold E8 also holds F8: they share a room.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[59,1]] },
    // 65
    { hint: "(18 steps: pairs that share a room)\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold B7 also holds C7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nEvery room that can hold B8 also holds C8: they share a room.\nEvery room that can hold E8 also holds F8: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[65,1]] },
    // 66
    { hint: "(19 steps: pairs that share a room)\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold B7 also holds C7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nEvery room that can hold B8 also holds C8: they share a room.\nEvery room that can hold E8 also holds F8: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[64,1]] },
    // 67
    { hint: "(19 steps: pairs that share a room)\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold B7 also holds C7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nEvery room that can hold B8 also holds C8: they share a room.\nEvery room that can hold E8 also holds F8: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[66,1]] },
    // 68
    { hint: "(8 steps: pairs that share a room)\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nEvery room that can hold E3 also holds E4: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nEvery room that can hold E5 also holds E6: they share a room.\nEvery room that can hold D6 also holds D7: they share a room.\nEvery room that can hold F6 also holds F7: they share a room.\nEvery room that can hold E7 also holds E8: they share a room.\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 69
    { hint: "(19 steps: pairs that share a room)\nEvery room that can hold F3 also holds G3: they share a room.\nEvery room that can hold D4 also holds E4: they share a room.\nEvery room that can hold A5 also holds B5: they share a room.\nEvery room that can hold C5 also holds D5: they share a room.\nEvery room that can hold A6 also holds B6: they share a room.\nEvery room that can hold B7 also holds C7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nEvery room that can hold B8 also holds C8: they share a room.\nEvery room that can hold E8 also holds F8: they share a room.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[56,1]] },
    // 70
    { hint: "(24 steps: pairs that share a room)\nEvery room that can hold B7 also holds C7: they share a room.\nEvery room that can hold F7 also holds G7: they share a room.\nEvery room that can hold B8 also holds C8: they share a room.\nEvery room that can hold E8 also holds F8: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H2 also holds H3: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold C4 also holds C5: they share a room.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[83,1]] },
    // 71
    { hint: "(25 steps: pairs that share a room)\nEvery room that can hold F7 also holds G7: they share a room.\nEvery room that can hold B8 also holds C8: they share a room.\nEvery room that can hold E8 also holds F8: they share a room.\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H2 also holds H3: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold C4 also holds C5: they share a room.\nEvery room that can hold G4 also holds G5: they share a room.\nNo room that follows the rules can hold both A5 and A6: a wall goes between them.",
      set: [[88,1]] },
    // 72
    { hint: "(28 steps: pairs that share a room)\nEvery room that can hold B1 also holds B2: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H2 also holds H3: they share a room.\nEvery room that can hold B3 also holds B4: they share a room.\nEvery room that can hold C4 also holds C5: they share a room.\nEvery room that can hold G4 also holds G5: they share a room.\nEvery room that can hold G5 also holds G6: they share a room.\nEvery room that can hold H5 also holds H6: they share a room.\nEvery room that can hold A6 also holds A7: they share a room.\nNo room that follows the rules can hold both B6 and B7: a wall goes between them.",
      set: [[97,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
