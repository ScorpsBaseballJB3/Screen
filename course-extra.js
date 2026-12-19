// Build A additions: bigger quiz pools, spot-the-mistake, drills, glossary, vetted videos.
COURSE.quizSize = 15;

// ── Vetted demo videos / references (replace search links where we have a good one) ──
COURSE.videos = {
  gonio: { t: "Goniometer basics (OT/PT open course video)", u: "https://slcc.pressbooks.pub/otaphysicaldysfunction/?p=93" },
  rot:   { t: "Shoulder IR/ER setup & landmarks (Physiopedia)", u: "https://www.physio-pedia.com/Goniometry:_Shoulder_Internal_%26_External_Rotation" },
  flex:  { t: "Shoulder flexion demo (search)", u: YT("shoulder flexion goniometer supine measurement physical therapy") },
  crosstest: { t: "Cross-body reach test demo (search)", u: YT("supine horizontal adduction range of motion test shoulder blade stabilized") },
  cross: { t: "Cross-body stretch done right (Prehab Guys)", u: "https://library.theprehabguys.com/vimeo-video/horizontal-adduction-cross-body-stretch/" },
  post:  { t: "Posterior shoulder stretch (Prehab Guys)", u: "https://library.theprehabguys.com/vimeo-video/posterior-shoulder-stretch/" },
  reinold: { t: "Stretching before you throw (Mike Reinold)", u: "https://mikereinold.com/why-and-how-to-stretch-before-you-throw/" }
};

