// Slash Pack, board 03 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('slash-pack', 3, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic2xhc2gtcGFjayIsImQiOnsibiI6NiwiTiI6NCwiZyI6IjEyNC4zLi4uLi4uLi4uLjIxNDEuLi4uMzQyLjIuLjMuMTQzLiIsImYiOiIwMDAwMDAwMDAwMDIwMDAwMDAwMDAwMDAwMDAwMDEwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "The regions around F1 can not follow the rules with a \"/\" line or a \"\\\" line at F1. So F1 is empty.",
      set: [[5,3]] },
    // 2
    { hint: "The corner at the bottom right of E1 can not follow the rules with a \"\\\" line or empty at E2. So E2 is a \"/\" line.",
      set: [[10,1]] },
    // 3
    { hint: "The corner at the bottom right of D2 can not follow the rules with a \"/\" line or empty at D2. So D2 is a \"\\\" line.",
      set: [[9,2]] },
    // 4
    { hint: "The regions around D1 can not follow the rules with a \"/\" line or a \"\\\" line at D1. So D1 is empty.",
      set: [[3,3]] },
    // 5
    { hint: "The corner at the bottom right of C1 can not follow the rules with a \"\\\" line or empty at C2. So C2 is a \"/\" line.",
      set: [[8,1]] },
    // 6
    { hint: "The regions around C5 can not follow the rules with a \"\\\" line or empty at C5. So C5 is a \"/\" line.",
      set: [[26,1]] },
    // 7
    { hint: "The regions around E5 can not follow the rules with a \"/\" line or empty at E5. So E5 is a \"\\\" line.",
      set: [[28,2]] },
    // 8
    { hint: "The corner at the bottom right of B5 can not follow the rules with a \"\\\" line or empty at B6. So B6 is a \"/\" line.",
      set: [[31,1]] },
    // 9
    { hint: "The regions around F6 can not follow the rules with a \"/\" line or a \"\\\" line at F6. So F6 is empty.",
      set: [[35,3]] },
    // 10
    { hint: "The corner at the bottom right of E3 can not follow the rules with a \"/\" line at E4. E4 is a \"\\\" line or empty.\nThe corner at the bottom right of D4 can not follow the rules with a \"/\" line or empty at D4. So D4 is a \"\\\" line.",
      set: [[21,2]] },
    // 11
    { hint: "The corner at the bottom right of C4 can not follow the rules with a \"/\" line or empty at C4. So C4 is a \"\\\" line.",
      set: [[20,2]] },
    // 12
    { hint: "The corner at the bottom right of C3 can not follow the rules with a \"/\" line or empty at C3. So C3 is a \"\\\" line.",
      set: [[14,2]] },
    // 13
    { hint: "The corner at the bottom right of A4 can not follow the rules with a \"/\" line at B4. B4 is a \"\\\" line or empty.\nThe corner at the bottom right of B4 can not follow the rules with a \"\\\" line at B4. So B4 is empty.",
      set: [[19,3]] },
    // 14
    { hint: "The corner at the bottom right of B3 can not follow the rules with a \"/\" line or empty at B3. So B3 is a \"\\\" line.",
      set: [[13,2]] },
    // 15
    { hint: "The regions around B2 can not follow the rules with a \"/\" line or empty at B2. So B2 is a \"\\\" line.",
      set: [[7,2]] },
    // 16
    { hint: "The corner at the bottom right of A1 can not follow the rules with a \"\\\" line or empty at A2. So A2 is a \"/\" line.",
      set: [[6,1]] },
    // 17
    { hint: "The corner at the bottom right of A2 can not follow the rules with a \"\\\" line or empty at A3. So A3 is a \"/\" line.",
      set: [[12,1]] },
    // 18
    { hint: "The corner at the bottom right of D3 can not follow the rules with a \"\\\" line at E4. E4 is a \"/\" line or empty.\nThe corner at the bottom right of E3 can not follow the rules with a \"/\" line at E4. So E4 is empty.",
      set: [[22,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
