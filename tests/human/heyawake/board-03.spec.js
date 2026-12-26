// Heyawake, board 03 (size 8), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('heyawake', 3, {
  size: 8,
  id: 'eyJ2IjoxLCJnIjoiaGV5YXdha2UiLCJkIjp7InIiOjgsImMiOjgsImciOiIwMDAwMDAwMDAxMDEwMTAyMDAwMDAwMDAwMTAxMDEwMjAzMDQwNTA2MDEwMTAxMDcwMzA0MDUwNjAxMDEwMTA3MDgwOTA1MGEwYTBiMGIwYjA4MDkwNTBhMGEwYzBjMGMwZDA5MGUwYTBhMGMwYzBjMGQwZjBlMGcwZzBjMGMwYyIsIm4iOiItMSwtMSwtMSwtMSwtMSwtMSwtMSwwLC0xLC0xLDEsMCwyLC0xLC0xLC0xLDAifX0',
  steps: [
    // 1
    { hint: "This room has a 0. All its cells stay white.",
      set: [[23,2],[31,2]] },
    // 2
    { hint: "This room has a 0. All its cells stay white.",
      set: [[37,2],[38,2],[39,2]] },
    // 3
    { hint: "This room has a 0. All its cells stay white.",
      set: [[59,2],[60,2]] },
    // 4
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[15,1]] },
    // 5
    { hint: "Shaded cells may not touch by a side.",
      set: [[7,2]] },
    // 6
    { hint: "Shaded cells may not touch by a side.",
      set: [[14,2]] },
    // 7
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[47,1]] },
    // 8
    { hint: "Shaded cells may not touch by a side.",
      set: [[46,2]] },
    // 9
    { hint: "Shaded cells may not touch by a side.",
      set: [[55,2]] },
    // 10
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[30,1]] },
    // 11
    { hint: "Shaded cells may not touch by a side.",
      set: [[22,2]] },
    // 12
    { hint: "Shaded cells may not touch by a side.",
      set: [[29,2]] },
    // 13
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[45,1]] },
    // 14
    { hint: "This room already has its 2 shaded cells. The rest stay white.",
      set: [[53,2],[54,2],[61,2],[62,2],[63,2]] },
    // 15
    { hint: "Shaded cells may not touch by a side.",
      set: [[44,2]] },
    // 16
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[58,1]] },
    // 17
    { hint: "Shaded cells may not touch by a side.",
      set: [[50,2]] },
    // 18
    { hint: "Shaded cells may not touch by a side.",
      set: [[57,2]] },
    // 19
    { hint: "Suppose G1 is a shaded cell.\nNow A1 and H1 can no longer connect. So G1 is a white cell.",
      set: [[6,2]] },
    // 20
    { hint: "Suppose D5 is a shaded cell.\nThen E5, D6, D7 and E7 are white cells, since this room already has its 1 shaded cell. The rest stay white.\nNow a rule is broken at C7, D7, E7 and F7: A straight white line may not cross two room borders. This cell must be shaded to break it. So D5 is a white cell.",
      set: [[35,2]] },
    // 21
    { hint: "Suppose E5 is a shaded cell.\nThen D6, D7 and E7 are white cells, since this room already has its 1 shaded cell. The rest stay white.\nNow a rule is broken at C7, D7, E7 and F7: A straight white line may not cross two room borders. This cell must be shaded to break it. So E5 is a white cell.",
      set: [[36,2]] },
    // 22
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[34,1]] },
    // 23
    { hint: "Shaded cells may not touch by a side.",
      set: [[26,2]] },
    // 24
    { hint: "Shaded cells may not touch by a side.",
      set: [[33,2]] },
    // 25
    { hint: "Shaded cells may not touch by a side.",
      set: [[42,2]] },
    // 26
    { hint: "Suppose D6 is a shaded cell.\nThen D7 and E7 are white cells, since this room already has its 1 shaded cell. The rest stay white.\nNow a rule is broken at C7, D7, E7 and F7: A straight white line may not cross two room borders. This cell must be shaded to break it. So D6 is a white cell.",
      set: [[43,2]] },
    // 27
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[41,1]] },
    // 28
    { hint: "Shaded cells may not touch by a side.",
      set: [[40,2]] },
    // 29
    { hint: "Shaded cells may not touch by a side.",
      set: [[49,2]] },
    // 30
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[48,1]] },
    // 31
    { hint: "Shaded cells may not touch by a side.",
      set: [[56,2]] },
    // 32
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[51,1]] },
    // 33
    { hint: "This room already has its 1 shaded cell. The rest stay white.",
      set: [[52,2]] },
    // 34
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[28,1]] },
    // 35
    { hint: "Shaded cells may not touch by a side.",
      set: [[20,2]] },
    // 36
    { hint: "Shaded cells may not touch by a side.",
      set: [[27,2]] },
    // 37
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[25,1]] },
    // 38
    { hint: "Shaded cells may not touch by a side.",
      set: [[17,2]] },
    // 39
    { hint: "Shaded cells may not touch by a side.",
      set: [[24,2]] },
    // 40
    { hint: "Suppose A3 is a shaded cell.\nNow A1 and A4 can no longer connect. So A3 is a white cell.",
      set: [[16,2]] },
    // 41
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[18,1]] },
    // 42
    { hint: "Shaded cells may not touch by a side.",
      set: [[10,2]] },
    // 43
    { hint: "Shaded cells may not touch by a side.",
      set: [[19,2]] },
    // 44
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[21,1]] },
    // 45
    { hint: "Shaded cells may not touch by a side.",
      set: [[13,2]] },
    // 46
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[11,1]] },
    // 47
    { hint: "Shaded cells may not touch by a side.",
      set: [[3,2]] },
    // 48
    { hint: "Shaded cells may not touch by a side.",
      set: [[12,2]] },
    // 49
    { hint: "Suppose C1 is a shaded cell.\nNow A1 and D1 can no longer connect. So C1 is a white cell.",
      set: [[2,2]] },
    // 50
    { hint: "Suppose E1 is a shaded cell.\nNow A1 and F1 can no longer connect. So E1 is a white cell.",
      set: [[4,2]] },
    // 51
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[5,1]] },
    // 52
    { hint: "Suppose A5 is a shaded cell.\nNow A1 and B5 can no longer connect. So A5 is a white cell.",
      set: [[32,2]] },
    // 53
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[8,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
