// Common English words for the word puzzles (Word Finder, Nine Letters,
// Spider Web). Upper case, letters only. Exposes the global `Words`.

const Words = (() => {
  const raw = `
able acid aged also area army away baby back ball band bank base bath bear beat been beer bell belt best bill bird
blow blue boat body bomb bond bone book boom born boss both bowl bulk burn bush busy cake call calm came camp card
care case cash cast cell chat chef chip city club coal coat code cold come cook cool cope copy core corn cost crew
crop dark data date dawn days dead deal dear debt deep deny desk diet disc dish door dose down draw drew drop drug
dual duck dust duty each earn ease east easy edge else even ever exit face fact fail fair fall farm fast fate fear
feed feel feet fell felt file fill film find fine fire firm fish five flat flow food foot form fort four free from
fuel full fund gain game gate gave gear gift girl give glad goal goes gold golf gone good gray grew grow hair half
hall hand hang hard harm hate have head hear heat held hell help here hero high hill hire hold hole holy home hope
host hour huge hung hunt hurt idea inch into iron item jack jane jean join joke jump jury just keen keep kept kick
kind king knee knew know lack lady laid lake land lane last late lead left less life lift like line link list live
load loan lock long look lord lose loss lost love luck made mail main make male mall many mark mass meal mean meat
meet menu mere mile milk mill mind mine miss mode mood moon more most move much must name navy near neck need news
next nice nine none nose note okay once only onto open oral over pace pack page paid pain pair palm park part pass
past path peak pick pile pink pipe plan play plot plus poem poet pole poll pool poor port post pull pure push race
rail rain rank rare rate read real rear rely rent rest rice rich ride ring rise risk road rock role roll roof room
root rope rose rule rush safe said sake sale salt same sand save seat seed seek seem seen self sell send sent ship
shoe shop shot show shut sick side sign silk sing sink site size skin slip slow snow soft soil sold sole some song
soon sort soul spot star stay step stop such suit sure take tale talk tall tank tape task team tear tell tend term
test text than that them then they thin this thus tide till time tiny told tone took tool tour town tree trip true
tune turn twin type unit upon used user vast very view vote wage wait wake walk wall want warm wash wave ways weak
wear week well went were west what when whom wide wife wild will wind wine wing wire wise wish with wood word wore
work yard yeah year your zero zone
about above actor acute admit adopt adult after again agent agree ahead alarm album alert alike alive allow alone
along alter among anger angle angry apart apple apply arena argue arise array aside asset audio avoid award aware
badly baker basic basis beach began begin being below bench birth black blade blame blind block blood board boost
booth bound brain brand bread break breed brick brief bring broad broke brown build built buyer cable carry catch
cause chain chair chart chase cheap check chest chief child china chose civil claim class clean clear clerk click
clock close coach coast could count court cover craft crash cream crime cross crowd crown curve cycle daily dance
dated dealt death delay depth doing doubt dozen draft drama drawn dream dress drink drive drove dying eager early
earth eight elite empty enemy enjoy enter entry equal error event every exact exist extra faith false fault fiber
field fifth fifty fight final first flash fleet floor fluid focus force forth forty forum found frame frank fraud
fresh front fruit fully funny giant given glass globe going grace grade grand grant grass great green gross group
grown guard guess guest guide happy heart heavy hence horse hotel house human ideal image index inner input issue
joint judge known label large laser later laugh layer learn lease least leave legal level light limit links lives
local logic loose lower lucky lunch lying magic major maker march match maybe mayor meant media metal might minor
minus mixed model money month moral motor mount mouse mouth movie music needs never newly night noise north noted
novel nurse occur ocean offer often order other ought paint panel paper party peace phase phone photo piece pilot
pitch place plain plane plant plate point pound power press price pride prime print prior prize proof proud prove
queen quick quiet quite radio raise range rapid ratio reach ready refer right rival river robin rough round route
royal rural scale scene scope score sense serve seven shall shape share sharp sheet shelf shell shift shirt shock
shoot short shown sight since sixth sixty sized skill sleep slide small smart smile smith smoke solid solve sorry
sound south space spare speak speed spend spent split spoke sport staff stage stake stand start state steam steel
stick still stock stone stood store storm story strip stuck study stuff style sugar suite super sweet table taken
taste taxes teach teeth thank theme there these thick thing think third those three threw throw tight times tired
title today topic total touch tough tower track trade train treat trend trial tried tries truck truly trust truth
twice under undue union unity until upper upset urban usage usual valid value video virus visit vital voice waste
watch water wheel where which while white whole whose woman women world worry worse worst worth would wound write
wrong wrote young youth
across action active actual advice advise affect afford afraid agency agenda almost always amount animal annual
answer anyone appeal appear around arrive artist aspect assess assist attach attack attend august author autumn
avenue backed barely battle beauty became become before behalf behind belief belong better beyond bishop border
bottle bottom bought branch breath bridge bright broken budget burden button camera cancer cannot carbon career
castle casual caught center centre chance change charge choice choose chosen church circle client closed closer
coffee column combat coming common copper corner costly county couple course covers create credit crisis custom
damage danger dealer debate decade decide defeat defend define degree demand depend deputy desert design desire
detail detect device differ dinner direct doctor dollar domain double driven driver during easily eating editor
effect effort eighth either eleven emerge empire employ enable ending energy engage engine enough ensure entire
entity equity escape estate ethnic exceed except excess expand expect expert export extend extent fabric facing
factor failed fairly fallen family famous father fellow female figure finger finish fiscal flight flying follow
forest forget formal format former foster fourth friend frozen future garden gather gender genius gentle gifted
global golden ground growth guilty handed handle happen hardly headed health height hidden holder honest impact
import income indeed injury inside intend intent invest island itself jersey junior killed labour latest latter
launch lawyer leader league leaves legacy length lesson letter lights likely linked liquid listen little living
losing lovely mainly making manage manner margin marine market master matter medium member memory mental merely
merger method middle miller mining minute mirror mobile modern modest moment mostly mother motion moving murder
museum mutual myself narrow nation native nature nearby nearly nobody normal notice notion number object obtain
office offset online option orange origin output oxford packed palace parent partly patent people period permit
person phrase picked planet player please plenty pocket police policy prefer pretty prince prison profit proper
proven public pursue rabbit raised random rarely rather rating reader really reason recall recent record reduce
reform regard regime region relate relief remain remote remove repair repeat replay report rescue resort result
retail retain return reveal review reward riding rising robust ruling safety salary sample saving saying scheme
school screen search season second secret sector secure seeing select seller senior series server settle severe
sexual should signal silent silver simple simply single sister slight smooth social solely sought source speech
spirit spoken spread spring square stable status steady stolen strain stream street stress strict strike string
strong struck studio submit sudden suffer summer summit supply surely survey switch symbol system taking talent
target taught tenant tender tennis thanks theory thirty though threat thrown ticket timber timing tissue title
toward travel treaty trying twelve twenty unable unique united unless unlike update useful valley varied vendor
versus victim vision visual volume walker wealth weekly weight widely winner winter within wonder wooden worker
writer yellow
ability absence academy account accused achieve acquire address advance adverse advised adviser against airline
airport alcohol already analyst ancient another anxiety anxious anybody applied arrange arrival article assault
assumed assured attempt attract average balance banking barrier battery bearing beating because bedroom believe
beneath benefit besides between billion binding brother brought burning cabinet caliber calling capable capital
captain caption capture careful carrier caution ceiling central century certain chamber channel chapter charity
charter checked chicken chronic circuit classic climate closing clothes collect college combine comfort command
comment compact company compare compete complex concept concern concert conduct confirm connect consent consist
contact contain content contest context control convert correct council counsel counter country crucial crystal
culture current cutting dealing decided decline default defense deficit deliver density deposit desktop despite
destroy develop devoted diamond digital discuss disease display dispute distant diverse divided drawing driving
dynamic eastern economy edition element engaged enhance essence evening evident exactly examine example excited
exclude exhibit expense explain explore express extreme factory faculty failing failure fashion feature federal
feeling fiction fifteen filling finance finding fishing fitness foreign forever formula fortune forward founder
freedom further gallery gateway general genetic genuine gigabit greater hanging heading healthy hearing heavily
helpful helping herself highway himself history holding holiday housing however hundred husband illegal illness
imagine imaging improve include initial inquiry insight install instant instead intense interim involve jointly
journal journey justice justify keeping killing kingdom kitchen knowing landing largely lasting leading learned
leisure liberal liberty library license limited listing logical loyalty machine manager married massive maximum
meaning measure medical meeting mention message million mineral minimal minimum missing mission mistake mixture
monitor monthly morning musical mystery natural neither nervous network neutral notable nothing nowhere nuclear
nursing obvious offense officer ongoing opening operate opinion optical organic outcome outdoor outlook outside
overall pacific package painted parking partial partner passage passing passion passive patient pattern payable
payment penalty pending pension percent perfect perform perhaps phoenix picking picture pioneer plastic pointed
popular portion poverty precise predict premier premium prepare present prevent primary printer privacy private
problem proceed process produce product profile program project promise promote protect protein protest provide
publish purpose pushing qualify quality quarter radical railway readily reading reality realize receipt receive
recover reflect regular related release remains removal removed replace request require reserve resolve respect
respond restore retired revenue reverse rollout routine running satisfy science section segment serious service
serving session setting seventh several shortly showing silence silicon similar sitting sixteen skilled smoking
society somehow someone speaker special species sponsor station storage strange stretch student studied subject
succeed success suggest summary support suppose supreme surface surgery surplus survive suspect sustain teacher
telecom telling tension theatre therapy thereby thought through tonight totally touched towards traffic trouble
turning typical uniform unknown unusual upgrade upscale utility variety various vehicle venture version veteran
victory viewing village violent virtual visible waiting walking wanting warning warrant wealthy weather website
wedding weekend welcome welfare western whereas whether willing winning without witness working writing written
`;
  const all = raw.split(/\s+/).filter((w) => /^[a-z]+$/.test(w)).map((w) => w.toUpperCase());
  const byLen = {};
  for (const w of all) { byLen[w.length] ??= []; byLen[w.length].push(w); }

  // Nine-letter words for Nine Letters.
  const nine = `
adventure afternoon agreement attention authority available beautiful beginning breakfast brilliant butterfly
celebrate certainly chocolate childhood community component condition confident construct continent cucumber
dangerous daughters delicious departure determine different direction discovery dinosaurs education elephants
emergency encourage excellent existence expensive important increased knowledge landscape lightning machinery
marketing necessary newspaper operation passenger pineapple political president primarily principle procedure
professor promising quarterly recognize remember represent scientist secretary statement structure substance
telephone temporary therefore different universal wonderful yesterday adventure ambulance blueberry carpenter
detective fireworks hurricane lemonade microwave orchestra paragraph raspberry strawberry submarine sunflower
tradition volunteer waterfall wristwatch something sometimes beginning furniture gardening chemistry character
signature apartment classroom carefully happiness invisible lifestyle marathon nightmare objective paperwork
rainstorm sandstone snowflake spaceship storybook turquoise vegetable warehouse workplace
`.split(/\s+/).filter((w) => /^[a-z]{9}$/.test(w)).map((w) => w.toUpperCase());

  // Clear the word that covers cell k.
  function unmark(s, k) {
    const w = s[k];
    if (!w) return;
    for (let i = 0; i < s.length; i++) if (s[i] === w) s[i] = 0;
  }

  // Selection after a click on k: back one step, one cell longer, or a
  // new start. canAdd(last, k): may cell k follow cell last?
  function nextSelection(sel, k, canAdd) {
    const last = sel.at(-1);
    if (k === last) return sel.slice(0, -1);
    if (sel.length && !sel.includes(k) && canAdd(last, k)) return [...sel, k];
    return [k];
  }

  // A click on a word board. s marks found words (word number + 1) per
  // cell; sel is the cells picked so far. A right click clears the word
  // on the cell. Returns the new selection.
  function click({ s, sel, k, right, letters, words, canAdd }) {
    if (right) unmark(s, k);
    if (right || s[k]) return [];
    const next = nextSelection(sel, k, canAdd);
    const typed = next.map((x) => letters[x]).join('');
    const w = words.findIndex((x, i) => x === typed && !s.includes(i + 1));
    if (w < 0) return next;
    next.forEach((x) => { s[x] = w + 1; });
    return [];
  }

  return { all, byLen, nine: [...new Set(nine)], click };
})();
