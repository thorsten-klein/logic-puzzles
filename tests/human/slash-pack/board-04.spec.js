// Slash Pack, board 04 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('slash-pack', 4, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoic2xhc2gtcGFjayIsImQiOnsibiI6NywiTiI6NSwiZyI6IjIxLjE0LjI1My4uLjMuNC4uLi4uLi4uLi4uMjQ0Mi4uLi41MTUuNS4uMTMuLi4uLjMiLCJmIjoiMDAwMDAwMDAwMDMwMDAwMDMwMDAwMDAwMDIwMDAwMjAwMDAwMDAwMzAwMDAyMDMwMCIsInByZXNldCI6IjAwMDAwMDAwMDAwMDAzMDAwMDAwMDAwMzMwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAifX0',
  steps: [
    // 1
    { hint: "The corner at the bottom right of B4 can not follow the rules with a \"/\" line or empty at B4. So B4 is a \"\\\" line.",
      set: [[22,2]] },
    // 2
    { hint: "The regions around A4 can not follow the rules with a \"\\\" line or empty at A4. So A4 is a \"/\" line.",
      set: [[21,1]] },
    // 3
    { hint: "The regions around C6 can not follow the rules with a \"\\\" line or empty at C6. So C6 is a \"/\" line.",
      set: [[37,1]] },
    // 4
    { hint: "The regions around B7 can not follow the rules with a \"/\" line or a \"\\\" line at B7. So B7 is empty.",
      set: [[43,3]] },
    // 5
    { hint: "The corner at the bottom right of C6 can not follow the rules with a \"\\\" line at D7. D7 is a \"/\" line or empty.\nThe corner at the bottom right of D6 can not follow the rules with a \"/\" line at D7. So D7 is empty.",
      set: [[45,3]] },
    // 6
    { hint: "The corner at the bottom right of C4 can not follow the rules with a \"\\\" line at D5. D5 is a \"/\" line or empty.\nThe corner at the bottom right of D5 can not follow the rules with a \"/\" line at E5. E5 is a \"\\\" line or empty.\nThe corner at the bottom right of E4 can not follow the rules with a \"/\" line or empty at F5. So F5 is a \"\\\" line.",
      set: [[33,2]] },
    // 7
    { hint: "The corner at the bottom right of F5 can not follow the rules with a \"\\\" line or empty at F6. So F6 is a \"/\" line.",
      set: [[40,1]] },
    // 8
    { hint: "The regions around C2 can not follow the rules with a \"\\\" line or empty at C2. So C2 is a \"/\" line.",
      set: [[9,1]] },
    // 9
    { hint: "The corner at the bottom right of C1 can not follow the rules with a \"/\" line or empty at C1. So C1 is a \"\\\" line.",
      set: [[2,2]] },
    // 10
    { hint: "The corner at the bottom right of B2 can not follow the rules with a \"\\\" line or empty at B3. So B3 is a \"/\" line.",
      set: [[15,1]] },
    // 11
    { hint: "The corner at the bottom right of C2 can not follow the rules with a \"\\\" line at D3. D3 is a \"/\" line or empty.\nThe corner at the bottom right of C3 can not follow the rules with a \"/\" line at D3. So D3 is empty.",
      set: [[17,3]] },
    // 12
    { hint: "The corner at the bottom right of D3 can not follow the rules with a \"\\\" line or empty at E3. So E3 is a \"/\" line.",
      set: [[18,1]] },
    // 13
    { hint: "The corner at the bottom right of D1 can not follow the rules with a \"\\\" line at E2. E2 is a \"/\" line or empty.\nThe corner at the bottom right of D2 can not follow the rules with a \"/\" line at E2. So E2 is empty.",
      set: [[11,3]] },
    // 14
    { hint: "The corner at the bottom right of E2 can not follow the rules with a \"/\" line or empty at F3. So F3 is a \"\\\" line.",
      set: [[19,2]] },
    // 15
    { hint: "The corner at the bottom right of F3 can not follow the rules with a \"\\\" line or empty at G3. So G3 is a \"/\" line.",
      set: [[20,1]] },
    // 16
    { hint: "The corner at the bottom right of E6 can not follow the rules with a \"/\" line or empty at F7. So F7 is a \"\\\" line.",
      set: [[47,2]] },
    // 17
    { hint: "The corner at the bottom right of E1 can not follow the rules with a \"/\" line at F1. F1 is a \"\\\" line or empty.\nThe corner at the bottom right of F1 can not follow the rules with a \"\\\" line at F1. So F1 is empty.",
      set: [[5,3]] },
    // 18
    { hint: "The corner at the bottom right of C4 can not follow the rules with a \"\\\" line at D5. D5 is a \"/\" line or empty.\nThe corner at the bottom right of D5 can not follow the rules with a \"/\" line at E5. E5 is a \"\\\" line or empty.\nThe corner at the bottom right of E5 can not follow the rules with a \"\\\" line at E5. So E5 is empty.",
      set: [[32,3]] },
    // 19
    { hint: "The corner at the bottom right of C4 can not follow the rules with a \"\\\" line at D5. D5 is a \"/\" line or empty.\nThe corner at the bottom right of D4 can not follow the rules with a \"/\" line at D5. So D5 is empty.",
      set: [[31,3]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
