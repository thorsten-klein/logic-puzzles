// Hidato, board 03 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('hidato', 3, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiaGlkYXRvIiwiZCI6eyJyIjo3LCJjIjo3LCJnIjoiMCwwLDAsMCwwLDEzLDAsMCwwLDIxLDQ5LDAsMTUsMSwyNSwwLDAsMTAsMCwyLDAsMjcsMjYsMCwwLDYsMCwzLDAsMzMsMzQsMCw4LDAsMCwwLDI5LDAsMCw0NSw0MCw0MiwzMCwwLDAsMzcsMCwwLDAifX0',
  steps: [
    // 1
    { hint: "9 sits between 8 and 10. Only D4 touches both.",
      set: [[24,9]] },
    // 2
    { hint: "28 sits between 27 and 29. Only A5 touches both.",
      set: [[28,28]] },
    // 3
    { hint: "The numbers between 30 and 33 must form one path. 31 fits only in B7.",
      set: [[43,31]] },
    // 4
    { hint: "Only 23 can reach A1: no other number has a path through it. So A1 is 23.",
      set: [[0,23]] },
    // 5
    { hint: "Only 14 can reach G1: no other number has a path through it. So G1 is 14.",
      set: [[6,14]] },
    // 6
    { hint: "Only 24 can reach A2: no other number has a path through it. So A2 is 24.",
      set: [[7,24]] },
    // 7
    { hint: "Only 20 can reach B3: no other number has a path through it. So B3 is 20.",
      set: [[15,20]] },
    // 8
    { hint: "The numbers between 15 and 20 must form one path. 17 fits only in D1.",
      set: [[3,17]] },
    // 9
    { hint: "18 must be next to 17 at D1 and at most 2 steps from 20 at B3. Only C1 is.",
      set: [[2,18]] },
    // 10
    { hint: "19 sits between 18 and 20. Only B2 touches both.",
      set: [[8,19]] },
    // 11
    { hint: "22 sits between 21 and 23. Only B1 touches both.",
      set: [[1,22]] },
    // 12
    { hint: "Only 48 can reach C3: no other number has a path through it. So C3 is 48.",
      set: [[16,48]] },
    // 13
    { hint: "46 must be next to 45 at E6 and at most 2 steps from 48 at C3. Only D5 is.",
      set: [[31,46]] },
    // 14
    { hint: "47 sits between 46 and 48. Only C4 touches both.",
      set: [[23,47]] },
    // 15
    { hint: "Only 4 can reach G3: no other number has a path through it. So G3 is 4.",
      set: [[20,4]] },
    // 16
    { hint: "5 sits between 4 and 6. Only F4 touches both.",
      set: [[26,5]] },
    // 17
    { hint: "7 sits between 6 and 8. Only F5 touches both.",
      set: [[33,7]] },
    // 18
    { hint: "Only 11 can reach E3: no other number has a path through it. So E3 is 11.",
      set: [[18,11]] },
    // 19
    { hint: "12 sits between 11 and 13. Only E2 touches both.",
      set: [[11,12]] },
    // 20
    { hint: "16 sits between 15 and 17. Only E1 touches both.",
      set: [[4,16]] },
    // 21
    { hint: "Only 41 can reach G5: no other number has a path through it. So G5 is 41.",
      set: [[34,41]] },
    // 22
    { hint: "Only 32 can reach A6: no other number has a path through it. So A6 is 32.",
      set: [[35,32]] },
    // 23
    { hint: "Only 36 can reach C7: no other number has a path through it. So C7 is 36.",
      set: [[44,36]] },
    // 24
    { hint: "Only 35 can reach C6: no other number has a path through it. So C6 is 35.",
      set: [[37,35]] },
    // 25
    { hint: "Only 38 can reach D6: no other number has a path through it. So D6 is 38.",
      set: [[38,38]] },
    // 26
    { hint: "39 sits between 38 and 40. Only E7 touches both.",
      set: [[46,39]] },
    // 27
    { hint: "44 must be at most 2 steps from 42 at G6 and next to 45 at E6. Only F7 is.",
      set: [[47,44]] },
    // 28
    { hint: "43 sits between 42 and 44. Only G7 touches both.",
      set: [[48,43]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