// ── Extra quiz questions (pool grows to ~30 per module; 15 drawn each try) ──
const MORE = {
m1: [
  { pic:"bad_pivot", q:"Spot the mistake: what's wrong with this goniometer setup?", a:["The pivot isn't on the joint","The still arm should be horizontal","Nothing, it's correct","The moving arm is too long"], c:0, e:"The pivot has to sit on the joint's axis. Off the joint, every number you read is wrong." },
  { q:"You screened a pitcher in the morning last time. Today you can only do it after practice. Best move?", a:["Screen after practice and compare anyway","Wait and screen him before activity another day","Screen after practice and add 10°","Skip him this cycle"], c:1, e:"Compare apples to apples: same time of day, before activity. Post-practice numbers aren't comparable." },
  { q:"What's the main difference between a stretch feeling and pain during a test?", a:["There isn't one","Stretch is a pull or tightness; pain is sharp, pinching or 'wrong.' Pain means stop","Pain is just a strong stretch","Stretch means stop, pain means keep going"], c:1, e:"Tightness is expected. Sharp, pinching or 'that's not right' means stop and refer." },
  { q:"A parent asks you to 'clear' their son to throw after a shoulder injury. What do you do?", a:["Screen him and clear him if the numbers look good","Tell them clearing an injured player is the doctor's or AT's job, and you'll train him once he's cleared","Clear him if he says it doesn't hurt","Have him throw a light bullpen and decide"], c:1, e:"Returning an injured player is a medical decision. Your job starts once he's cleared." },
  { q:"Which is the most important thing for numbers you can trust over time?", a:["An expensive goniometer","Doing the setup the exact same way every time","Measuring fast","Measuring only the throwing arm"], c:1, e:"Consistency beats equipment. Same setup, same time, same order, every time." },
  { q:"You're using a phone clinometer app instead of a goniometer. What still matters most?", a:["Phone brand","Same position and setup every time, and zeroing the app at the start","Screen brightness","Nothing, apps are always accurate"], c:1, e:"Any tool is only as good as the setup. Zero the app on a known reference and keep the setup identical." },
  { q:"A 13-year-old says his elbow hurts on the inside when he throws, but his screen numbers look fine. Your move?", a:["Numbers are fine, so keep throwing","Refer him: inside-elbow pain is a red flag, whatever the numbers say","Add more stretching","Screen again next week"], c:1, e:"Red flags beat numbers. Inside-elbow pain in a young thrower always gets referred." },
  { q:"Where should your eyes be when you read the goniometer?", a:["Looking down from above","Level with the goniometer","From the side, at a slant","It doesn't matter"], c:1, e:"Reading at an angle shifts the number. Get eye level with the scale." },
  { q:"What does 'refer' mean in this course?", a:["Tell the player to rest a week","Hand the player to the AT, a PT or a doctor before training the issue","Give him a harder program","Tell his parents he's injured"], c:1, e:"Refer = send to a medical pro first. You don't diagnose, you hand off." },
  { q:"After a referral, the AT clears a player and says 'train it.' What now?", a:["Retest and start the fixes for his flags","Wait a month to be safe","Ignore the flags since he's cleared","Re-refer to a doctor"], c:0, e:"Once he's cleared, you're back on: retest for a fresh baseline and train the gaps." },
  { q:"Your two tries are 58° and 61°. What do you record?", a:["58°","61°","59.5°, the average","Do a third try"], c:2, e:"Within 5°, so average them." },
  { q:"What's the best reason to film yourself running tests?", a:["For Instagram","To catch setup mistakes you can't feel while you're doing it","Players like it","It's required by law"], c:1, e:"Video shows the stuff you miss in the moment, like a shoulder rolling or a sagging elbow." },
  { q:"A player had shoulder surgery last year and was fully cleared. Can you screen him?", a:["No, never","Yes, but tell the AT his numbers, and refer anything that looks off or hurts","Yes, and push extra hard","Only his glove arm"], c:1, e:"Cleared players can be screened. Keep the AT in the loop and stay quick to refer." },
  { q:"You get a 9° change in IR between screens 4 weeks apart. What does that mean?", a:["Noise","A real change, since it's more than 5°","The tool is broken","Retest tomorrow and ignore it"], c:1, e:"More than 5° is a real change, good or bad. Look at what changed in his program." },
  { q:"Why measure the glove arm at all?", a:["It doesn't matter","It's each player's own baseline. Comparing sides beats comparing him to a chart","To make the screen longer","For left-handed players only"], c:1, e:"Players vary a lot. His own glove side is the best comparison." },
  { q:"A player's dad wants a copy of the screen. What can you share?", a:["Everything, including pain notes","The report card (numbers and what we're working on), but no pain or medical notes","Nothing ever","Only the flags marked REFER"], c:1, e:"Share the training side. Pain and medical notes stay coach-only." },
  { q:"What's the purpose of the retest at 4–6 weeks?", a:["To fill time","To see if your fixes actually moved the numbers","To rank players","To catch players lying"], c:1, e:"The retest proves (or disproves) that your plan works. That's what makes you credible." },
  { pic:"bad_nopin", q:"Spot the mistake in this IR setup.", a:["Arm isn't out to the side","The shoulder isn't pinned, so it's rolling forward","Elbow isn't bent","Nothing is wrong"], c:1, e:"No hand on the front of the shoulder means it rolls forward and IR looks bigger than it really is." }
],
m2: [
  { pic:"bad_elbow", q:"Spot the mistake in this rotation setup.", a:["The upper arm is sagging below the shoulder; it needs a towel under it","Forearm should be flat","Knees should be straight","Nothing is wrong"], c:0, e:"If the elbow hangs below shoulder level, the angle changes. A folded towel keeps the arm level." },
  { pic:"bad_arch", q:"Spot the mistake during this flexion test.", a:["Thumb should face down","The low back has arched off the table, so he's borrowing motion","Arm should be bent","Nothing is wrong"], c:1, e:"Once the back arches, stop and record that angle. Past that it's spine, not shoulder." },
  { pic:"bad_cross", q:"Spot the mistake in this cross-body test.", a:["The shoulder blade isn't pinned, so it's sliding forward with the arm","The arm should be bent","Wrong arm","Nothing is wrong"], c:0, e:"Pin the outside edge of the shoulder blade or you're measuring blade motion, not the back of the shoulder." },
  { q:"College SS. Glove: IR 58, ER 102. Throwing: IR 52, ER 104. What do you see?", a:["IR loss 6°, arc 154 vs 160 (6° short), ER gain only 2°. Flags on arc and ER gain: T-spine and cuff work plus the cross-body stretch, retest","Everything is clean","Refer him","Only IR matters, and it's fine"], c:0, e:"Small IR loss, but he didn't gain ER and lost total arc. Those are the flags." },
  { q:"HS catcher. Glove cross-body 45°, throwing 28°. Fix?", a:["Ignore it, catchers are tight","17° short is over the 15° HS flag: cross-body stretch, blade pinned, 3 × 30 s daily, retest in 4–6 weeks","Refer him","Sleeper stretch twice a day"], c:1, e:"Over the 15° HS flag but under the 30° refer level, so train it." },
  { q:"College RHP. Glove IR 60, throwing IR 42. ER 98 glove, 118 throwing. What's the status?", a:["IR loss 18°, under the 20° flag; arc 160 vs 160; ER gain 20°. Clean: normal adaptation","Flag on IR","Refer","Arc is short"], c:0, e:"Under the IR flag, arc matches, and plenty of ER gain. Textbook healthy thrower's shoulder." },
  { q:"What does a 'firm end feel' mean in ER testing?", a:["The player is in pain","The joint has hit a natural stop, so record it there","You need to push harder","The goniometer is stuck"], c:1, e:"Firm resistance is the natural end of the motion. Stop and read it." },
  { q:"Why do throwers usually gain ER and lose IR on their throwing side?", a:["Bad mechanics","Years of throwing twist the upper arm bone and tighten the back of the shoulder","They stretch wrong","It's random"], c:1, e:"It's partly bone (humeral twist from growing up throwing) and partly soft tissue. That's why we compare total arc." },
  { q:"After 4 weeks of cross-body stretching, a pitcher's IR loss went from 26° to 19°, and his arc is now even. What next?", a:["Stop all stretching","Keep a maintenance dose and retest in another 4–6 weeks","Refer him","Double the stretching"], c:1, e:"It worked: 7° is a real change, and now he's under the flag. Keep him there with maintenance." },
  { q:"A pitcher's flexion is short on his throwing side. Which body part do you look at first?", a:["Wrist","Lats and mid-back (T-spine)","Ankle","Neck"], c:1, e:"Overhead reach is usually limited by the lats and mid-back, not the shoulder joint." },
  { q:"When pinning the shoulder for IR, where does your hand go?", a:["On his elbow","On the front of his shoulder","Under his back","On his wrist"], c:1, e:"Gentle pressure on the front of the shoulder keeps it from rolling forward." },
  { q:"Which number goes first into the screen log?", a:["Throwing-arm IR","Glove-arm numbers","Flexion","Doesn't matter"], c:1, e:"Glove arm first, every time. It's his baseline." },
  { q:"College LHP has 15° less flexion on his throwing side and no pain. What's your call?", a:["Train it: lats, T-spine, wall slides","Refer: 15°+ on a non-IR gap hits the refer level","Ignore it","Sleeper stretch"], c:1, e:"Any non-IR gap of 15° or more is a refer. Get the AT's eyes on it first." },
  { q:"What does the lacrosse ball on the back of the shoulder do?", a:["Strengthens the cuff","Loosens the soft tissue on the back of the shoulder before the stretch","Fixes flexion","Nothing"], c:1, e:"Soft-tissue work loosens things up so the cross-body stretch gets more out of it." },
  { q:"A player has great IR numbers but his total arc is 12° bigger on his throwing side. Concern?", a:["Usually not a flag here; note it, and refer if he has any pain or a looseness complaint","Refer immediately","Stretch more","Arc should always match exactly"], c:0, e:"Our flags are for losing motion. A lot of extra motion with no symptoms is noted. Pain or a loose, unstable feeling gets referred." },
  { q:"Best order for a shoulder screen?", a:["Throwing arm first, then glove","Glove arm IR, ER, flexion, cross-body; then the throwing arm the same way","Random","Flexion only"], c:1, e:"Same order every time keeps your numbers clean and fast." },
  { q:"A HS pitcher threw 80 pitches yesterday. You're screening him today. What should you note?", a:["Nothing","That he threw yesterday, since IR may read low. Ideally retest on a non-throwing day","Add 10° to his IR","Refer him"], c:1, e:"Recent throwing drops IR. Note it, or better, screen on a rest day." },
  { q:"What's the point of the towel under the upper arm?", a:["Comfort only","It keeps the elbow level with the shoulder so the angle is true","Keeps the table clean","Makes IR bigger"], c:1, e:"A level arm means a true angle. A sagging arm throws the number off." }
]};
COURSE.modules.forEach(m => { if (MORE[m.id]) m.quiz = m.quiz.concat(MORE[m.id]); });

