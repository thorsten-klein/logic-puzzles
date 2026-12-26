// Heyawake, board 04 (size 9), played like a person: with a mouse and on a phone.
// Made by tests/human/make-boards.js. The steps are in tests/lib/human.js.
//
// Each step: the player taps Hint, which must show exactly this text and
// propose exactly this change. The player makes the change by hand.
// set: [state index, value] pairs; add / remove: whole pieces.

const { test, boardSpec } = require('../../lib/human');

const board = boardSpec('heyawake', 4, {
  size: 9,
  id: 'eyJ2IjoxLCJnIjoiaGV5YXdha2UiLCJkIjp7InIiOjksImMiOjksImciOiIwMDAwMDEwMTAxMDIwMjAzMDMwNDA1MDEwMTAxMDIwMjAzMDMwNDA1MDEwMTAxMDIwMjA2MDcwODA5MDEwMTAxMDIwMjA2MDcwODA5MGEwYTBhMGEwYjBjMGMwZDA5MGEwYTBhMGEwYjBlMGUwZDA5MGYwZzBnMGcwYjBlMGUwZDBoMGYwZzBnMGcwYjBlMGUwaTBoMGowajBrMGswazBrMGwiLCJuIjoiLTEsNSwyLDAsMCwtMSwtMSwtMSwtMSwwLDEsMSwwLC0xLC0xLC0xLDIsLTEsMCwwLC0xLDAifX0',
  steps: [
    // 1
    { hint: "This room has a 0. All its cells stay white.",
      set: [[7,2],[8,2],[16,2],[17,2]] },
    // 2
    { hint: "This room has a 0. All its cells stay white.",
      set: [[9,2],[18,2]] },
    // 3
    { hint: "This room has a 0. All its cells stay white.",
      set: [[28,2],[37,2],[46,2],[55,2]] },
    // 4
    { hint: "This room has a 0. All its cells stay white.",
      set: [[43,2],[44,2]] },
    // 5
    { hint: "This room has a 0. All its cells stay white.",
      set: [[72,2]] },
    // 6
    { hint: "This room has a 0. All its cells stay white.",
      set: [[74,2],[75,2]] },
    // 7
    { hint: "This room has a 0. All its cells stay white.",
      set: [[80,2]] },
    // 8
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[73,1]] },
    // 9
    { hint: "Shaded cells may not touch by a side.",
      set: [[64,2]] },
    // 10
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[19,1]] },
    // 11
    { hint: "Shaded cells may not touch by a side.",
      set: [[10,2]] },
    // 12
    { hint: "Shaded cells may not touch by a side.",
      set: [[20,2]] },
    // 13
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[11,1]] },
    // 14
    { hint: "Shaded cells may not touch by a side.",
      set: [[2,2]] },
    // 15
    { hint: "Shaded cells may not touch by a side.",
      set: [[12,2]] },
    // 16
    { hint: "Suppose A8 is a shaded cell.\nNow A1 and A9 can no longer connect. So A8 is a white cell.",
      set: [[63,2]] },
    // 17
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[65,1]] },
    // 18
    { hint: "Shaded cells may not touch by a side.",
      set: [[56,2]] },
    // 19
    { hint: "Shaded cells may not touch by a side.",
      set: [[66,2]] },
    // 20
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[54,1]] },
    // 21
    { hint: "Shaded cells may not touch by a side.",
      set: [[45,2]] },
    // 22
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[47,1]] },
    // 23
    { hint: "This room already has its 1 shaded cell. The rest stay white.",
      set: [[38,2],[39,2],[40,2],[41,2],[48,2],[49,2],[50,2]] },
    // 24
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[36,1]] },
    // 25
    { hint: "Shaded cells may not touch by a side.",
      set: [[27,2]] },
    // 26
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[29,1]] },
    // 27
    { hint: "Shaded cells may not touch by a side.",
      set: [[30,2]] },
    // 28
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[42,1]] },
    // 29
    { hint: "This room already has its 1 shaded cell. The rest stay white.",
      set: [[51,2],[60,2],[69,2]] },
    // 30
    { hint: "Shaded cells may not touch by a side.",
      set: [[33,2]] },
    // 31
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[52,1]] },
    // 32
    { hint: "Shaded cells may not touch by a side.",
      set: [[53,2]] },
    // 33
    { hint: "Shaded cells may not touch by a side.",
      set: [[61,2]] },
    // 34
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[57,1]] },
    // 35
    { hint: "Shaded cells may not touch by a side.",
      set: [[58,2]] },
    // 36
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[59,1]] },
    // 37
    { hint: "This room already has its 2 shaded cells. The rest stay white.",
      set: [[67,2],[68,2]] },
    // 38
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[70,1]] },
    // 39
    { hint: "Shaded cells may not touch by a side.",
      set: [[71,2]] },
    // 40
    { hint: "Shaded cells may not touch by a side.",
      set: [[79,2]] },
    // 41
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[0,1]] },
    // 42
    { hint: "Shaded cells may not touch by a side.",
      set: [[1,2]] },
    // 43
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[31,1]] },
    // 44
    { hint: "Shaded cells may not touch by a side.",
      set: [[22,2]] },
    // 45
    { hint: "Shaded cells may not touch by a side.",
      set: [[32,2]] },
    // 46
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[76,1]] },
    // 47
    { hint: "Shaded cells may not touch by a side.",
      set: [[77,2]] },
    // 48
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[35,1]] },
    // 49
    { hint: "Shaded cells may not touch by a side.",
      set: [[26,2]] },
    // 50
    { hint: "Shaded cells may not touch by a side.",
      set: [[34,2]] },
    // 51
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[25,1]] },
    // 52
    { hint: "Shaded cells may not touch by a side.",
      set: [[24,2]] },
    // 53
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[62,1]] },
    // 54
    { hint: "Suppose D3 is a shaded cell.\nNow B1 and C3 can no longer connect. So D3 is a white cell.",
      set: [[21,2]] },
    // 55
    { hint: "Suppose G9 is a shaded cell.\nNow B1 and I8 can no longer connect. So G9 is a white cell.",
      set: [[78,2]] },
    // 56
    { hint: "Suppose D1 is a white cell.\nThen E1 and E2 are shaded cells, since this room needs 5 shaded cells, and only these cells are left.\nNow a rule is broken at E1 and E2: Shaded cells may not touch by a side. So D1 is a shaded cell.",
      set: [[3,1]] },
    // 57
    { hint: "Shaded cells may not touch by a side.",
      set: [[4,2]] },
    // 58
    { hint: "This room needs 5 shaded cells, and only these cells are left.",
      set: [[13,1]] },
    // 59
    { hint: "Shaded cells may not touch by a side.",
      set: [[14,2]] },
    // 60
    { hint: "Suppose F1 is a shaded cell.\nNow B1 and E1 can no longer connect. So F1 is a white cell.",
      set: [[5,2]] },
    // 61
    { hint: "A straight white line may not cross two room borders. This cell must be shaded to break it.",
      set: [[6,1]] },
    // 62
    { hint: "Shaded cells may not touch by a side.",
      set: [[15,2]] },
    // 63
    { hint: "This room needs 2 shaded cells, and only these cells are left.",
      set: [[23,1]] },
  ],
});

for (const run of board.runs) {
  test.describe(board.title, () => {
    test.use(run.use);
    test(run.name, run.play);
  });
}
