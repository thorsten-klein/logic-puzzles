// Neibadomino, board 05 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('neibadomino', 5, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoibmVpYmFkb21pbm8iLCJkIjp7InIiOjgsImMiOjgsImciOiIwLDAsMCwyLDIsMCwwLDAsMCwwLDAsMCwzLDAsMiwyLDAsMCwwLDAsMCwwLDAsMCw0LDAsMCwwLDEsMCwxLDEsMiwwLDAsMCwxLDAsMCwwLDAsMCwwLDAsMCwxLDAsMCwxLDAsMCwxLDAsMSwwLDEsMSwwLDAsMSwwLDAsMCwxIn19',
  steps: [
    // 1
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD1 has only this room left: D1 E1.\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 2
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE1 has only this room left: D1 E1.\nNo room that follows the rules can hold both E1 and F1: a wall goes between them.",
      set: [[4,1]] },
    // 3
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both F1 and G1: a wall goes between them.",
      set: [[5,1]] },
    // 4
    { hint: "Leave out rooms that leave no room for a cell next to them.\nG1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both G1 and H1: a wall goes between them.",
      set: [[6,1]] },
    // 5
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[9,1]] },
    // 6
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[10,1]] },
    // 7
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF2 has only this room left: E2 F2.\nNo room that follows the rules can hold both F2 and G2: a wall goes between them.",
      set: [[12,1]] },
    // 8
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[17,1]] },
    // 9
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both E3 and F3: a wall goes between them.",
      set: [[18,1]] },
    // 10
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both F3 and G3: a wall goes between them.",
      set: [[19,1]] },
    // 11
    { hint: "Leave out rooms that leave no room for a cell next to them.\nG3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both G3 and H3: a wall goes between them.",
      set: [[20,1]] },
    // 12
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA4 has only this room left: A3 A4.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[21,1]] },
    // 13
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[23,1]] },
    // 14
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[24,1]] },
    // 15
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE4 has only this room left: E4 E5.\nNo room that follows the rules can hold both E4 and F4: a wall goes between them.",
      set: [[25,1]] },
    // 16
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF4 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both F4 and G4: a wall goes between them.",
      set: [[26,1]] },
    // 17
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB5 has only this room left: A5 B5.\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[29,1]] },
    // 18
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD5 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[30,1]] },
    // 19
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD5 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[31,1]] },
    // 20
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE5 has only this room left: E4 E5.\nNo room that follows the rules can hold both E5 and F5: a wall goes between them.",
      set: [[32,1]] },
    // 21
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF5 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both F5 and G5: a wall goes between them.",
      set: [[33,1]] },
    // 22
    { hint: "Leave out rooms that leave no room for a cell next to them.\nG5 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both G5 and H5: a wall goes between them.",
      set: [[34,1]] },
    // 23
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA6 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both A6 and B6: a wall goes between them.",
      set: [[35,1]] },
    // 24
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB6 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B6 and C6: a wall goes between them.",
      set: [[36,1]] },
    // 25
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD6 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C6 and D6: a wall goes between them.",
      set: [[37,1]] },
    // 26
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD6 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D6 and E6: a wall goes between them.",
      set: [[38,1]] },
    // 27
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE6 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both E6 and F6: a wall goes between them.",
      set: [[39,1]] },
    // 28
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF6 has only this room left: F6 F7.\nNo room that follows the rules can hold both F6 and G6: a wall goes between them.",
      set: [[40,1]] },
    // 29
    { hint: "Leave out rooms that leave no room for a cell next to them.\nG6 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both G6 and H6: a wall goes between them.",
      set: [[41,1]] },
    // 30
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA7 has only this room left: A7 A8.\nNo room that follows the rules can hold both A7 and B7: a wall goes between them.",
      set: [[42,1]] },
    // 31
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB7 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B7 and C7: a wall goes between them.",
      set: [[43,1]] },
    // 32
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC7 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C7 and D7: a wall goes between them.",
      set: [[44,1]] },
    // 33
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD7 has only this room left: D7 D8.\nNo room that follows the rules can hold both D7 and E7: a wall goes between them.",
      set: [[45,1]] },
    // 34
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE7 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both E7 and F7: a wall goes between them.",
      set: [[46,1]] },
    // 35
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF7 has only this room left: F6 F7.\nNo room that follows the rules can hold both F7 and G7: a wall goes between them.",
      set: [[47,1]] },
    // 36
    { hint: "Leave out rooms that leave no room for a cell next to them.\nG7 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both G7 and H7: a wall goes between them.",
      set: [[48,1]] },
    // 37
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA8 has only this room left: A7 A8.\nNo room that follows the rules can hold both A8 and B8: a wall goes between them.",
      set: [[49,1]] },
    // 38
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB8 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B8 and C8: a wall goes between them.",
      set: [[50,1]] },
    // 39
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC8 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C8 and D8: a wall goes between them.",
      set: [[51,1]] },
    // 40
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD8 has only this room left: D7 D8.\nNo room that follows the rules can hold both D8 and E8: a wall goes between them.",
      set: [[52,1]] },
    // 41
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE8 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both E8 and F8: a wall goes between them.",
      set: [[53,1]] },
    // 42
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF8 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both F8 and G8: a wall goes between them.",
      set: [[54,1]] },
    // 43
    { hint: "Leave out rooms that leave no room for a cell next to them.\nG8 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both G8 and H8: a wall goes between them.",
      set: [[55,1]] },
    // 44
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD1 has only this room left: D1 E1.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[59,1]] },
    // 45
    { hint: "D1 has only this room left: D1 E1.\nEvery room that can hold D1 also holds E1: they share a room.",
      set: [[3,2]] },
    // 46
    { hint: "E1 has only this room left: D1 E1.\nNo room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[60,1]] },
    // 47
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both F1 and F2: a wall goes between them.",
      set: [[61,1]] },
    // 48
    { hint: "Leave out rooms that leave no room for a cell next to them.\nG1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both G1 and G2: a wall goes between them.",
      set: [[62,1]] },
    // 49
    { hint: "Leave out rooms that leave no room for a cell next to them.\nH1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both H1 and H2: a wall goes between them.",
      set: [[63,1]] },
    // 50
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[67,1]] },
    // 51
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE2 has only this room left: E2 F2.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[68,1]] },
    // 52
    { hint: "E2 has only this room left: E2 F2.\nEvery room that can hold E2 also holds F2: they share a room.",
      set: [[11,2]] },
    // 53
    { hint: "F2 has only this room left: E2 F2.\nNo room that follows the rules can hold both F2 and F3: a wall goes between them.",
      set: [[69,1]] },
    // 54
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 55
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[58,1]] },
    // 56
    { hint: "Leave out rooms that leave no room for a cell next to them.\nG2 has only this room left: G2 H2.\nNo room that follows the rules can hold both G2 and G3: a wall goes between them.",
      set: [[70,1]] },
    // 57
    { hint: "G2 has only this room left: G2 H2.\nEvery room that can hold G2 also holds H2: they share a room.",
      set: [[13,2]] },
    // 58
    { hint: "H2 has only this room left: G2 H2.\nNo room that follows the rules can hold both H2 and H3: a wall goes between them.",
      set: [[71,1]] },
    // 59
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB4 has only these rooms left: none (it stays outside), or B4 C4.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[73,1]] },
    // 60
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[75,1]] },
    // 61
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[76,1]] },
    // 62
    { hint: "E4 has only this room left: E4 E5.\nEvery room that can hold E4 also holds E5: they share a room.",
      set: [[84,2]] },
    // 63
    { hint: "E5 has only this room left: E4 E5.\nNo room that follows the rules can hold both E5 and E6: a wall goes between them.",
      set: [[92,1]] },
    // 64
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both F3 and F4: a wall goes between them.",
      set: [[77,1]] },
    // 65
    { hint: "Leave out rooms that leave no room for a cell next to them.\nG3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both G3 and G4: a wall goes between them.",
      set: [[78,1]] },
    // 66
    { hint: "Leave out rooms that leave no room for a cell next to them.\nH3 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both H3 and H4: a wall goes between them.",
      set: [[79,1]] },
    // 67
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA4 has only this room left: A3 A4.\nNo room that follows the rules can hold both A4 and A5: a wall goes between them.",
      set: [[80,1]] },
    // 68
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only this room left: A3 A4.\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[14,1]] },
    // 69
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB4 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[22,1]] },
    // 70
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA3 has only this room left: A3 A4.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[64,1]] },
    // 71
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB3 has only these rooms left: none (it stays outside), or B3 C3.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[65,1]] },
    // 72
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC4 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[74,1]] },
    // 73
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB4 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[81,1]] },
    // 74
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA1 has only this room left: A1 A2.\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 75
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA2 has only this room left: A1 A2.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[7,1]] },
    // 76
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[8,1]] },
    // 77
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC3 has only this room left: B3 C3.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[16,1]] },
    // 78
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB1 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[57,1]] },
    // 79
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC2 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[66,1]] },
    // 80
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC4 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[82,1]] },
    // 81
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD4 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[83,1]] },
    // 82
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF4 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both F4 and F5: a wall goes between them.",
      set: [[85,1]] },
    // 83
    { hint: "Leave out rooms that leave no room for a cell next to them.\nG4 has only this room left: G4 H4.\nNo room that follows the rules can hold both G4 and G5: a wall goes between them.",
      set: [[86,1]] },
    // 84
    { hint: "G4 has only this room left: G4 H4.\nEvery room that can hold G4 also holds H4: they share a room.",
      set: [[27,2]] },
    // 85
    { hint: "H4 has only this room left: G4 H4.\nNo room that follows the rules can hold both H4 and H5: a wall goes between them.",
      set: [[87,1]] },
    // 86
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA5 has only this room left: A5 B5.\nNo room that follows the rules can hold both A5 and A6: a wall goes between them.",
      set: [[88,1]] },
    // 87
    { hint: "A5 has only this room left: A5 B5.\nEvery room that can hold A5 also holds B5: they share a room.",
      set: [[28,2]] },
    // 88
    { hint: "B5 has only this room left: A5 B5.\nNo room that follows the rules can hold both B5 and B6: a wall goes between them.",
      set: [[89,1]] },
    // 89
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC5 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C5 and C6: a wall goes between them.",
      set: [[90,1]] },
    // 90
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD5 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D5 and D6: a wall goes between them.",
      set: [[91,1]] },
    // 91
    { hint: "Leave out rooms that leave no room for a cell next to them.\nF5 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both F5 and F6: a wall goes between them.",
      set: [[93,1]] },
    // 92
    { hint: "F6 has only this room left: F6 F7.\nEvery room that can hold F6 also holds F7: they share a room.",
      set: [[101,2]] },
    // 93
    { hint: "F7 has only this room left: F6 F7.\nNo room that follows the rules can hold both F7 and F8: a wall goes between them.",
      set: [[109,1]] },
    // 94
    { hint: "Leave out rooms that leave no room for a cell next to them.\nG5 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both G5 and G6: a wall goes between them.",
      set: [[94,1]] },
    // 95
    { hint: "Leave out rooms that leave no room for a cell next to them.\nH5 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both H5 and H6: a wall goes between them.",
      set: [[95,1]] },
    // 96
    { hint: "Leave out rooms that leave no room for a cell next to them.\nA6 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both A6 and A7: a wall goes between them.",
      set: [[96,1]] },
    // 97
    { hint: "A7 has only this room left: A7 A8.\nEvery room that can hold A7 also holds A8: they share a room.",
      set: [[104,2]] },
    // 98
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB6 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B6 and B7: a wall goes between them.",
      set: [[97,1]] },
    // 99
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC6 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C6 and C7: a wall goes between them.",
      set: [[98,1]] },
    // 100
    { hint: "Leave out rooms that leave no room for a cell next to them.\nD6 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both D6 and D7: a wall goes between them.",
      set: [[99,1]] },
    // 101
    { hint: "D7 has only this room left: D7 D8.\nEvery room that can hold D7 also holds D8: they share a room.",
      set: [[107,2]] },
    // 102
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE6 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both E6 and E7: a wall goes between them.",
      set: [[100,1]] },
    // 103
    { hint: "Leave out rooms that leave no room for a cell next to them.\nG6 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both G6 and G7: a wall goes between them.",
      set: [[102,1]] },
    // 104
    { hint: "Leave out rooms that leave no room for a cell next to them.\nH6 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both H6 and H7: a wall goes between them.",
      set: [[103,1]] },
    // 105
    { hint: "H7 has only this room left: H7 H8.\nEvery room that can hold H7 also holds H8: they share a room.",
      set: [[111,2]] },
    // 106
    { hint: "Leave out rooms that leave no room for a cell next to them.\nB7 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both B7 and B8: a wall goes between them.",
      set: [[105,1]] },
    // 107
    { hint: "Leave out rooms that leave no room for a cell next to them.\nC7 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both C7 and C8: a wall goes between them.",
      set: [[106,1]] },
    // 108
    { hint: "Leave out rooms that leave no room for a cell next to them.\nE7 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both E7 and E8: a wall goes between them.",
      set: [[108,1]] },
    // 109
    { hint: "Leave out rooms that leave no room for a cell next to them.\nG7 has only this room left: none (it stays outside).\nNo room that follows the rules can hold both G7 and G8: a wall goes between them.",
      set: [[110,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