// Swap lesson video links to vetted ones
(function(){
  const sw = (mod, i, from, key) => { const s = COURSE.modules[mod].learn[i]; s.body = s.body.map(b => b.replace(/Watch it done: <a[^>]*>[^<]*<\/a>/, `Watch it done: <a target=_blank href='${COURSE.videos[key].u}'>${COURSE.videos[key].t} ▶</a>`)); };
  sw(0,5,"","gonio"); sw(1,1,"","rot"); sw(1,5,"","flex"); sw(1,7,"","cross");
})();
COURSE.modules[1].sources.push("Wilk KE et al. The modified sleeper stretch and modified cross-body stretch to increase shoulder internal rotation range of motion in the overhead throwing athlete. J Orthop Sports Phys Ther, 2013.");

// ── Drill library ──
COURSE.drills = [
  { id:"cbs", t:"Cross-body stretch (blade pinned)", fixes:["IR loss","Total arc","Cross-body"], pic:"d_cross",
    dose:"3 × 30 s, daily (throwing arm)", how:["Stand with the throwing-side shoulder blade against a wall or door frame, so it can't slide","Bring the throwing arm across the chest at shoulder height","Use the other hand to pull it across just above the elbow until he feels a stretch in the back of the shoulder"],
    miss:["Letting the shoulder blade slide forward (then it's a blade stretch, not a shoulder stretch)","Pulling on the elbow joint itself","Shrugging up"], v:"cross" },
  { id:"lax", t:"Lacrosse ball: back of shoulder", fixes:["IR loss","Total arc"], pic:"d_ball",
    dose:"60–90 s, then go right into the cross-body stretch", how:["Ball between the back of the shoulder and a wall","Lean in and roll slowly, pausing on tight spots","Optional: do the cross-body stretch with the ball in place"],
    miss:["Rolling on the bone or the spine","Going so hard it hurts (should be 'good sore,' not pain)"], v:"reinold" },
  { id:"ob", t:"Open books", fixes:["ER gain","Flexion"], pic:"d_book",
    dose:"2 × 8 each side", how:["Lie on the side, knees bent to 90° and stacked, arms straight out front","Keep the knees down and open the top arm across to the other side, following the hand with the eyes","Pause 2 s, then return"],
    miss:["Knees lifting off the floor","Forcing the arm to the floor (rotation should come from the mid-back)"] },
  { id:"tsx", t:"Foam roller T-spine extension", fixes:["Flexion","ER gain"], pic:"d_roll",
    dose:"2 × 8 at 2–3 spots on the mid-back", how:["Roller across the mid-back, hands behind the head, butt on the floor","Extend back over the roller, then come up","Move the roller up an inch and repeat"],
    miss:["Rolling on the low back","Letting the ribs flare and the low back arch"] },
  { id:"ws", t:"Wall slides", fixes:["Flexion"], pic:"d_wall",
    dose:"2 × 10", how:["Back, head and butt against the wall; forearms on the wall in a goalpost shape","Slide the arms up while keeping contact","Slide back down slowly"],
    miss:["Low back arching off the wall","Shrugging the shoulders to the ears"] },
  { id:"lat", t:"Bench lat stretch", fixes:["Flexion"], pic:"d_lat",
    dose:"3 × 30 s", how:["Kneel facing a bench, elbows on the bench, hands together behind the head (or holding a stick)","Sit the hips back and drop the chest toward the floor"],
    miss:["Arching the low back instead of opening the armpits"] },
  { id:"sler", t:"Side-lying dumbbell ER", fixes:["ER gain"], pic:"d_band",
    dose:"2–3 × 12–15, light (2–5 lb)", how:["Lie on the glove side, a towel roll between the throwing elbow and ribs","Elbow at 90°, rotate the forearm up toward the ceiling","Lower for 3 seconds"],
    miss:["Going too heavy","Rolling the body back to cheat the rep"] },
  { id:"b9090", t:"Band ER at 90/90", fixes:["ER gain"], pic:"d_band",
    dose:"2 × 12–15, light band", how:["Arm out at shoulder height, elbow at 90°, band anchored in front","Rotate back to vertical without the elbow dropping","Slow on the way back"],
    miss:["Elbow dropping below the shoulder","Arching the back to fake rotation"] },
  { id:"yt", t:"Prone Y's and T's", fixes:["ER gain","Flexion"], pic:"d_band",
    dose:"2 × 10 each, no weight to start", how:["Lie face down on a bench or the floor, thumbs up","Lift the arms into a Y, then a T, squeezing the shoulder blades back and down"],
    miss:["Shrugging up","Lifting the chest off the bench"] },
  { id:"qtr", t:"Quadruped T-spine rotation", fixes:["ER gain","Flexion"], pic:"d_book",
    dose:"2 × 8 each side", how:["On hands and knees, sit the hips back halfway, one hand behind the head","Rotate the elbow down under, then up to the ceiling, following it with the eyes"],
    miss:["Twisting from the low back (keep the hips back and still)"] }
];

