// Gaidoaro, board 04 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('gaidoaro', 4, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiZ2FpZG9hcm8iLCJkIjp7InIiOjgsImMiOjgsInMiOjE5LCJhIjoiLjMuLjIuLi4zLi4uLi4uLi4uLi4uLi4xLi4uMC4uLi4uLi4uLi4uLjMuLjMuLi4uLi4zLi4xMi4uLi4wLi4uLiJ9fQ',
  steps: [
    // 1
    { hint: "The arrow points the way to the star, so the cell it points at is white.",
      set: [[2,2]] },
    // 2
    { hint: "The arrow points the way to the star, so the cell it points at is white.",
      set: [[3,2]] },
    // 3
    { hint: "The arrow points the way to the star, so the cell it points at is white.",
      set: [[9,2]] },
    // 4
    { hint: "The arrow points the way to the star, so the cell it points at is white.",
      set: [[31,2]] },
    // 5
    { hint: "The arrow points the way to the star, so the cell it points at is white.",
      set: [[41,2]] },
    // 6
    { hint: "The arrow points the way to the star, so the cell it points at is white.",
      set: [[44,2]] },
    // 7
    { hint: "The arrow points the way to the star, so the cell it points at is white.",
      set: [[51,2]] },
    // 8
    { hint: "The arrow points the way to the star, so the cell it points at is white.",
      set: [[61,2]] },
    // 9
    { hint: "Suppose A1 is a white cell.\nNow the white cells form a loop. So A1 is a shaded cell.",
      set: [[0,1]] },
    // 10
    { hint: "Suppose C2 is a white cell.\nNow the white cells form a loop. So C2 is a shaded cell.",
      set: [[10,1]] },
    // 11
    { hint: "Shaded cells must never touch by a side.",
      set: [[18,2]] },
    // 12
    { hint: "Shaded cells must never touch by a side.",
      set: [[11,2]] },
    // 13
    { hint: "Suppose E2 is a white cell.\nNow the white cells form a loop. So E2 is a shaded cell.",
      set: [[12,1]] },
    // 14
    { hint: "Shaded cells must never touch by a side.",
      set: [[20,2]] },
    // 15
    { hint: "Shaded cells must never touch by a side.",
      set: [[13,2]] },
    // 16
    { hint: "Suppose B3 is a white cell.\nNow the white cells form a loop. So B3 is a shaded cell.",
      set: [[17,1]] },
    // 17
    { hint: "Shaded cells must never touch by a side.",
      set: [[16,2]] },
    // 18
    { hint: "Shaded cells must never touch by a side.",
      set: [[25,2]] },
    // 19
    { hint: "Suppose C4 is a white cell.\nNow the white cells form a loop. So C4 is a shaded cell.",
      set: [[26,1]] },
    // 20
    { hint: "Shaded cells must never touch by a side.",
      set: [[34,2]] },
    // 21
    { hint: "Suppose E4 is a white cell.\nNow the white cells form a loop. So E4 is a shaded cell.",
      set: [[28,1]] },
    // 22
    { hint: "Shaded cells must never touch by a side.",
      set: [[36,2]] },
    // 23
    { hint: "Shaded cells must never touch by a side.",
      set: [[29,2]] },
    // 24
    { hint: "Suppose D5 is a white cell.\nNow the white cells form a loop. So D5 is a shaded cell.",
      set: [[35,1]] },
    // 25
    { hint: "Suppose C6 is a white cell.\nNow the white cells form a loop. So C6 is a shaded cell.",
      set: [[42,1]] },
    // 26
    { hint: "Suppose B5 is a shaded cell.\nNow B1 and C5 can no longer connect. So B5 is a white cell.",
      set: [[33,2]] },
    // 27
    { hint: "Suppose A5 is a white cell.\nNow the white cells form a loop. So A5 is a shaded cell.",
      set: [[32,1]] },
    // 28
    { hint: "Shaded cells must never touch by a side.",
      set: [[24,2]] },
    // 29
    { hint: "Suppose E7 is a white cell.\nNow the white cells form a loop. So E7 is a shaded cell.",
      set: [[52,1]] },
    // 30
    { hint: "Shaded cells must never touch by a side.",
      set: [[60,2]] },
    // 31
    { hint: "Suppose F6 is a white cell.\nNow the white cells form a loop. So F6 is a shaded cell.",
      set: [[45,1]] },
    // 32
    { hint: "Shaded cells must never touch by a side.",
      set: [[37,2]] },
    // 33
    { hint: "Shaded cells must never touch by a side.",
      set: [[46,2]] },
    // 34
    { hint: "Suppose G5 is a white cell.\nNow the white cells form a loop. So G5 is a shaded cell.",
      set: [[38,1]] },
    // 35
    { hint: "Shaded cells must never touch by a side.",
      set: [[30,2]] },
    // 36
    { hint: "Shaded cells must never touch by a side.",
      set: [[39,2]] },
    // 37
    { hint: "Suppose G3 is a white cell.\nNow the white cells form a loop. So G3 is a shaded cell.",
      set: [[22,1]] },
    // 38
    { hint: "Shaded cells must never touch by a side.",
      set: [[14,2]] },
    // 39
    { hint: "Shaded cells must never touch by a side.",
      set: [[21,2]] },
    // 40
    { hint: "Suppose F1 is a white cell.\nNow the white cells form a loop. So F1 is a shaded cell.",
      set: [[5,1]] },
    // 41
    { hint: "Shaded cells must never touch by a side.",
      set: [[6,2]] },
    // 42
    { hint: "Suppose H2 is a white cell.\nNow the white cells form a loop. So H2 is a shaded cell.",
      set: [[15,1]] },
    // 43
    { hint: "Shaded cells must never touch by a side.",
      set: [[7,2]] },
    // 44
    { hint: "Suppose H6 is a white cell.\nNow the white cells form a loop. So H6 is a shaded cell.",
      set: [[47,1]] },
    // 45
    { hint: "Shaded cells must never touch by a side.",
      set: [[55,2]] },
    // 46
    { hint: "Suppose B7 is a white cell.\nNow the white cells form a loop. So B7 is a shaded cell.",
      set: [[49,1]] },
    // 47
    { hint: "Shaded cells must never touch by a side.",
      set: [[48,2]] },
    // 48
    { hint: "Shaded cells must never touch by a side.",
      set: [[57,2]] },
    // 49
    { hint: "Suppose C8 is a white cell.\nNow the white cells form a loop. So C8 is a shaded cell.",
      set: [[58,1]] },
    // 50
    { hint: "Suppose A8 is a shaded cell.\nNow B1 and B8 can no longer connect. So A8 is a white cell.",
      set: [[56,2]] },
    // 51
    { hint: "Suppose G8 is a white cell.\nNow the white cells form a loop. So G8 is a shaded cell.",
      set: [[62,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
