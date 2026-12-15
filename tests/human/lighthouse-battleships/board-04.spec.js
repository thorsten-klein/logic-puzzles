// Lighthouse Battleships, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('lighthouse-battleships', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoibGlnaHRob3VzZS1iYXR0bGVzaGlwcyIsImQiOnsibiI6OSwibCI6IjAsMyw0LDMsMCwwLDAsMSwxLDAsMCwwLDAsMCwwLDAsMiwwLDAsMCwwLDAsMCwwLDAsMywzLDAsMCwwLDAsMCwwLDMsMSwwLDAsMCwwLDAsMCwwLDcsMCw1LDAsMCwwLDAsMCwwLDAsMCwxLDQsNiw3LDAsMCwwLDAsMCw0LDEsMCwwLDAsMCwwLDAsMCwxLDAsMCwwLDAsMCwwLDAsMCw0IiwiZyI6IjAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "Ships never touch a lighthouse.",
      set: [[0,2],[9,2],[10,2],[11,2]] },
    // 2
    { hint: "Ships never touch a lighthouse.",
      set: [[12,2]] },
    // 3
    { hint: "Ships never touch a lighthouse.",
      set: [[4,2],[13,2]] },
    // 4
    { hint: "Ships never touch a lighthouse.",
      set: [[6,2],[15,2],[17,2]] },
    // 5
    { hint: "This lighthouse already sees its 0 ship cells. The rest is water.",
      set: [[5,2],[43,2],[52,2],[61,2],[70,2],[79,2]] },
    // 6
    { hint: "This lighthouse already sees its 0 ship cells. The rest is water.",
      set: [[35,2]] },
    // 7
    { hint: "Ships never touch a lighthouse.",
      set: [[24,2]] },
    // 8
    { hint: "This lighthouse sees 1 ship cells; they must fill the open cells.",
      set: [[14,1]] },
    // 9
    { hint: "Ships never touch a lighthouse.",
      set: [[23,2],[32,2],[41,2]] },
    // 10
    { hint: "This lighthouse already sees its 0 ship cells. The rest is water.",
      set: [[27,2],[28,2],[29,2],[30,2],[31,2]] },
    // 11
    { hint: "Ships never touch a lighthouse.",
      set: [[50,2],[51,2]] },
    // 12
    { hint: "This lighthouse already sees its 0 ship cells. The rest is water.",
      set: [[45,2],[46,2],[47,2],[48,2],[49,2]] },
    // 13
    { hint: "Ships never touch a lighthouse.",
      set: [[64,2]] },
    // 14
    { hint: "Ships never touch a lighthouse.",
      set: [[65,2]] },
    // 15
    { hint: "This lighthouse sees 3 ship cells; they must fill the open cells.",
      set: [[20,1],[38,1],[74,1]] },
    // 16
    { hint: "Ships never touch a lighthouse.",
      set: [[57,2],[66,2]] },
    // 17
    { hint: "This lighthouse sees 6 ship cells; they must fill the open cells.",
      set: [[58,1],[59,1],[60,1]] },
    // 18
    { hint: "This lighthouse already sees its 3 ship cells. The rest is water.",
      set: [[18,2],[36,2],[72,2]] },
    // 19
    { hint: "This lighthouse sees 4 ship cells; they must fill the open cells.",
      set: [[37,1],[39,1],[40,1]] },
    // 20
    { hint: "Ships never touch a lighthouse.",
      set: [[73,2]] },
    // 21
    { hint: "This lighthouse sees 2 ship cells; they must fill the open cells.",
      set: [[19,1]] },
    // 22
    { hint: "This lighthouse already sees its 2 ship cells. The rest is water.",
      set: [[21,2],[22,2]] },
    // 23
    { hint: "This lighthouse sees 2 ship cells; they must fill the open cells.",
      set: [[75,1]] },
    // 24
    { hint: "This lighthouse already sees its 0 ship cells. The rest is water.",
      set: [[67,2],[68,2],[69,2]] },
    // 25
    { hint: "This lighthouse sees 2 ship cells; they must fill the open cells.",
      set: [[78,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
