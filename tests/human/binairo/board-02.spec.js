// Binairo, board 02 (size 4), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('binairo', 2, {
  size: 4,
  id: 'eyJ2IjoxLCJnIjoiYmluYWlybyIsImQiOnsibiI6OCwiZyI6IjIwMDAwMTAwMDIwMDAwMDAxMDAwMjAxMDAyMDAxMDAwMDAwMjAwMDAxMTAwMDAwMTAwMTAwMDAwMDAwMTAwMDAifX0',
  steps: [
    // 1
    { hint: "Three 0s next to each other are not allowed.",
      set: [[17,1]] },
    // 2
    { hint: "Three 1s next to each other are not allowed.",
      set: [[18,2]] },
    // 3
    { hint: "Three 0s next to each other are not allowed.",
      set: [[19,1]] },
    // 4
    { hint: "Row 3 already has 4 1s. The rest are 0s.",
      set: [[21,2],[23,2]] },
    // 5
    { hint: "Three 1s next to each other are not allowed.",
      set: [[42,2]] },
    // 6
    { hint: "Suppose F6 is a 1.\nThen D6, E6 and G6 are 0s, since row 6 already has 4 1s. The rest are 0s.\nNow a rule is broken at C6, D6 and E6: Three 1s next to each other are not allowed.\nThat is not possible, so F6 must be a 0.",
      set: [[45,2]] },
    // 7
    { hint: "Suppose G6 is a 1.\nThen D6 and E6 are 0s, since row 6 already has 4 1s. The rest are 0s.\nNow a rule is broken at C6, D6 and E6: Three 1s next to each other are not allowed.\nThat is not possible, so G6 must be a 0.",
      set: [[46,2]] },
    // 8
    { hint: "Three 0s next to each other are not allowed.",
      set: [[44,1]] },
    // 9
    { hint: "Three 1s next to each other are not allowed.",
      set: [[36,2]] },
    // 10
    { hint: "Three 0s next to each other are not allowed.",
      set: [[34,1]] },
    // 11
    { hint: "Three 0s next to each other are not allowed.",
      set: [[37,1]] },
    // 12
    { hint: "Row 6 already has 4 1s. The rest are 0s.",
      set: [[43,2]] },
    // 13
    { hint: "Three 0s next to each other are not allowed.",
      set: [[27,1]] },
    // 14
    { hint: "Three 1s next to each other are not allowed.",
      set: [[26,2]] },
    // 15
    { hint: "Three 0s next to each other are not allowed.",
      set: [[10,1]] },
    // 16
    { hint: "Three 0s next to each other are not allowed.",
      set: [[24,1]] },
    // 17
    { hint: "Three 1s next to each other are not allowed.",
      set: [[8,2]] },
    // 18
    { hint: "Three 1s next to each other are not allowed.",
      set: [[32,2]] },
    // 19
    { hint: "Three 1s next to each other are not allowed.",
      set: [[29,2]] },
    // 20
    { hint: "Three 1s next to each other are not allowed.",
      set: [[11,2]] },
    // 21
    { hint: "Three 0s next to each other are not allowed.",
      set: [[51,1]] },
    // 22
    { hint: "Column 4 already has 4 1s. The rest are 0s.",
      set: [[3,2]] },
    // 23
    { hint: "Three 0s next to each other are not allowed.",
      set: [[13,1]] },
    // 24
    { hint: "Three 1s next to each other are not allowed.",
      set: [[49,2]] },
    // 25
    { hint: "Three 1s next to each other are not allowed.",
      set: [[52,2]] },
    // 26
    { hint: "Suppose E2 is a 0.\nThen G2 and H2 are 1s, since row 2 already has 4 0s. The rest are 1s.\nNow a rule is broken at F2, G2 and H2: Three 1s next to each other are not allowed.\nThat is not possible, so E2 must be a 1.",
      set: [[12,1]] },
    // 27
    { hint: "Three 1s next to each other are not allowed.",
      set: [[14,2]] },
    // 28
    { hint: "Row 2 already has 4 0s. The rest are 1s.",
      set: [[15,1]] },
    // 29
    { hint: "Suppose B5 is a 0.\nThen B1 and B8 are 1s, since column 2 already has 4 0s. The rest are 1s.\nThen G5 and H5 are 1s, since row 5 already has 4 0s. The rest are 1s.\nNow a rule is broken at F5, G5 and H5: Three 1s next to each other are not allowed.\nThat is not possible, so B5 must be a 1.",
      set: [[33,1]] },
    // 30
    { hint: "Suppose E1 is a 0.\nThen C1 is a 1, since three 0s next to each other are not allowed.\nThen C8 is a 0, since column 3 already has 4 1s. The rest are 0s.\nThen E8 is a 1, since column 5 already has 4 0s. The rest are 1s.\nThen F8 is a 0, since three 1s next to each other are not allowed.\nThen F7 is a 1, since column 6 already has 4 0s. The rest are 1s.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so E1 must be a 1.",
      set: [[4,1]] },
    // 31
    { hint: "Three 1s next to each other are not allowed.",
      set: [[6,2]] },
    // 32
    { hint: "Column 5 already has 4 1s. The rest are 0s.",
      set: [[60,2]] },
    // 33
    { hint: "Suppose G8 is a 0.\nThen G4, G5 and G7 are 1s, since column 7 already has 4 0s. The rest are 1s.\nNow a rule is broken at G3, G4 and G5: Three 1s next to each other are not allowed.\nThat is not possible, so G8 must be a 1.",
      set: [[62,1]] },
    // 34
    { hint: "Suppose G7 is a 0.\nThen F7 is a 1, since three 0s next to each other are not allowed.\nThen G4 and G5 are 1s, since column 7 already has 4 0s. The rest are 1s.\nNow a rule is broken at G3, G4 and G5: Three 1s next to each other are not allowed.\nThat is not possible, so G7 must be a 1.",
      set: [[54,1]] },
    // 35
    { hint: "Suppose B1 is a 0.\nThen C1 and H1 are 1s, since row 1 already has 4 0s. The rest are 1s.\nThen B8 is a 1, since column 2 already has 4 0s. The rest are 1s.\nThen C8 is a 0, since column 3 already has 4 1s. The rest are 0s.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so B1 must be a 1.",
      set: [[1,1]] },
    // 36
    { hint: "Column 2 already has 4 1s. The rest are 0s.",
      set: [[57,2]] },
    // 37
    { hint: "Suppose G4 is a 1.\nThen H4 is a 0, since row 4 already has 4 1s. The rest are 0s.\nThen G5 is a 0, since column 7 already has 4 1s. The rest are 0s.\nThen H5 is a 1, since three 0s next to each other are not allowed.\nThen H7 is a 0, since three 1s next to each other are not allowed.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so G4 must be a 0.",
      set: [[30,2]] },
    // 38
    { hint: "Row 4 already has 4 0s. The rest are 1s.",
      set: [[31,1]] },
    // 39
    { hint: "Column 7 already has 4 0s. The rest are 1s.",
      set: [[38,1]] },
    // 40
    { hint: "Row 5 already has 4 1s. The rest are 0s.",
      set: [[39,2]] },
    // 41
    { hint: "Suppose C1 is a 0.\nThen H1 is a 1, since row 1 already has 4 0s. The rest are 1s.\nThen C8 is a 1, since column 3 already has 4 0s. The rest are 1s.\nThen H7 and H8 are 0s, since column 8 already has 4 1s. The rest are 0s.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so C1 must be a 1.",
      set: [[2,1]] },
    // 42
    { hint: "Row 1 already has 4 1s. The rest are 0s.",
      set: [[7,2]] },
    // 43
    { hint: "Column 3 already has 4 1s. The rest are 0s.",
      set: [[58,2]] },
    // 44
    { hint: "Three 0s next to each other are not allowed.",
      set: [[56,1]] },
    // 45
    { hint: "Column 1 already has 4 1s. The rest are 0s.",
      set: [[48,2]] },
    // 46
    { hint: "Suppose F7 is a 1.\nThen F8 is a 0, since column 6 already has 4 1s. The rest are 0s.\nThen H7 is a 0, since row 7 already has 4 1s. The rest are 0s.\nThen H8 is a 1, since row 8 already has 4 0s. The rest are 1s.\nNow the rules can no longer all be met (for example, the cells can no longer connect).\nThat is not possible, so F7 must be a 0.",
      set: [[53,2]] },
    // 47
    { hint: "Column 6 already has 4 0s. The rest are 1s.",
      set: [[61,1]] },
    // 48
    { hint: "Row 7 already has 4 0s. The rest are 1s.",
      set: [[55,1]] },
    // 49
    { hint: "Row 8 already has 4 1s. The rest are 0s.",
      set: [[63,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
