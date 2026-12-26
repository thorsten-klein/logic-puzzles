// Slash Pack, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('slash-pack', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoic2xhc2gtcGFjayIsImQiOnsibiI6NywiTiI6NSwiZyI6IjM0LjI1My4yLi40Li4xNS4uLi4uLi4uMS4uLi40Mi4uMy40MzEuLi4uMTUuLi4uMjUiLCJmIjoiMDAwMDAwMDAwMzAwMDAwMDAwMTAwMDAwMDAwMzAwMDAwMDAwMDAwMDAwMDAxMDAwMCIsInByZXNldCI6IjAwMDAwMDMwMDAwMDAwMDAwMDAwMDAwMDAzMzAwMDAwMDAwMDAwMDMwMDAwMDMwMDAifX0',
  steps: [
    // 1
    { hint: "The regions around C1 can not follow the rules with a \"\\\" line or empty at C1. So C1 is a \"/\" line.",
      set: [[2,1]] },
    // 2
    { hint: "The corner at the bottom right of B1 can not follow the rules with a \"\\\" line or empty at B2. So B2 is a \"/\" line.",
      set: [[8,1]] },
    // 3
    { hint: "The corner at the bottom right of A2 can not follow the rules with a \"/\" line or empty at B3. So B3 is a \"\\\" line.",
      set: [[15,2]] },
    // 4
    { hint: "The regions around C3 can not follow the rules with a \"\\\" line or empty at C3. So C3 is a \"/\" line.",
      set: [[16,1]] },
    // 5
    { hint: "The corner at the bottom right of C2 can not follow the rules with a \"/\" line or empty at D3. So D3 is a \"\\\" line.",
      set: [[17,2]] },
    // 6
    { hint: "The regions around B4 can not follow the rules with a \"/\" line or empty at B4. So B4 is a \"\\\" line.",
      set: [[22,2]] },
    // 7
    { hint: "The corner at the bottom right of A3 can not follow the rules with a \"\\\" line or empty at A4. So A4 is a \"/\" line.",
      set: [[21,1]] },
    // 8
    { hint: "The regions around D4 can not follow the rules with a \"\\\" line or empty at D4. So D4 is a \"/\" line.",
      set: [[24,1]] },
    // 9
    { hint: "The corner at the bottom right of B4 can not follow the rules with a \"/\" line or empty at C5. So C5 is a \"\\\" line.",
      set: [[30,2]] },
    // 10
    { hint: "The corner at the bottom right of C4 can not follow the rules with a \"/\" line or empty at D5. So D5 is a \"\\\" line.",
      set: [[31,2]] },
    // 11
    { hint: "The corner at the bottom right of D1 can not follow the rules with a \"\\\" line at E2. E2 is a \"/\" line or empty.\nThe corner at the bottom right of D2 can not follow the rules with a \"/\" line at E2. So E2 is empty.",
      set: [[11,3]] },
    // 12
    { hint: "The corner at the bottom right of D5 can not follow the rules with a \"\\\" line or empty at D6. So D6 is a \"/\" line.",
      set: [[38,1]] },
    // 13
    { hint: "The corner at the bottom right of C5 can not follow the rules with a \"\\\" line or empty at C6. So C6 is a \"/\" line.",
      set: [[37,1]] },
    // 14
    { hint: "The corner at the bottom right of B6 can not follow the rules with a \"\\\" line or empty at B7. So B7 is a \"/\" line.",
      set: [[43,1]] },
    // 15
    { hint: "The corner at the bottom right of E1 can not follow the rules with a \"\\\" line at F2. F2 is a \"/\" line or empty.\nThe corner at the bottom right of F1 can not follow the rules with a \"/\" line at F2. So F2 is empty.",
      set: [[12,3]] },
    // 16
    { hint: "The corner at the bottom right of E2 can not follow the rules with a \"/\" line or empty at F3. So F3 is a \"\\\" line.",
      set: [[19,2]] },
    // 17
    { hint: "The corner at the bottom right of F3 can not follow the rules with a \"\\\" line or empty at G3. So G3 is a \"/\" line.",
      set: [[20,1]] },
    // 18
    { hint: "The corner at the bottom right of E4 can not follow the rules with a \"\\\" line at F5. F5 is a \"/\" line or empty.\nThe corner at the bottom right of F4 can not follow the rules with a \"/\" line at F5. So F5 is empty.",
      set: [[33,3]] },
    // 19
    { hint: "The corner at the bottom right of E5 can not follow the rules with a \"\\\" line at F6. F6 is a \"/\" line or empty.\nThe corner at the bottom right of F5 can not follow the rules with a \"/\" line at F6. So F6 is empty.",
      set: [[40,3]] },
    // 20
    { hint: "The corner at the bottom right of D6 can not follow the rules with a \"\\\" line at E7. E7 is a \"/\" line or empty.\nThe corner at the bottom right of E6 can not follow the rules with a \"/\" line at E7. So E7 is empty.",
      set: [[46,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
