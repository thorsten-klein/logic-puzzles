// Slash Pack, board 01 (size 5), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('slash-pack', 1, {
  size: 5,
  id: 'eyJ2IjoxLCJnIjoic2xhc2gtcGFjayIsImQiOnsibiI6NSwiTiI6NCwiZyI6IjMuMS4xNDIuLjQuLjMuMi4uLi4uMy40MjEiLCJmIjoiMDAwMDAwMDAwMDAwMDAwMDEwMDAwMDAwMCJ9fQ',
  steps: [
    // 1
    { hint: "The regions around C2 can not follow the rules with a \"\\\" line or empty at C2. So C2 is a \"/\" line.",
      set: [[7,1]] },
    // 2
    { hint: "The corner at the bottom right of B2 can not follow the rules with a \"\\\" line or empty at B3. So B3 is a \"/\" line.",
      set: [[11,1]] },
    // 3
    { hint: "The regions around A4 can not follow the rules with a \"/\" line or empty at A4. So A4 is a \"\\\" line.",
      set: [[15,2]] },
    // 4
    { hint: "The corner at the bottom right of A3 can not follow the rules with a \"/\" line or empty at A3. So A3 is a \"\\\" line.",
      set: [[10,2]] },
    // 5
    { hint: "The corner at the bottom right of B3 can not follow the rules with a \"/\" line or empty at C4. So C4 is a \"\\\" line.",
      set: [[17,2]] },
    // 6
    { hint: "The corner at the bottom right of C4 can not follow the rules with a \"\\\" line or empty at D4. So D4 is a \"/\" line.",
      set: [[18,1]] },
    // 7
    { hint: "The regions around E4 can not follow the rules with a \"/\" line or empty at E4. So E4 is a \"\\\" line.",
      set: [[19,2]] },
    // 8
    { hint: "The regions around B5 can not follow the rules with a \"/\" line or a \"\\\" line at B5. So B5 is empty.",
      set: [[21,3]] },
    // 9
    { hint: "The corner at the bottom right of A1 can not follow the rules with a \"/\" line at B1. B1 is a \"\\\" line or empty.\nThe corner at the bottom right of B1 can not follow the rules with a \"\\\" line at B1. So B1 is empty.",
      set: [[1,3]] },
    // 10
    { hint: "The corner at the bottom right of C3 can not follow the rules with a \"/\" line at D3. D3 is a \"\\\" line or empty.\nThe corner at the bottom right of D2 can not follow the rules with a \"\\\" line at D2. D2 is a \"/\" line or empty.\nThe corner at the bottom right of C1 can not follow the rules with a \"\\\" line or empty at D1. So D1 is a \"/\" line.",
      set: [[3,1]] },
    // 11
    { hint: "The corner at the bottom right of D1 can not follow the rules with a \"/\" line at D2. D2 is a \"\\\" line or empty.\nThe corner at the bottom right of C2 can not follow the rules with a \"\\\" line at D3. D3 is a \"/\" line or empty.\nThe corner at the bottom right of C3 can not follow the rules with a \"/\" line at D3. So D3 is empty.",
      set: [[13,3]] },
    // 12
    { hint: "The corner at the bottom right of D1 can not follow the rules with a \"/\" line at D2. D2 is a \"\\\" line or empty.\nThe corner at the bottom right of D2 can not follow the rules with a \"\\\" line at D2. So D2 is empty.",
      set: [[8,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
