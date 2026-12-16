// Arrow Maze, board 05 (size 7), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('arrow-maze', 5, {
  size: 7,
  id: 'eyJ2IjoxLCJnIjoiYXJyb3ctbWF6ZSIsImQiOnsibiI6NywiZCI6IjQ0NDIzNjYzMjQ0NjY2MDEzMzY0NjA0NS4xMTYwMDQwMTE2MzExMjcxNzAyMjc2MjYiLCJnIjoiMCwyMSwxLDAsMCwwLDAsMCwyNywwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCwwLDAsMCw0OSwwLDAsMCwxMywwLDAsMzUsMCwwLDQzLDAsMCwzMCwwLDM0LDAsMCwwLDYsMCwwLDAsMCw4In19',
  steps: [
    // 1
    { hint: "42 comes just before 43, and only the arrow of F6 (a free cell) points at 43.",
      set: [[40,42]] },
    // 2
    { hint: "Only 44 can sit in E5: the arrows link no other number through it. So E5 is 44.",
      set: [[32,44]] },
    // 3
    { hint: "Only 5 can sit in A6: the arrows link no other number through it. So A6 is 5.",
      set: [[35,5]] },
    // 4
    { hint: "The numbers from 1 to 5 must chain along the arrows. 2 fits only in C7.",
      set: [[44,2]] },
    // 5
    { hint: "7 lies on the arrow of 6 and its arrow points at 8. Only F7 does both.",
      set: [[47,7]] },
    // 6
    { hint: "The numbers from 2 to 5 must chain along the arrows. 3 fits only in E7.",
      set: [[46,3]] },
    // 7
    { hint: "4 lies on the arrow of 3 and its arrow points at 5. Only A7 does both.",
      set: [[42,4]] },
    // 8
    { hint: "9 follows 8, and only one free cell, D7, lies along the arrow of 8.",
      set: [[45,9]] },
    // 9
    { hint: "12 comes just before 13, and only the arrow of A1 (a free cell) points at 13.",
      set: [[0,12]] },
    // 10
    { hint: "The numbers from 9 to 12 must chain along the arrows. 10 fits only in A4.",
      set: [[21,10]] },
    // 11
    { hint: "11 lies on the arrow of 10 and its arrow points at 12. Only A3 does both.",
      set: [[14,11]] },
    // 12
    { hint: "14 follows 13, and only one free cell, A2, lies along the arrow of 13.",
      set: [[7,14]] },
    // 13
    { hint: "33 comes just before 34, and only the arrow of D6 (a free cell) points at 34.",
      set: [[38,33]] },
    // 14
    { hint: "32 comes just before 33, and only the arrow of D2 (a free cell) points at 33.",
      set: [[10,32]] },
    // 15
    { hint: "31 lies on the arrow of 30 and its arrow points at 32. Only G2 does both.",
      set: [[13,31]] },
    // 16
    { hint: "Only 29 can sit in C5: the arrows link no other number through it. So C5 is 29.",
      set: [[30,29]] },
    // 17
    { hint: "28 lies on the arrow of 27 and its arrow points at 29. Only C2 does both.",
      set: [[9,28]] },
    // 18
    { hint: "Only 26 can sit in E2: the arrows link no other number through it. So E2 is 26.",
      set: [[11,26]] },
    // 19
    { hint: "25 comes just before 26, and only the arrow of F2 (a free cell) points at 26.",
      set: [[12,25]] },
    // 20
    { hint: "Only 15 can sit in C4: the arrows link no other number through it. So C4 is 15.",
      set: [[23,15]] },
    // 21
    { hint: "16 follows 15, and only one free cell, B5, lies along the arrow of 15.",
      set: [[29,16]] },
    // 22
    { hint: "The numbers from 16 to 21 must chain along the arrows. 19 fits only in G1.",
      set: [[6,19]] },
    // 23
    { hint: "20 lies on the arrow of 19 and its arrow points at 21. Only F1 does both.",
      set: [[5,20]] },
    // 24
    { hint: "The numbers from 21 to 25 must chain along the arrows. 22 fits only in B3.",
      set: [[15,22]] },
    // 25
    { hint: "17 follows 16, and only one free cell, B4, lies along the arrow of 16.",
      set: [[22,17]] },
    // 26
    { hint: "18 lies on the arrow of 17 and its arrow points at 19. Only B6 does both.",
      set: [[36,18]] },
    // 27
    { hint: "23 follows 22, and only one free cell, D1, lies along the arrow of 22.",
      set: [[3,23]] },
    // 28
    { hint: "24 lies on the arrow of 23 and its arrow points at 25. Only E1 does both.",
      set: [[4,24]] },
    // 29
    { hint: "36 follows 35, and only one free cell, D3, lies along the arrow of 35.",
      set: [[17,36]] },
    // 30
    { hint: "Only 47 can sit in E3: the arrows link no other number through it. So E3 is 47.",
      set: [[18,47]] },
    // 31
    { hint: "46 comes just before 47, and only the arrow of G3 (a free cell) points at 47.",
      set: [[20,46]] },
    // 32
    { hint: "45 lies on the arrow of 44 and its arrow points at 46. Only F4 does both.",
      set: [[26,45]] },
    // 33
    { hint: "48 lies on the arrow of 47 and its arrow points at 49. Only C3 does both.",
      set: [[16,48]] },
    // 34
    { hint: "41 comes just before 42, and only the arrow of F3 (a free cell) points at 42.",
      set: [[19,41]] },
    // 35
    { hint: "40 comes just before 41, and only the arrow of E4 (a free cell) points at 41.",
      set: [[25,40]] },
    // 36
    { hint: "The numbers from 36 to 40 must chain along the arrows. 37 fits only in G6.",
      set: [[41,37]] },
    // 37
    { hint: "38 follows 37, and only one free cell, F5, lies along the arrow of 37.",
      set: [[33,38]] },
    // 38
    { hint: "39 lies on the arrow of 38 and its arrow points at 40. Only G4 does both.",
      set: [[27,39]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
