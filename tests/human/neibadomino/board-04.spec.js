// Neibadomino, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('neibadomino', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoibmVpYmFkb21pbm8iLCJkIjp7InIiOjcsImMiOjcsImciOiIwLDIsMCwwLDMsMCwwLDAsMCwwLDAsMCwwLDAsMSwwLDAsMCwyLDAsMiwxLDAsMCwwLDAsMCwwLDAsMCwwLDAsMSwwLDEsMCwxLDEsMCwxLDAsMCwwLDAsMCwwLDAsMCwwIn19',
  steps: [
    // 1
    { hint: "No room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[6,1]] },
    // 2
    { hint: "No room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[9,1]] },
    // 3
    { hint: "No room that follows the rules can hold both F2 and G2: a wall goes between them.",
      set: [[11,1]] },
    // 4
    { hint: "No room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[12,1]] },
    // 5
    { hint: "No room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[13,1]] },
    // 6
    { hint: "No room that follows the rules can hold both E3 and F3: a wall goes between them.",
      set: [[16,1]] },
    // 7
    { hint: "No room that follows the rules can hold both F3 and G3: a wall goes between them.",
      set: [[17,1]] },
    // 8
    { hint: "No room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[18,1]] },
    // 9
    { hint: "No room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[19,1]] },
    // 10
    { hint: "No room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[21,1]] },
    // 11
    { hint: "No room that follows the rules can hold both E4 and F4: a wall goes between them.",
      set: [[22,1]] },
    // 12
    { hint: "No room that follows the rules can hold both F4 and G4: a wall goes between them.",
      set: [[23,1]] },
    // 13
    { hint: "No room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[24,1]] },
    // 14
    { hint: "No room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[25,1]] },
    // 15
    { hint: "No room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[26,1]] },
    // 16
    { hint: "No room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[27,1]] },
    // 17
    { hint: "No room that follows the rules can hold both E5 and F5: a wall goes between them.",
      set: [[28,1]] },
    // 18
    { hint: "No room that follows the rules can hold both F5 and G5: a wall goes between them.",
      set: [[29,1]] },
    // 19
    { hint: "No room that follows the rules can hold both A6 and B6: a wall goes between them.",
      set: [[30,1]] },
    // 20
    { hint: "Every room that can hold B6 also holds C6: they share a room.\nNo room that follows the rules can hold both C6 and D6: a wall goes between them.",
      set: [[32,1]] },
    // 21
    { hint: "Every room that can hold B6 also holds C6: they share a room.\nNo room that follows the rules can hold both D6 and E6: a wall goes between them.",
      set: [[33,1]] },
    // 22
    { hint: "Every room that can hold B6 also holds C6: they share a room.\nNo room that follows the rules can hold both E6 and F6: a wall goes between them.",
      set: [[34,1]] },
    // 23
    { hint: "Every room that can hold B6 also holds C6: they share a room.\nNo room that follows the rules can hold both F6 and G6: a wall goes between them.",
      set: [[35,1]] },
    // 24
    { hint: "Every room that can hold B6 also holds C6: they share a room.\nNo room that follows the rules can hold both A7 and B7: a wall goes between them.",
      set: [[36,1]] },
    // 25
    { hint: "Every room that can hold B6 also holds C6: they share a room.\nNo room that follows the rules can hold both B7 and C7: a wall goes between them.",
      set: [[37,1]] },
    // 26
    { hint: "Every room that can hold B6 also holds C6: they share a room.\nNo room that follows the rules can hold both C7 and D7: a wall goes between them.",
      set: [[38,1]] },
    // 27
    { hint: "Every room that can hold B6 also holds C6: they share a room.\nNo room that follows the rules can hold both D7 and E7: a wall goes between them.",
      set: [[39,1]] },
    // 28
    { hint: "Every room that can hold B6 also holds C6: they share a room.\nNo room that follows the rules can hold both E7 and F7: a wall goes between them.",
      set: [[40,1]] },
    // 29
    { hint: "Every room that can hold B6 also holds C6: they share a room.\nNo room that follows the rules can hold both F7 and G7: a wall goes between them.",
      set: [[41,1]] },
    // 30
    { hint: "Every room that can hold B6 also holds C6: they share a room.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[42,1]] },
    // 31
    { hint: "Every room that can hold B6 also holds C6: they share a room.\nNo room that follows the rules can hold both G1 and G2: a wall goes between them.",
      set: [[48,1]] },
    // 32
    { hint: "Every room that can hold B6 also holds C6: they share a room.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[49,1]] },
    // 33
    { hint: "Every room that can hold A3 also holds A4: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[50,1]] },
    // 34
    { hint: "Every room that can hold A3 also holds A4: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[52,1]] },
    // 35
    { hint: "Every room that can hold A3 also holds A4: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nNo room that follows the rules can hold both F2 and F3: a wall goes between them.",
      set: [[54,1]] },
    // 36
    { hint: "Every room that can hold A3 also holds A4: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[57,1]] },
    // 37
    { hint: "Every room that can hold A3 also holds A4: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[60,1]] },
    // 38
    { hint: "Every room that can hold A3 also holds A4: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nNo room that follows the rules can hold both G3 and G4: a wall goes between them.",
      set: [[62,1]] },
    // 39
    { hint: "Every room that can hold A3 also holds A4: they share a room.\nNo room that follows the rules can hold both F1 and G1: a wall goes between them.",
      set: [[5,1]] },
    // 40
    { hint: "Every room that can hold A3 also holds A4: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nNo room that follows the rules can hold both F1 and F2: a wall goes between them.",
      set: [[47,1]] },
    // 41
    { hint: "Every room that can hold A3 also holds A4: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nNo room that follows the rules can hold both A4 and A5: a wall goes between them.",
      set: [[63,1]] },
    // 42
    { hint: "Every room that can hold A3 also holds A4: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[64,1]] },
    // 43
    { hint: "Every room that can hold A3 also holds A4: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[65,1]] },
    // 44
    { hint: "Every room that can hold A3 also holds A4: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[66,1]] },
    // 45
    { hint: "Every room that can hold A3 also holds A4: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[67,1]] },
    // 46
    { hint: "Every room that can hold A3 also holds A4: they share a room.\nEvery room that can hold E5 also holds E6: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nNo room that follows the rules can hold both F4 and F5: a wall goes between them.",
      set: [[68,1]] },
    // 47
    { hint: "Every room that can hold A3 also holds A4: they share a room.\nEvery room that can hold E5 also holds E6: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nNo room that follows the rules can hold both G4 and G5: a wall goes between them.",
      set: [[69,1]] },
    // 48
    { hint: "Every room that can hold A3 also holds A4: they share a room.\nEvery room that can hold E5 also holds E6: they share a room.\nEvery room that can hold G5 also holds G6: they share a room.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[14,1]] },
    // 49
    { hint: "Every room that can hold A3 also holds A4: they share a room.\nEvery room that can hold E5 also holds E6: they share a room.\nEvery room that can hold G5 also holds G6: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[20,1]] },
    // 50
    { hint: "Every room that can hold A3 also holds A4: they share a room.\nEvery room that can hold E5 also holds E6: they share a room.\nEvery room that can hold G5 also holds G6: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[53,1]] },
    // 51
    { hint: "Every room that can hold A3 also holds A4: they share a room.\nEvery room that can hold E5 also holds E6: they share a room.\nEvery room that can hold G5 also holds G6: they share a room.\nNo room that follows the rules can hold both E1 and F1: a wall goes between them.",
      set: [[4,1]] },
    // 52
    { hint: "Every room that can hold A3 also holds A4: they share a room.\nEvery room that can hold E5 also holds E6: they share a room.\nEvery room that can hold G5 also holds G6: they share a room.\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 53
    { hint: "Every room that can hold A3 also holds A4: they share a room.\nEvery room that can hold E5 also holds E6: they share a room.\nEvery room that can hold G5 also holds G6: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[45,1]] },
    // 54
    { hint: "Every room that can hold A3 also holds A4: they share a room.\nEvery room that can hold E5 also holds E6: they share a room.\nEvery room that can hold G5 also holds G6: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nNo room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[46,1]] },
    // 55
    { hint: "Every room that can hold A3 also holds A4: they share a room.\nEvery room that can hold E5 also holds E6: they share a room.\nEvery room that can hold G5 also holds G6: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.",
      set: [[7,1]] },
    // 56
    { hint: "Every room that can hold A3 also holds A4: they share a room.\nEvery room that can hold E5 also holds E6: they share a room.\nEvery room that can hold G5 also holds G6: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[8,1]] },
    // 57
    { hint: "Every room that can hold A3 also holds A4: they share a room.\nEvery room that can hold E5 also holds E6: they share a room.\nEvery room that can hold G5 also holds G6: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[43,1]] },
    // 58
    { hint: "Every room that can hold A3 also holds A4: they share a room.\nEvery room that can hold E5 also holds E6: they share a room.\nEvery room that can hold G5 also holds G6: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[51,1]] },
    // 59
    { hint: "Every room that can hold A3 also holds A4: they share a room.\nEvery room that can hold E5 also holds E6: they share a room.\nEvery room that can hold G5 also holds G6: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[59,1]] },
    // 60
    { hint: "Every room that can hold A3 also holds A4: they share a room.\nEvery room that can hold E5 also holds E6: they share a room.\nEvery room that can hold G5 also holds G6: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nNo room that follows the rules can hold both F3 and F4: a wall goes between them.",
      set: [[61,1]] },
    // 61
    { hint: "Every room that can hold A3 also holds A4: they share a room.\nEvery room that can hold E5 also holds E6: they share a room.\nEvery room that can hold G5 also holds G6: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nNo room that follows the rules can hold both A5 and A6: a wall goes between them.",
      set: [[70,1]] },
    // 62
    { hint: "Every room that can hold A3 also holds A4: they share a room.\nEvery room that can hold E5 also holds E6: they share a room.\nEvery room that can hold G5 also holds G6: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nNo room that follows the rules can hold both B5 and B6: a wall goes between them.",
      set: [[71,1]] },
    // 63
    { hint: "Every room that can hold A3 also holds A4: they share a room.\nEvery room that can hold E5 also holds E6: they share a room.\nEvery room that can hold G5 also holds G6: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nNo room that follows the rules can hold both C5 and C6: a wall goes between them.",
      set: [[72,1]] },
    // 64
    { hint: "Every room that can hold A3 also holds A4: they share a room.\nEvery room that can hold E5 also holds E6: they share a room.\nEvery room that can hold G5 also holds G6: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nNo room that follows the rules can hold both D5 and D6: a wall goes between them.",
      set: [[73,1]] },
    // 65
    { hint: "Every room that can hold A3 also holds A4: they share a room.\nEvery room that can hold E5 also holds E6: they share a room.\nEvery room that can hold G5 also holds G6: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nNo room that follows the rules can hold both F5 and F6: a wall goes between them.",
      set: [[75,1]] },
    // 66
    { hint: "Every room that can hold A3 also holds A4: they share a room.\nEvery room that can hold E5 also holds E6: they share a room.\nEvery room that can hold G5 also holds G6: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nNo room that follows the rules can hold both A6 and A7: a wall goes between them.",
      set: [[77,1]] },
    // 67
    { hint: "Every room that can hold A3 also holds A4: they share a room.\nEvery room that can hold E5 also holds E6: they share a room.\nEvery room that can hold G5 also holds G6: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nNo room that follows the rules can hold both B6 and B7: a wall goes between them.",
      set: [[78,1]] },
    // 68
    { hint: "Every room that can hold B6 also holds C6: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold E5 also holds E6: they share a room.\nEvery room that can hold G5 also holds G6: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nNo room that follows the rules can hold both C6 and C7: a wall goes between them.",
      set: [[79,1]] },
    // 69
    { hint: "Every room that can hold B6 also holds C6: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold E5 also holds E6: they share a room.\nEvery room that can hold G5 also holds G6: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nNo room that follows the rules can hold both D6 and D7: a wall goes between them.",
      set: [[80,1]] },
    // 70
    { hint: "Every room that can hold B6 also holds C6: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold E5 also holds E6: they share a room.\nEvery room that can hold G5 also holds G6: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nNo room that follows the rules can hold both E6 and E7: a wall goes between them.",
      set: [[81,1]] },
    // 71
    { hint: "Every room that can hold B6 also holds C6: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold E5 also holds E6: they share a room.\nEvery room that can hold G5 also holds G6: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nNo room that follows the rules can hold both F6 and F7: a wall goes between them.",
      set: [[82,1]] },
    // 72
    { hint: "Every room that can hold B6 also holds C6: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold E5 also holds E6: they share a room.\nEvery room that can hold G5 also holds G6: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nNo room that follows the rules can hold both G6 and G7: a wall goes between them.",
      set: [[83,1]] },
    // 73
    { hint: "Every room that can hold B6 also holds C6: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold E5 also holds E6: they share a room.\nEvery room that can hold G5 also holds G6: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[44,1]] },
    // 74
    { hint: "Every room that can hold B6 also holds C6: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold E5 also holds E6: they share a room.\nEvery room that can hold G5 also holds G6: they share a room.\nNo room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 75
    { hint: "Every room that can hold B1 also holds C1: they share a room.\nEvery room that can hold B6 also holds C6: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold E5 also holds E6: they share a room.\nEvery room that can hold G5 also holds G6: they share a room.\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold E2 also holds F2: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold G2 also holds G3: they share a room.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[58,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
