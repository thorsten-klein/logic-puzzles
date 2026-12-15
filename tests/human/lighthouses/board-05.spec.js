// Lighthouses, board 05 (size 10), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('lighthouses', 5, {
  size: 10,
  id: 'eyJ2IjoxLCJnIjoibGlnaHRob3VzZXMiLCJkIjp7InIiOjEwLCJjIjoxMCwiZyI6Ii4wLi4uLi4uLi4uLi4xLi4zLi4uLjAuLi4uLi4uLi4uLjMuLi4uLi4uMC4uLi4uLi4uLi4uLi4uLi4uLi4uLjMuLi4uLi4uLi4uLi4uLi4uLi4wLi4uLi4uMy4uLi4yLi4uLi4ifX0',
  steps: [
    // 1
    { hint: "Ships never touch a lighthouse, not even at a corner.",
      set: [[0,2],[2,2],[10,2],[11,2],[12,2]] },
    // 2
    { hint: "This lighthouse sees no ships. Its row and column are empty.",
      set: [[3,2],[4,2],[5,2],[6,2],[7,2],[8,2],[9,2],[31,2],[51,2],[61,2],[71,2],[81,2],[91,2]] },
    // 3
    { hint: "Ships never touch a lighthouse, not even at a corner.",
      set: [[14,2],[22,2],[23,2],[24,2]] },
    // 4
    { hint: "Ships never touch a lighthouse, not even at a corner.",
      set: [[15,2],[17,2],[25,2],[26,2],[27,2]] },
    // 5
    { hint: "Ships never touch a lighthouse, not even at a corner.",
      set: [[20,2],[30,2],[32,2]] },
    // 6
    { hint: "This lighthouse sees no ships. Its row and column are empty.",
      set: [[28,2],[29,2]] },
    // 7
    { hint: "Ships never touch a lighthouse, not even at a corner.",
      set: [[34,2],[42,2],[43,2],[44,2]] },
    // 8
    { hint: "Ships never touch a lighthouse, not even at a corner.",
      set: [[40,2],[50,2],[52,2]] },
    // 9
    { hint: "This lighthouse sees no ships. Its row and column are empty.",
      set: [[45,2],[46,2],[47,2],[48,2],[49,2]] },
    // 10
    { hint: "Ships never touch a lighthouse, not even at a corner.",
      set: [[53,2],[54,2],[62,2],[64,2],[72,2],[73,2],[74,2]] },
    // 11
    { hint: "Ships never touch a lighthouse, not even at a corner.",
      set: [[83,2],[92,2],[93,2]] },
    // 12
    { hint: "This lighthouse sees no ships. Its row and column are empty.",
      set: [[80,2],[84,2],[85,2],[86,2],[87,2],[88,2]] },
    // 13
    { hint: "Ships never touch a lighthouse, not even at a corner.",
      set: [[78,2],[79,2],[98,2],[99,2]] },
    // 14
    { hint: "Ships never touch a lighthouse, not even at a corner.",
      set: [[95,2]] },
    // 15
    { hint: "No lighthouse shines here, so no ship can be here.",
      set: [[55,2],[57,2],[58,2],[70,2],[75,2],[77,2]] },
    // 16
    { hint: "Suppose A10 is a water cell.\nThen G10 and H10 are ships, since this lighthouse sees 2 ships, and only these cells are left.\nNow a rule is broken at G9, H9, G10 and H10: Ships never touch, not even at a corner.\nThat is not possible, so A10 must be a ship.",
      set: [[90,1]] },
    // 17
    { hint: "Suppose I7 is a ship.\nThen H7, J6 and J7 are water cells, since ships never touch, not even at a corner.\nNow a rule is broken at J9: This lighthouse already sees its 3 ships. No more ships in its row and column.\nThat is not possible, so I7 must be a water cell.",
      set: [[68,2]] },
    // 18
    { hint: "Suppose G6 is a ship.\nThen F7, G7 and H7 are water cells, since ships never touch, not even at a corner.\nNow a rule is broken at D7: This lighthouse already sees its 3 ships. No more ships in its row and column.\nThat is not possible, so G6 must be a water cell.",
      set: [[56,2]] },
    // 19
    { hint: "Suppose G8 is a ship.\nThen F7, G7 and H7 are water cells, since ships never touch, not even at a corner.\nNow a rule is broken at D7: This lighthouse already sees its 3 ships. No more ships in its row and column.\nThat is not possible, so G8 must be a water cell.",
      set: [[76,2]] },
    // 20
    { hint: "Suppose G4 is a ship.\nThen F4 and H4 are water cells, since ships never touch, not even at a corner.\nThen I4 and J4 are ships, since this lighthouse sees 3 ships, and only these cells are left.\nNow a rule is broken at I3, J3, I4 and J4: Ships never touch, not even at a corner.\nThat is not possible, so G4 must be a water cell.",
      set: [[36,2]] },
    // 21
    { hint: "Suppose I4 is a ship.\nThen H4 and J4 are water cells, since ships never touch, not even at a corner.\nNow a rule is broken at D4: This lighthouse already sees its 3 ships. No more ships in its row and column.\nThat is not possible, so I4 must be a water cell.",
      set: [[38,2]] },
    // 22
    { hint: "This lighthouse sees 3 ships, and only these cells are left.",
      set: [[35,1],[37,1],[39,1]] },
    // 23
    { hint: "Suppose G7 is a water cell.\nThen I2, J2 and G10 are ships, since this lighthouse sees 3 ships, and only these cells are left.\nThen H10 is a water cell, since this lighthouse already sees its 2 ships. No more ships in its row and column.\nNow a rule is broken at I1, J1, I2 and J2: Ships never touch, not even at a corner.\nThat is not possible, so G7 must be a ship.",
      set: [[66,1]] },
    // 24
    { hint: "Ships never touch, not even at a corner.",
      set: [[65,2]] },
    // 25
    { hint: "Ships never touch, not even at a corner.",
      set: [[67,2]] },
    // 26
    { hint: "This lighthouse sees 3 ships, and only these cells are left.",
      set: [[60,1],[69,1]] },
    // 27
    { hint: "Ships never touch, not even at a corner.",
      set: [[59,2]] },
    // 28
    { hint: "This lighthouse sees 3 ships, and only these cells are left.",
      set: [[19,1]] },
    // 29
    { hint: "This lighthouse already sees its 1 ship. No more ships in its row and column.",
      set: [[18,2]] },
    // 30
    { hint: "This lighthouse sees 3 ships, and only these cells are left.",
      set: [[96,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
