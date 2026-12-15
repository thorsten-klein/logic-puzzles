// Futoshiki, board 01 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('futoshiki', 1, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiZnV0b3NoaWtpIiwiZCI6eyJuIjo0LCJoIjoiLjw-PC4uLjwuPC4uIiwidiI6Ii4udi5eLi4uLi4uLiIsImciOiIwMDAyMDAyMDMwMDAwMDA0In19',
  steps: [
    // 1
    { hint: "Row 3 has 3. Column D has 2, 4. Together that is 2, 3, 4, so only 1 is left.",
      set: [[11,1]] },
    // 2
    { hint: "Row 2 has 2. Column D has 1, 2, 4. Together that is 1, 2, 4, so only 3 is left.",
      set: [[7,3]] },
    // 3
    { hint: "Row 3 has 1, 3. Column C has 2. Together that is 1, 2, 3, so only 4 is left.",
      set: [[10,4]] },
    // 4
    { hint: "Row 3 has 1, 3, 4. Column B has nothing yet. Together that is 1, 3, 4, so only 2 is left.",
      set: [[9,2]] },
    // 5
    { hint: "Row 4 still needs a 2, and this is the only cell where it can go.",
      set: [[12,2]] },
    // 6
    { hint: "Only 1 fits here. Look at the signs: with the numbers its row and column already hold, no other number works.",
      set: [[1,1]] },
    // 7
    { hint: "Row 1 has 1, 2. Column A has 2, 3. Together that is 1, 2, 3, so only 4 is left.",
      set: [[0,4]] },
    // 8
    { hint: "Row 1 has 1, 2, 4. Column C has 2, 4. Together that is 1, 2, 4, so only 3 is left.",
      set: [[2,3]] },
    // 9
    { hint: "Row 2 has 2, 3. Column A has 2, 3, 4. Together that is 2, 3, 4, so only 1 is left.",
      set: [[4,1]] },
    // 10
    { hint: "Row 2 has 1, 2, 3. Column B has 1, 2. Together that is 1, 2, 3, so only 4 is left.",
      set: [[5,4]] },
    // 11
    { hint: "Row 4 has 2, 4. Column B has 1, 2, 4. Together that is 1, 2, 4, so only 3 is left.",
      set: [[13,3]] },
    // 12
    { hint: "Row 4 has 2, 3, 4. Column C has 2, 3, 4. Together that is 2, 3, 4, so only 1 is left.",
      set: [[14,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
