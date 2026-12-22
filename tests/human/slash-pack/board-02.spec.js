// Slash Pack, board 02 (size 6), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('slash-pack', 2, {
  size: 6,
  id: 'eyJ2IjoxLCJnIjoic2xhc2gtcGFjayIsImQiOnsibiI6NiwiTiI6NCwiZyI6IjIxLi40Mi40Li4zMTMuLi4uLi4uLi4uLjEzNC4uMi4yLjMxNCIsImYiOiIwMDAwMDAwMDAxMDAwMDAwMDAwMjAzMDAwMDAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "The corner at the bottom right of D1 can not follow the rules with a \"/\" line or empty at D1. So D1 is a \"\\\" line.",
      set: [[3,2]] },
    // 2
    { hint: "The corner at the bottom right of B4 can not follow the rules with a \"\\\" line or empty at C4. So C4 is a \"/\" line.",
      set: [[20,1]] },
    // 3
    { hint: "The corner at the bottom right of E5 can not follow the rules with a \"\\\" line at E5. So E5 is empty.",
      set: [[28,3]] },
    // 4
    { hint: "The regions around A4 can not follow the rules with empty at A4. So A4 is a \"/\" line.",
      set: [[18,1]] },
    // 5
    { hint: "The regions around E4 can not follow the rules with a \"\\\" line or empty at E4. So E4 is a \"/\" line.",
      set: [[22,1]] },
    // 6
    { hint: "The corner at the bottom right of D4 can not follow the rules with empty at D5. So D5 is a \"/\" line.",
      set: [[27,1]] },
    // 7
    { hint: "The corner at the bottom right of C5 can not follow the rules with empty at C6. So C6 is a \"/\" line.",
      set: [[32,1]] },
    // 8
    { hint: "The regions around A6 can not follow the rules with a \"\\\" line at A6. So A6 is empty.",
      set: [[30,3]] },
    // 9
    { hint: "Suppose A2 is a \"\\\" line. Then:\nThe corner at the bottom right of A2 can not follow the rules with a \"/\" line or empty at B3. So B3 is a \"\\\" line.\nThe corner at the bottom right of B3 can not follow the rules with a \"\\\" line or empty at C3. So C3 is a \"/\" line.\nThe corner at the bottom right of C3 can not follow the rules with a \"\\\" line at D3. So D3 is a \"/\" line.\nThe corner at the bottom right of D3 can not follow the rules with a \"/\" line at E3. So E3 is a \"\\\" line.\nNow the regions around C1 can not be filled by the rules.\nSo A2 is not a \"\\\" line.\nSo A2 is empty.",
      set: [[6,3]] },
    // 10
    { hint: "Suppose B3 is a \"/\" line. Then:\nThe regions around C3 can not follow the rules with a \"\\\" line at C3. So C3 is empty.\nThe regions around D3 can not follow the rules with a \"\\\" line at D3. So D3 is a \"/\" line.\nThe regions around E3 can not follow the rules with a \"/\" line at E3. So E3 is a \"\\\" line.\nThe regions around F3 can not follow the rules with a \"\\\" line at F3. F3 is a \"/\" line or empty.\nThe corner at the bottom right of B2 can not follow the rules with a \"\\\" line or empty at C2. So C2 is a \"/\" line.\nNow the corner at the bottom right of C2 can not be filled by the rules.\nSo B3 is not a \"/\" line.\nSo B3 is empty.",
      set: [[13,3]] },
    // 11
    { hint: "Suppose C3 is empty. Then:\nThe corner at the bottom right of B2 can not follow the rules with a \"/\" line at C2. C2 is a \"\\\" line or empty.\nThe corner at the bottom right of C3 can not follow the rules with a \"\\\" line at D3. So D3 is a \"/\" line.\nThe corner at the bottom right of D3 can not follow the rules with a \"/\" line at E3. So E3 is a \"\\\" line.\nNow the regions around C1 can not be filled by the rules.\nSo C3 is not empty.\nThe corner at the bottom right of B2 can not follow the rules with a \"\\\" line or empty at C2. So C2 is a \"/\" line.",
      set: [[8,1]] },
    // 12
    { hint: "The corner at the bottom right of C1 can not follow the rules with empty at C1. So C1 is a \"\\\" line.",
      set: [[2,2]] },
    // 13
    { hint: "The corner at the bottom right of B2 can not follow the rules with a \"/\" line or empty at C3. So C3 is a \"\\\" line.",
      set: [[14,2]] },
    // 14
    { hint: "The corner at the bottom right of C2 can not follow the rules with a \"/\" line or empty at D3. So D3 is a \"\\\" line.",
      set: [[15,2]] },
    // 15
    { hint: "The corner at the bottom right of D3 can not follow the rules with empty at E3. So E3 is a \"/\" line.",
      set: [[16,1]] },
    // 16
    { hint: "The corner at the bottom right of E2 can not follow the rules with a \"/\" line or empty at F3. So F3 is a \"\\\" line.",
      set: [[17,2]] },
    // 17
    { hint: "The corner at the bottom right of E3 can not follow the rules with a \"/\" line or empty at F4. So F4 is a \"\\\" line.",
      set: [[23,2]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
