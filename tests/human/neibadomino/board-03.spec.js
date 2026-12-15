// Neibadomino, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('neibadomino', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibmVpYmFkb21pbm8iLCJkIjp7InIiOjYsImMiOjYsImciOiIxLDAsMCwxLDEsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDIsMCwwLDAsMCwwLDAsMSwwLDMsMCwwLDAsMCwwLDMsMiwwLDAsMCJ9fQ',
  steps: [
    // 1
    { hint: "No room that follows the rules can hold both B1 and C1: a wall goes between them.",
      set: [[1,1]] },
    // 2
    { hint: "No room that follows the rules can hold both C1 and D1: a wall goes between them.",
      set: [[2,1]] },
    // 3
    { hint: "Every room that can hold D1 also holds E1: they share a room.\nNo room that follows the rules can hold both E1 and F1: a wall goes between them.",
      set: [[4,1]] },
    // 4
    { hint: "Every room that can hold D1 also holds E1: they share a room.\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.",
      set: [[5,1]] },
    // 5
    { hint: "Every room that can hold D1 also holds E1: they share a room.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[7,1]] },
    // 6
    { hint: "Every room that can hold D1 also holds E1: they share a room.\nNo room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[8,1]] },
    // 7
    { hint: "Every room that can hold D1 also holds E1: they share a room.\nNo room that follows the rules can hold both E2 and F2: a wall goes between them.",
      set: [[9,1]] },
    // 8
    { hint: "Every room that can hold D1 also holds E1: they share a room.\nNo room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[12,1]] },
    // 9
    { hint: "Every room that can hold D1 also holds E1: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nNo room that follows the rules can hold both E3 and F3: a wall goes between them.",
      set: [[14,1]] },
    // 10
    { hint: "Every room that can hold D1 also holds E1: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[18,1]] },
    // 11
    { hint: "Every room that can hold D1 also holds E1: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nNo room that follows the rules can hold both E4 and F4: a wall goes between them.",
      set: [[19,1]] },
    // 12
    { hint: "Every room that can hold D1 also holds E1: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nNo room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[20,1]] },
    // 13
    { hint: "Every room that can hold D1 also holds E1: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[21,1]] },
    // 14
    { hint: "Every room that can hold D1 also holds E1: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[22,1]] },
    // 15
    { hint: "Every room that can hold D1 also holds E1: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[23,1]] },
    // 16
    { hint: "Every room that can hold D1 also holds E1: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nNo room that follows the rules can hold both E5 and F5: a wall goes between them.",
      set: [[24,1]] },
    // 17
    { hint: "Every room that can hold D1 also holds E1: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nNo room that follows the rules can hold both A6 and B6: a wall goes between them.",
      set: [[25,1]] },
    // 18
    { hint: "Every room that can hold D1 also holds E1: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nNo room that follows the rules can hold both B6 and C6: a wall goes between them.",
      set: [[26,1]] },
    // 19
    { hint: "Every room that can hold D1 also holds E1: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nNo room that follows the rules can hold both D6 and E6: a wall goes between them.",
      set: [[28,1]] },
    // 20
    { hint: "Every room that can hold D1 also holds E1: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nNo room that follows the rules can hold both E6 and F6: a wall goes between them.",
      set: [[29,1]] },
    // 21
    { hint: "Every room that can hold D1 also holds E1: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nNo room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[31,1]] },
    // 22
    { hint: "Every room that can hold D1 also holds E1: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[32,1]] },
    // 23
    { hint: "Every room that can hold D1 also holds E1: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[33,1]] },
    // 24
    { hint: "Every room that can hold D1 also holds E1: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nNo room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[34,1]] },
    // 25
    { hint: "Every room that can hold D1 also holds E1: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nNo room that follows the rules can hold both F1 and F2: a wall goes between them.",
      set: [[35,1]] },
    // 26
    { hint: "Every room that can hold D1 also holds E1: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nNo room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[36,1]] },
    // 27
    { hint: "Every room that can hold D1 also holds E1: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.",
      set: [[39,1]] },
    // 28
    { hint: "Every room that can hold D1 also holds E1: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.",
      set: [[40,1]] },
    // 29
    { hint: "Every room that can hold D1 also holds E1: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nNo room that follows the rules can hold both F2 and F3: a wall goes between them.",
      set: [[41,1]] },
    // 30
    { hint: "Every room that can hold D1 also holds E1: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[45,1]] },
    // 31
    { hint: "Every room that can hold D1 also holds E1: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.",
      set: [[46,1]] },
    // 32
    { hint: "Every room that can hold D1 also holds E1: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nNo room that follows the rules can hold both F3 and F4: a wall goes between them.",
      set: [[47,1]] },
    // 33
    { hint: "Every room that can hold D1 also holds E1: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[49,1]] },
    // 34
    { hint: "Every room that can hold D1 also holds E1: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold B5 also holds B6: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[50,1]] },
    // 35
    { hint: "Every room that can hold D1 also holds E1: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold B5 also holds B6: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[51,1]] },
    // 36
    { hint: "Every room that can hold D1 also holds E1: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold B5 also holds B6: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[52,1]] },
    // 37
    { hint: "Every room that can hold D1 also holds E1: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold B5 also holds B6: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nNo room that follows the rules can hold both A5 and A6: a wall goes between them.",
      set: [[54,1]] },
    // 38
    { hint: "Every room that can hold D1 also holds E1: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold B5 also holds B6: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nNo room that follows the rules can hold both C5 and C6: a wall goes between them.",
      set: [[56,1]] },
    // 39
    { hint: "Every room that can hold D1 also holds E1: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold B5 also holds B6: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nNo room that follows the rules can hold both D5 and D6: a wall goes between them.",
      set: [[57,1]] },
    // 40
    { hint: "Every room that can hold D1 also holds E1: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold B5 also holds B6: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nNo room that follows the rules can hold both E5 and E6: a wall goes between them.",
      set: [[58,1]] },
    // 41
    { hint: "Every room that can hold D1 also holds E1: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold B5 also holds B6: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nNo room that follows the rules can hold both F5 and F6: a wall goes between them.",
      set: [[59,1]] },
    // 42
    { hint: "From the walls so far:\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold B5 also holds B6: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nSuppose B2 and C2 share a room. Then:\nNo room that follows the rules can hold both B2 and B3: a wall goes between them.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.\nNow A1 has no room left that follows the rules.\nSo a wall goes between B2 and C2.",
      set: [[6,1]] },
    // 43
    { hint: "From the walls so far:\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold B5 also holds B6: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nSuppose B2 and B3 share a room. Then:\nNo room that follows the rules can hold both A3 and B3: a wall goes between them.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.\nNow A1 has no room left that follows the rules.\nSo a wall goes between B2 and B3.",
      set: [[37,1]] },
    // 44
    { hint: "From the walls so far:\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold B5 also holds B6: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nSuppose C4 and D4 share a room. Then:\nNo room that follows the rules can hold both B4 and C4: a wall goes between them.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.\nNow C4 has no room left that follows the rules.\nSo a wall goes between C4 and D4.",
      set: [[17,1]] },
    // 45
    { hint: "Every room that can hold D1 also holds E1: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold B5 also holds B6: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[43,1]] },
    // 46
    { hint: "From the walls so far:\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold B5 also holds B6: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nSuppose A3 and B3 share a room. Then:\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.\nNow B5 has no room left that follows the rules.\nSo a wall goes between A3 and B3.",
      set: [[10,1]] },
    // 47
    { hint: "From the walls so far:\nEvery room that can hold D1 also holds E1: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold B5 also holds B6: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nSuppose A4 and A5 share a room. Then:\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.\nNo room that follows the rules can hold both A3 and A4: a wall goes between them.\nNow C3 has no room left that follows the rules.\nSo a wall goes between A4 and A5.",
      set: [[48,1]] },
    // 48
    { hint: "Every room that can hold D1 also holds E1: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold B5 also holds B6: they share a room.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.",
      set: [[11,1]] },
    // 49
    { hint: "Every room that can hold D1 also holds E1: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold B5 also holds B6: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nNo room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[15,1]] },
    // 50
    { hint: "Every room that can hold D1 also holds E1: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold B5 also holds B6: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[44,1]] },
    // 51
    { hint: "Every room that can hold D1 also holds E1: they share a room.\nEvery room that can hold C6 also holds D6: they share a room.\nEvery room that can hold F4 also holds F5: they share a room.\nEvery room that can hold B5 also holds B6: they share a room.\nEvery room that can hold D3 also holds E3: they share a room.\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold A1 also holds B1: they share a room.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.",
      set: [[30,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
