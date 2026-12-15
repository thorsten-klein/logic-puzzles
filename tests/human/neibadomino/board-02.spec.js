// Neibadomino, board 02 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('neibadomino', 2, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoibmVpYmFkb21pbm8iLCJkIjp7InIiOjUsImMiOjUsImciOiIwLDAsMCwwLDAsMiwzLDAsNCwyLDAsMCwwLDAsMCwxLDAsMCwyLDAsMSwwLDAsMiwwIn19',
  steps: [
    // 1
    { hint: "No room that follows the rules can hold both A1 and B1: a wall goes between them.",
      set: [[0,1]] },
    // 2
    { hint: "No room that follows the rules can hold both D1 and E1: a wall goes between them.",
      set: [[3,1]] },
    // 3
    { hint: "No room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[7,1]] },
    // 4
    { hint: "No room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[8,1]] },
    // 5
    { hint: "No room that follows the rules can hold both C3 and D3: a wall goes between them.",
      set: [[10,1]] },
    // 6
    { hint: "No room that follows the rules can hold both D3 and E3: a wall goes between them.",
      set: [[11,1]] },
    // 7
    { hint: "No room that follows the rules can hold both A4 and B4: a wall goes between them.",
      set: [[12,1]] },
    // 8
    { hint: "No room that follows the rules can hold both B4 and C4: a wall goes between them.",
      set: [[13,1]] },
    // 9
    { hint: "No room that follows the rules can hold both C4 and D4: a wall goes between them.",
      set: [[14,1]] },
    // 10
    { hint: "No room that follows the rules can hold both D4 and E4: a wall goes between them.",
      set: [[15,1]] },
    // 11
    { hint: "No room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[16,1]] },
    // 12
    { hint: "No room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[17,1]] },
    // 13
    { hint: "No room that follows the rules can hold both C5 and D5: a wall goes between them.",
      set: [[18,1]] },
    // 14
    { hint: "No room that follows the rules can hold both D5 and E5: a wall goes between them.",
      set: [[19,1]] },
    // 15
    { hint: "No room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[21,1]] },
    // 16
    { hint: "No room that follows the rules can hold both D1 and D2: a wall goes between them.",
      set: [[23,1]] },
    // 17
    { hint: "No room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[25,1]] },
    // 18
    { hint: "No room that follows the rules can hold both C2 and C3: a wall goes between them.",
      set: [[27,1]] },
    // 19
    { hint: "No room that follows the rules can hold both A3 and A4: a wall goes between them.",
      set: [[30,1]] },
    // 20
    { hint: "Every room that can hold A4 also holds A5: they share a room.\nNo room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[31,1]] },
    // 21
    { hint: "Every room that can hold A4 also holds A5: they share a room.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.",
      set: [[33,1]] },
    // 22
    { hint: "Every room that can hold A4 also holds A5: they share a room.\nEvery room that can hold D4 also holds D5: they share a room.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[36,1]] },
    // 23
    { hint: "Every room that can hold A4 also holds A5: they share a room.\nEvery room that can hold D4 also holds D5: they share a room.\nNo room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[37,1]] },
    // 24
    { hint: "Every room that can hold A4 also holds A5: they share a room.\nEvery room that can hold D4 also holds D5: they share a room.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[39,1]] },
    // 25
    { hint: "From the walls so far:\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold D4 also holds D5: they share a room.\nSuppose E3 and E4 share a room. Then:\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.\nNow C1 has no room left that follows the rules.\nSo a wall goes between E3 and E4.",
      set: [[34,1]] },
    // 26
    { hint: "From the walls so far:\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold D4 also holds D5: they share a room.\nSuppose B1 and C1 share a room. Then:\nNo room that follows the rules can hold both C1 and D1: a wall goes between them.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.\nNow B1 has no room left that follows the rules.\nSo a wall goes between B1 and C1.",
      set: [[1,1]] },
    // 27
    { hint: "From the walls so far:\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold D4 also holds D5: they share a room.\nSuppose C1 and D1 share a room. Then:\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.\nNow C1 has no room left that follows the rules.\nSo a wall goes between C1 and D1.",
      set: [[2,1]] },
    // 28
    { hint: "From the walls so far:\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold D4 also holds D5: they share a room.\nSuppose B2 and B3 share a room. Then:\nNo room that follows the rules can hold both A2 and B2: a wall goes between them.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.\nNo room that follows the rules can hold both B3 and C3: a wall goes between them.\nNow C2 has no room left that follows the rules.\nSo a wall goes between B2 and B3.",
      set: [[26,1]] },
    // 29
    { hint: "From the walls so far:\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold D4 also holds D5: they share a room.\nSuppose B3 and C3 share a room. Then:\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.\nEvery room that can hold A2 also holds B2: they share a room.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.\nNo room that follows the rules can hold both C1 and C2: a wall goes between them.\nEvery room that can hold E1 also holds E2: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.\nNow the rooms are all fixed, but they break the rules.\nSo a wall goes between B3 and C3.",
      set: [[9,1]] },
    // 30
    { hint: "From the walls so far:\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold D4 also holds D5: they share a room.\nSuppose C1 and C2 share a room. Then:\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold A2 also holds B2: they share a room.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.\nEvery room that can hold E1 also holds E2: they share a room.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.\nNow the rooms are all fixed, but they break the rules.\nSo a wall goes between C1 and C2.",
      set: [[22,1]] },
    // 31
    { hint: "From the walls so far:\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold D4 also holds D5: they share a room.\nSuppose E2 and E3 share a room. Then:\nNo room that follows the rules can hold both E1 and E2: a wall goes between them.\nEvery room that can hold A2 also holds B2: they share a room.\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.\nEvery room that can hold C2 also holds D2: they share a room.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.\nEvery room that can hold C3 also holds C4: they share a room.\nNow the rooms are all fixed, but they break the rules.\nSo a wall goes between E2 and E3.",
      set: [[29,1]] },
    // 32
    { hint: "From the walls so far:\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold D4 also holds D5: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nSuppose A2 and B2 share a room. Then:\nNo room that follows the rules can hold both B2 and C2: a wall goes between them.\nEvery room that can hold C2 also holds D2: they share a room.\nNo room that follows the rules can hold both A1 and A2: a wall goes between them.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.\nEvery room that can hold C3 also holds C4: they share a room.\nNow the rooms are all fixed, but they break the rules.\nSo a wall goes between A2 and B2.",
      set: [[4,1]] },
    // 33
    { hint: "Every room that can hold B2 also holds C2: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold D4 also holds D5: they share a room.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.",
      set: [[6,1]] },
    // 34
    { hint: "Every room that can hold B2 also holds C2: they share a room.\nEvery room that can hold D2 also holds D3: they share a room.\nEvery room that can hold A4 also holds A5: they share a room.\nEvery room that can hold D4 also holds D5: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold E1 also holds E2: they share a room.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[32,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