// ── Glossary ──
COURSE.glossary = {
  "IR": "Internal rotation: the forearm rolling forward toward the feet in the screen position.",
  "ER": "External rotation (layback): the forearm rolling back toward the head.",
  "total arc": "IR + ER added together. It should be close on both arms.",
  "flexion": "Raising a straight arm overhead (overhead reach).",
  "cross-body": "Bringing the arm across the chest. Checks the back of the shoulder. Also called horizontal adduction.",
  "T-spine": "Thoracic spine, the mid-back. It needs to rotate and extend for layback and overhead reach.",
  "shoulder blade": "The scapula. It has to be pinned during tests so you measure the shoulder joint, not the blade.",
  "goniometer": "An angle ruler: pivot, still arm, moving arm.",
  "glove arm": "The non-throwing arm, which is the player's own baseline.",
  "flag": "A gap past the line that's worth training and retesting.",
  "refer": "Send to the AT, a PT or a doctor before training it.",
  "end feel": "The point where the joint stops on its own: firm, not painful.",
  "GIRD": "A medical term you'll hear for losing internal rotation. It's a diagnosis, so don't use it with players or parents. Say \"IR gap\" instead.",
  "lats": "The big back muscles that limit overhead reach when they're tight.",
  "rotator cuff": "The small muscles that steer and protect the shoulder. They're trained with light ER work.",
  "baseline": "The first screen. Everything gets compared to it."
};
