// Neibadomino, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('neibadomino', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoibmVpYmFkb21pbm8iLCJkIjp7InIiOjgsImMiOjgsImciOiIyLDIsMCwyLDAsMCwwLDIsMCwwLDAsNCwwLDMsMywyLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwzLDAsMCwwLDEsMCwwLDAsMCwwLDMsMCwxLDAsMiwwLDMsMCw0LDAsMCwwLDAsMCwwLDAsNCwwLDAsMCwzLDAsMCwwLDIsMiwwIn19',
  steps: [
    // 1
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nNo room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 2
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 3
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nNo room that follows the rules can hold both E1 and F1: a wall goes between them.",
      set: [[4,1]] },
    // 4
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nNo room that follows the rules can hold both F1 and G1: a wall goes between them.",
      set: [[5,1]] },
    // 5
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nNo room that follows the rules can hold both G1 and H1: a wall goes between them.",
      set: [[6,1]] },
    // 6
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[7,1]] },
    // 7
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[10,1]] },
    // 8
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[11,1]] },
    // 9
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nNo room that follows the rules can hold both G2 and H2: a wall goes between them.",
      set: [[13,1]] },
    // 10
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nNo room that follows the rules can hold both F3 and G3: a wall goes between them.",
      set: [[19,1]] },
    // 11
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nNo room that follows the rules can hold both G3 and H3: a wall goes between them.",
      set: [[20,1]] },
    // 12
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nNo room that follows the rules can hold both F4 and G4: a wall goes between them.",
      set: [[26,1]] },
    // 13
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nNo room that follows the rules can hold both G4 and H4: a wall goes between them.",
      set: [[27,1]] },
    // 14
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nNo room that follows the rules can hold both F5 and G5: a wall goes between them.",
      set: [[33,1]] },
    // 15
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nNo room that follows the rules can hold both G5 and H5: a wall goes between them.",
      set: [[34,1]] },
    // 16
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nNo room that follows the rules can hold both E6 and F6: a wall goes between them.",
      set: [[39,1]] },
    // 17
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nNo room that follows the rules can hold both F6 and G6: a wall goes between them.",
      set: [[40,1]] },
    // 18
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nNo room that follows the rules can hold both G6 and H6: a wall goes between them.",
      set: [[41,1]] },
    // 19
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nNo room that follows the rules can hold both A7 and B7: a wall goes between them.",
      set: [[42,1]] },
    // 20
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nNo room that follows the rules can hold both B7 and C7: a wall goes between them.",
      set: [[43,1]] },
    // 21
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nNo room that follows the rules can hold both D7 and E7: a wall goes between them.",
      set: [[45,1]] },
    // 22
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nNo room that follows the rules can hold both F7 and G7: a wall goes between them.",
      set: [[47,1]] },
    // 23
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nNo room that follows the rules can hold both G7 and H7: a wall goes between them.",
      set: [[48,1]] },
    // 24
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nNo room that follows the rules can hold both E8 and F8: a wall goes between them.",
      set: [[53,1]] },
    // 25
    { hint: "Every room that can hold H1 also holds H2: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[56,1]] },
    // 26
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[57,1]] },
    // 27
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[58,1]] },
    // 28
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nNo room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[60,1]] },
    // 29
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nNo room that follows the rules can hold both F1 and F2: a wall goes between them.",
      set: [[61,1]] },
    // 30
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nNo room that follows the rules can hold both G1 and G2: a wall goes between them.",
      set: [[62,1]] },
    // 31
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nNo room that follows the rules can hold both F2 and F3: a wall goes between them.",
      set: [[69,1]] },
    // 32
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nNo room that follows the rules can hold both G2 and G3: a wall goes between them.",
      set: [[70,1]] },
    // 33
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nNo room that follows the rules can hold both H2 and H3: a wall goes between them.",
      set: [[71,1]] },
    // 34
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nNo room that follows the rules can hold both G3 and G4: a wall goes between them.",
      set: [[78,1]] },
    // 35
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[76,1]] },
    // 36
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nNo room that follows the rules can hold both H3 and H4: a wall goes between them.",
      set: [[79,1]] },
    // 37
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[83,1]] },
    // 38
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nNo room that follows the rules can hold both G4 and G5: a wall goes between them.",
      set: [[86,1]] },
    // 39
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nNo room that follows the rules can hold both D5 and D6: a wall goes between them.",
      set: [[91,1]] },
    // 40
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nNo room that follows the rules can hold both E5 and E6: a wall goes between them.",
      set: [[92,1]] },
    // 41
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nNo room that follows the rules can hold both G5 and G6: a wall goes between them.",
      set: [[94,1]] },
    // 42
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nNo room that follows the rules can hold both H5 and H6: a wall goes between them.",
      set: [[95,1]] },
    // 43
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nNo room that follows the rules can hold both E6 and E7: a wall goes between them.",
      set: [[100,1]] },
    // 44
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nNo room that follows the rules can hold both G6 and G7: a wall goes between them.",
      set: [[102,1]] },
    // 45
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nNo room that follows the rules can hold both H6 and H7: a wall goes between them.",
      set: [[103,1]] },
    // 46
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nNo room that follows the rules can hold both E7 and E8: a wall goes between them.",
      set: [[108,1]] },
    // 47
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nNo room that follows the rules can hold both G7 and G8: a wall goes between them.",
      set: [[110,1]] },
    // 48
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nNo room that follows the rules can hold both H7 and H8: a wall goes between them.",
      set: [[111,1]] },
    // 49
    { hint: "From the walls so far:\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nSuppose A6 and A7 share a room. Then:\nNo room that follows the rules can hold both A6 and B6: a wall goes between them.\nNo room that follows the rules can hold both A5 and A6: a wall goes between them.\nNo room that follows the rules can hold both A7 and A8: a wall goes between them.\nNow A6 has no room left that follows the rules.\nSo a wall goes between A6 and A7.",
      set: [[96,1]] },
    // 50
    { hint: "From the walls so far:\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nSuppose A5 and A6 share a room. Then:\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.\nNo room that follows the rules can hold both A6 and B6: a wall goes between them.\nNo room that follows the rules can hold both A4 and A5: a wall goes between them.\nNow A5 has no room left that follows the rules.\nSo a wall goes between A5 and A6.",
      set: [[88,1]] },
    // 51
    { hint: "From the walls so far:\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nSuppose A5 and B5 share a room. Then:\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.\nNo room that follows the rules can hold both A4 and A5: a wall goes between them.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.\nNo room that follows the rules can hold both B5 and B6: a wall goes between them.\nNow A5 has no room left that follows the rules.\nSo a wall goes between A5 and B5.",
      set: [[28,1]] },
    // 52
    { hint: "From the walls so far:\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nSuppose C7 and C8 share a room. Then:\nNo room that follows the rules can hold both C7 and D7: a wall goes between them.\nNo room that follows the rules can hold both B8 and C8: a wall goes between them.\nNo room that follows the rules can hold both C8 and D8: a wall goes between them.\nNo room that follows the rules can hold both C6 and C7: a wall goes between them.\nNow A7 has no room left that follows the rules.\nSo a wall goes between C7 and C8.",
      set: [[106,1]] },
    // 53
    { hint: "From the walls so far:\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nSuppose G8 and H8 share a room. Then:\nNo room that follows the rules can hold both F8 and G8: a wall goes between them.\nNow D8 has no room left that follows the rules.\nSo a wall goes between G8 and H8.",
      set: [[55,1]] },
    // 54
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nNo room that follows the rules can hold both F7 and F8: a wall goes between them.",
      set: [[109,1]] },
    // 55
    { hint: "From the walls so far:\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nSuppose D8 and E8 share a room. Then:\nNo room that follows the rules can hold both C8 and D8: a wall goes between them.\nNo room that follows the rules can hold both D7 and D8: a wall goes between them.\nNow F4 has no room left that follows the rules.\nSo a wall goes between D8 and E8.",
      set: [[52,1]] },
    // 56
    { hint: "From the walls so far:\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nSuppose B5 and C5 share a room. Then:\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.\nNo room that follows the rules can hold both B5 and B6: a wall goes between them.\nNo room that follows the rules can hold both C5 and C6: a wall goes between them.\nNow B8 has no room left that follows the rules.\nSo a wall goes between B5 and C5.",
      set: [[29,1]] },
    // 57
    { hint: "From the walls so far:\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nSuppose B4 and B5 share a room. Then:\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.\nNo room that follows the rules can hold both B5 and B6: a wall goes between them.\nNow B8 has no room left that follows the rules.\nSo a wall goes between B4 and B5.",
      set: [[81,1]] },
    // 58
    { hint: "From the walls so far:\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nSuppose E5 and F5 share a room. Then:\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.\nNo room that follows the rules can hold both F4 and F5: a wall goes between them.\nNo room that follows the rules can hold both F5 and F6: a wall goes between them.\nEvery room that can hold F6 also holds F7: they share a room.\nNow D5 has no room left that follows the rules.\nSo a wall goes between E5 and F5.",
      set: [[32,1]] },
    // 59
    { hint: "From the walls so far:\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nSuppose C6 and D6 share a room. Then:\nNo room that follows the rules can hold both B6 and C6: a wall goes between them.\nNo room that follows the rules can hold both D6 and E6: a wall goes between them.\nNo room that follows the rules can hold both C5 and C6: a wall goes between them.\nNo room that follows the rules can hold both C6 and C7: a wall goes between them.\nNo room that follows the rules can hold both D6 and D7: a wall goes between them.\nNow D7 has no room left that follows the rules.\nSo a wall goes between C6 and D6.",
      set: [[37,1]] },
    // 60
    { hint: "From the walls so far:\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nSuppose C5 and C6 share a room. Then:\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.\nNo room that follows the rules can hold both B6 and C6: a wall goes between them.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.\nNo room that follows the rules can hold both C6 and C7: a wall goes between them.\nNow B8 has no room left that follows the rules.\nSo a wall goes between C5 and C6.",
      set: [[90,1]] },
    // 61
    { hint: "From the walls so far:\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nSuppose E7 and F7 share a room. Then:\nNo room that follows the rules can hold both F6 and F7: a wall goes between them.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.\nNo room that follows the rules can hold both D6 and E6: a wall goes between them.\nNo room that follows the rules can hold both C7 and D7: a wall goes between them.\nNo room that follows the rules can hold both B8 and C8: a wall goes between them.\nNo room that follows the rules can hold both C8 and D8: a wall goes between them.\nNo room that follows the rules can hold both F4 and F5: a wall goes between them.\nEvery room that can hold F5 also holds F6: they share a room.\nNo room that follows the rules can hold both C6 and C7: a wall goes between them.\nEvery room that can hold D6 also holds D7: they share a room.\nNo room that follows the rules can hold both D7 and D8: a wall goes between them.\nNow A7 has no room left that follows the rules.\nSo a wall goes between E7 and F7.",
      set: [[46,1]] },
    // 62
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[16,1]] },
    // 63
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[17,1]] },
    // 64
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[24,1]] },
    // 65
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nNo room that follows the rules can hold both E4 and F4: a wall goes between them.",
      set: [[25,1]] },
    // 66
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[31,1]] },
    // 67
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[68,1]] },
    // 68
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[74,1]] },
    // 69
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nNo room that follows the rules can hold both F3 and F4: a wall goes between them.",
      set: [[77,1]] },
    // 70
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[84,1]] },
    // 71
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nNo room that follows the rules can hold both F5 and F6: a wall goes between them.",
      set: [[93,1]] },
    // 72
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nEvery room that can hold F6 also holds F7: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nNo room that follows the rules can hold both D6 and D7: a wall goes between them.",
      set: [[99,1]] },
    // 73
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nEvery room that can hold F6 also holds F7: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[23,1]] },
    // 74
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nEvery room that can hold F6 also holds F7: they share a room.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[8,1]] },
    // 75
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nEvery room that can hold F6 also holds F7: they share a room.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[14,1]] },
    // 76
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nEvery room that can hold F6 also holds F7: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[66,1]] },
    // 77
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nEvery room that can hold F6 also holds F7: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[67,1]] },
    // 78
    { hint: "From the walls so far:\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\n(4 more pairs that share a room)\nSuppose C5 and D5 share a room. Then:\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.\nNow C1 has no room left that follows the rules.\nSo a wall goes between C5 and D5.",
      set: [[30,1]] },
    // 79
    { hint: "From the walls so far:\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\n(4 more pairs that share a room)\nSuppose C4 and C5 share a room. Then:\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.\nNow C1 has no room left that follows the rules.\nSo a wall goes between C4 and C5.",
      set: [[82,1]] },
    // 80
    { hint: "From the walls so far:\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\n(4 more pairs that share a room)\nSuppose B3 and C3 share a room. Then:\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.\nNow C1 has no room left that follows the rules.\nSo a wall goes between B3 and C3.",
      set: [[15,1]] },
    // 81
    { hint: "From the walls so far:\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\n(4 more pairs that share a room)\nSuppose B4 and C4 share a room. Then:\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.\nNow C1 has no room left that follows the rules.\nSo a wall goes between B4 and C4.",
      set: [[22,1]] },
    // 82
    { hint: "From the walls so far:\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\n(4 more pairs that share a room)\nSuppose C8 and D8 share a room. Then:\nNo room that follows the rules can hold both B8 and C8: a wall goes between them.\nNo room that follows the rules can hold both D7 and D8: a wall goes between them.\nNow C8 has no room left that follows the rules.\nSo a wall goes between C8 and D8.",
      set: [[51,1]] },
    // 83
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nEvery room that can hold F6 also holds F7: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nNo room that follows the rules can hold both A8 and B8: a wall goes between them.",
      set: [[49,1]] },
    // 84
    { hint: "From the walls so far:\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\n(4 more pairs that share a room)\nSuppose D7 and D8 share a room. Then:\nNo room that follows the rules can hold both C7 and D7: a wall goes between them.\nNow B7 has no room left that follows the rules.\nSo a wall goes between D7 and D8.",
      set: [[107,1]] },
    // 85
    { hint: "From the walls so far:\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\n(4 more pairs that share a room)\nSuppose A4 and A5 share a room. Then:\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.\nNow C7 has no room left that follows the rules.\nSo a wall goes between A4 and A5.",
      set: [[80,1]] },
    // 86
    { hint: "From the walls so far:\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\n(4 more pairs that share a room)\nSuppose B7 and B8 share a room. Then:\nNo room that follows the rules can hold both B8 and C8: a wall goes between them.\nNo room that follows the rules can hold both B6 and B7: a wall goes between them.\nNow D6 has no room left that follows the rules.\nSo a wall goes between B7 and B8.",
      set: [[105,1]] },
    // 87
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nEvery room that can hold B8 also holds C8: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nEvery room that can hold F6 also holds F7: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nNo room that follows the rules can hold both B6 and C6: a wall goes between them.",
      set: [[36,1]] },
    // 88
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nEvery room that can hold B8 also holds C8: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nEvery room that can hold F6 also holds F7: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nNo room that follows the rules can hold both C7 and D7: a wall goes between them.",
      set: [[44,1]] },
    // 89
    { hint: "(2 steps: pairs that share a room)\nEvery room that can hold D6 also holds E6: they share a room.\nEvery room that can hold B8 also holds C8: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nEvery room that can hold F6 also holds F7: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nNo room that follows the rules can hold both B6 and B7: a wall goes between them.",
      set: [[97,1]] },
    // 90
    { hint: "(4 steps: pairs that share a room)\nEvery room that can hold F8 also holds G8: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nEvery room that can hold F6 also holds F7: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold C6 also holds C7: they share a room.\nEvery room that can hold A7 also holds A8: they share a room.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[21,1]] },
    // 91
    { hint: "(4 steps: pairs that share a room)\nEvery room that can hold F8 also holds G8: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nEvery room that can hold F6 also holds F7: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold C6 also holds C7: they share a room.\nEvery room that can hold A7 also holds A8: they share a room.\nNo room that follows the rules can hold both A6 and B6: a wall goes between them.",
      set: [[35,1]] },
    // 92
    { hint: "Every room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nEvery room that can hold B8 also holds C8: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nEvery room that can hold F6 also holds F7: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[64,1]] },
    // 93
    { hint: "(1 steps: pairs that share a room)\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nEvery room that can hold B8 also holds C8: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nEvery room that can hold F6 also holds F7: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[73,1]] },
    // 94
    { hint: "From the walls so far:\nEvery room that can hold A1 also holds B1: they share a room.\nEvery room that can hold F2 also holds G2: they share a room.\nEvery room that can hold D6 also holds E6: they share a room.\nEvery room that can hold B8 also holds C8: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\n(9 more pairs that share a room)\nSuppose D1 and D2 share a room. Then:\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.\nEvery room that can hold A3 also holds A4: they share a room.\nNow the rooms are all fixed, but they break the rules.\nSo a wall goes between D1 and D2.",
      set: [[59,1]] },
    // 95
    { hint: "(3 steps: pairs that share a room)\nEvery room that can hold D6 also holds E6: they share a room.\nEvery room that can hold B8 also holds C8: they share a room.\nEvery room that can hold F8 also holds G8: they share a room.\nEvery room that can hold H1 also holds H2: they share a room.\nEvery room that can hold H4 also holds H5: they share a room.\nEvery room that can hold F6 also holds F7: they share a room.\nEvery room that can hold C2 also holds D2: they share a room.\nEvery room that can hold E3 also holds F3: they share a room.\nEvery room that can hold B2 also holds B3: they share a room.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[72,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
