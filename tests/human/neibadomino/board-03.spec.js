// Neibadomino, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('neibadomino', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoibmVpYmFkb21pbm8iLCJkIjp7InIiOjYsImMiOjYsImciOiIwLDAsMCwyLDAsMCwwLDAsMCwzLDAsMiwwLDAsMCwwLDAsMCwzLDQsMCwwLDMsMCwwLDIsMCwwLDAsMCwwLDAsMCwwLDAsMiJ9fQ',
  steps: [
    // 1
    { hint: "No room that follows the rules can hold both A3 and B3: a wall goes between them.",
      set: [[10,1]] },
    // 2
    { hint: "No room that follows the rules can hold both A5 and B5: a wall goes between them.",
      set: [[20,1]] },
    // 3
    { hint: "No room that follows the rules can hold both E5 and F5: a wall goes between them.",
      set: [[24,1]] },
    // 4
    { hint: "No room that follows the rules can hold both C1 and C2: a wall goes between them.",
      set: [[32,1]] },
    // 5
    { hint: "No room that follows the rules can hold both E1 and E2: a wall goes between them.",
      set: [[34,1]] },
    // 6
    { hint: "No room that follows the rules can hold both B3 and B4: a wall goes between them.",
      set: [[43,1]] },
    // 7
    { hint: "No room that follows the rules can hold both A4 and A5: a wall goes between them.",
      set: [[48,1]] },
    // 8
    { hint: "No room that follows the rules can hold both C4 and C5: a wall goes between them.",
      set: [[50,1]] },
    // 9
    { hint: "No room that follows the rules can hold both A5 and A6: a wall goes between them.",
      set: [[54,1]] },
    // 10
    { hint: "No room that follows the rules can hold both E5 and E6: a wall goes between them.",
      set: [[58,1]] },
    // 11
    { hint: "Suppose C5 and C6 share a room. Then:\nNo room that follows the rules can hold both B5 and C5: a wall goes between them.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.\nNo room that follows the rules can hold both B6 and C6: a wall goes between them.\nNo room that follows the rules can hold both C6 and D6: a wall goes between them.\nNow B4 has no room left that follows the rules.\nSo a wall goes between C5 and C6.",
      set: [[56,1]] },
    // 12
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[0,1]] },
    // 13
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[1,1]] },
    // 14
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[2,1]] },
    // 15
    { hint: "No room that follows the rules can hold both D2 and E2: a wall goes between them.",
      set: [[8,1]] },
    // 16
    { hint: "Suppose E2 and F2 share a room. Then:\nNo room that follows the rules can hold both F1 and F2: a wall goes between them.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.\nNo room that follows the rules can hold both F2 and F3: a wall goes between them.\nNow C1 has no room left that follows the rules.\nSo a wall goes between E2 and F2.",
      set: [[9,1]] },
    // 17
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[4,1]] },
    // 18
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[5,1]] },
    // 19
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[6,1]] },
    // 20
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[11,1]] },
    // 21
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[12,1]] },
    // 22
    { hint: "Suppose E3 and F3 share a room. Then:\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.\nNo room that follows the rules can hold both F2 and F3: a wall goes between them.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.\nNo room that follows the rules can hold both F3 and F4: a wall goes between them.\nNow E3 has no room left that follows the rules.\nSo a wall goes between E3 and F3.",
      set: [[14,1]] },
    // 23
    { hint: "Suppose F3 and F4 share a room. Then:\nNo room that follows the rules can hold both E4 and F4: a wall goes between them.\nNo room that follows the rules can hold both F2 and F3: a wall goes between them.\nNo room that follows the rules can hold both F4 and F5: a wall goes between them.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.\nNo room that follows the rules can hold both D3 and E3: a wall goes between them.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.\nNo room that follows the rules can hold both D6 and E6: a wall goes between them.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold F1 also holds F2: they share a room.\nNo room that follows the rules can hold both D2 and D3: a wall goes between them.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.\n(14 more steps of the same kind)\nNow A2 has no room left that follows the rules.\nSo a wall goes between F3 and F4.",
      set: [[47,1]] },
    // 24
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[13,1]] },
    // 25
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[15,1]] },
    // 26
    { hint: "No room that follows the rules can hold both B5 and C5: a wall goes between them.",
      set: [[21,1]] },
    // 27
    { hint: "No room that follows the rules can hold both B1 and B2: a wall goes between them.",
      set: [[31,1]] },
    // 28
    { hint: "No room that follows the rules can hold both A2 and A3: a wall goes between them.",
      set: [[36,1]] },
    // 29
    { hint: "No room that follows the rules can hold both B2 and B3: a wall goes between them.",
      set: [[37,1]] },
    // 30
    { hint: "From the walls so far:\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nSuppose F4 and F5 share a room. Then:\nNo room that follows the rules can hold both E4 and F4: a wall goes between them.\nNo room that follows the rules can hold both F5 and F6: a wall goes between them.\nNo room that follows the rules can hold both C4 and D4: a wall goes between them.\nEvery room that can hold D4 also holds E4: they share a room.\nNo room that follows the rules can hold both C5 and D5: a wall goes between them.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.\nNo room that follows the rules can hold both C6 and D6: a wall goes between them.\nNo room that follows the rules can hold both D6 and E6: a wall goes between them.\nEvery room that can hold E6 also holds F6: they share a room.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.\n(12 more steps of the same kind)\nNow D1 has no room left that follows the rules.\nSo a wall goes between F4 and F5.",
      set: [[53,1]] },
    // 31
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[17,1]] },
    // 32
    { hint: "From the walls so far:\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nSuppose D2 and D3 share a room. Then:\nEvery room that can hold D1 also holds E1: they share a room.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.\nNo room that follows the rules can hold both D1 and D2: a wall goes between them.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.\nNo room that follows the rules can hold both D4 and E4: a wall goes between them.\nNo room that follows the rules can hold both F1 and F2: a wall goes between them.\nNo room that follows the rules can hold both C2 and C3: a wall goes between them.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.\nEvery room that can hold F2 also holds F3: they share a room.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.\nNo room that follows the rules can hold both E3 and E4: a wall goes between them.\nEvery room that can hold B4 also holds C4: they share a room.\n(10 more steps of the same kind)\nNow D4 has no room left that follows the rules.\nSo a wall goes between D2 and D3.",
      set: [[39,1]] },
    // 33
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[18,1]] },
    // 34
    { hint: "From the walls so far:\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nSuppose D6 and E6 share a room. Then:\nNo room that follows the rules can hold both C6 and D6: a wall goes between them.\nNo room that follows the rules can hold both E6 and F6: a wall goes between them.\nNo room that follows the rules can hold both D5 and D6: a wall goes between them.\nNo room that follows the rules can hold both E4 and F4: a wall goes between them.\nNo room that follows the rules can hold both D5 and E5: a wall goes between them.\nNo room that follows the rules can hold both F1 and F2: a wall goes between them.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.\nEvery room that can hold F2 also holds F3: they share a room.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.\nEvery room that can hold E3 also holds E4: they share a room.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.\nEvery room that can hold F5 also holds F6: they share a room.\n(5 more steps of the same kind)\nNow D1 has no room left that follows the rules.\nSo a wall goes between D6 and E6.",
      set: [[28,1]] },
    // 35
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[22,1]] },
    // 36
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[23,1]] },
    // 37
    { hint: "From the walls so far:\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nSuppose E3 and E4 share a room. Then:\nNo room that follows the rules can hold both E4 and F4: a wall goes between them.\nNo room that follows the rules can hold both E2 and E3: a wall goes between them.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.\nEvery room that can hold E6 also holds F6: they share a room.\nNo room that follows the rules can hold both F1 and F2: a wall goes between them.\nEvery room that can hold F2 also holds F3: they share a room.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.\nEvery room that can hold D4 also holds D5: they share a room.\nNo room that follows the rules can hold both D5 and D6: a wall goes between them.\nNo room that follows the rules can hold both F5 and F6: a wall goes between them.\nNo room that follows the rules can hold both B6 and C6: a wall goes between them.\nEvery room that can hold C6 also holds D6: they share a room.\nNow C3 has no room left that follows the rules.\nSo a wall goes between E3 and E4.",
      set: [[46,1]] },
    // 38
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[25,1]] },
    // 39
    { hint: "From the walls so far:\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nSuppose C6 and D6 share a room. Then:\nNo room that follows the rules can hold both B6 and C6: a wall goes between them.\nNo room that follows the rules can hold both D5 and D6: a wall goes between them.\nNow A1 has no room left that follows the rules.\nSo a wall goes between C6 and D6.",
      set: [[27,1]] },
    // 40
    { hint: "Every room that can hold A1 also holds A2: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nNo room that follows the rules can hold both D4 and D5: a wall goes between them.",
      set: [[51,1]] },
    // 41
    { hint: "No simple step is shown here. A wall of the answer goes here.",
      set: [[26,1]] },
    // 42
    { hint: "Every room that can hold B4 also holds C4: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nNo room that follows the rules can hold both C3 and C4: a wall goes between them.",
      set: [[44,1]] },
    // 43
    { hint: "Every room that can hold B4 also holds C4: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nNo room that follows the rules can hold both B4 and B5: a wall goes between them.",
      set: [[49,1]] },
    // 44
    { hint: "From the walls so far:\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold B5 also holds B6: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nSuppose E2 and E3 share a room. Then:\nNow D3 has no room left that follows the rules.\nSo a wall goes between E2 and E3.",
      set: [[40,1]] },
    // 45
    { hint: "Every room that can hold B4 also holds C4: they share a room.\nEvery room that can hold B5 also holds B6: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nNo room that follows the rules can hold both F1 and F2: a wall goes between them.",
      set: [[35,1]] },
    // 46
    { hint: "Every room that can hold B4 also holds C4: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold B5 also holds B6: they share a room.\nEvery room that can hold E4 also holds F4: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nNo room that follows the rules can hold both E4 and E5: a wall goes between them.",
      set: [[52,1]] },
    // 47
    { hint: "From the walls so far:\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold E4 also holds F4: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold B5 also holds B6: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nSuppose there is a wall between D5 and D6. Then:\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.\nNo room that follows the rules can hold both E6 and F6: a wall goes between them.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.\nEvery room that can hold F5 also holds F6: they share a room.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.\nEvery room that can hold D1 also holds D2: they share a room.\nEvery room that can hold C2 also holds C3: they share a room.\nNow the rooms are all fixed, but they break the rules.\nSo D5 and D6 share a room.\nSuppose C2 and C3 share a room. Then:\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.\nEvery room that can hold D1 also holds D2: they share a room.\nNo room that follows the rules can hold both D3 and D4: a wall goes between them.\nNo room that follows the rules can hold both E6 and F6: a wall goes between them.\nEvery room that can hold F5 also holds F6: they share a room.\nNow the rooms are all fixed, but they break the rules.\nSo a wall goes between C2 and C3.",
      set: [[38,1]] },
    // 48
    { hint: "Every room that can hold B4 also holds C4: they share a room.\nEvery room that can hold E4 also holds F4: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold B5 also holds B6: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\nEvery room that can hold A3 also holds A4: they share a room.\nEvery room that can hold D3 also holds D4: they share a room.\nEvery room that can hold E6 also holds F6: they share a room.\nNo room that follows the rules can hold both F5 and F6: a wall goes between them.",
      set: [[59,1]] },
    // 49
    { hint: "From the walls so far:\nEvery room that can hold B4 also holds C4: they share a room.\nEvery room that can hold E4 also holds F4: they share a room.\nEvery room that can hold F2 also holds F3: they share a room.\nEvery room that can hold B5 also holds B6: they share a room.\nEvery room that can hold E6 also holds F6: they share a room.\nEvery room that can hold A1 also holds A2: they share a room.\n(3 more pairs that share a room)\nSuppose D1 and D2 share a room. Then:\nNo room that follows the rules can hold both D1 and E1: a wall goes between them.\nNo room that follows the rules can hold both C2 and D2: a wall goes between them.\nNow the rooms are all fixed, but they break the rules.\nSo a wall goes between D1 and D2.",
      set: [[33,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
