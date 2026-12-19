// Movement Screen Course — content. Phase 1 = Modules 1–2. Add later modules to COURSE.modules.
const YT = q => "https://www.youtube.com/results?search_query=" + encodeURIComponent(q);

const COURSE = {
  title: "Movement Screen Course",
  owner: "Coach Brooks",
  passMark: 80,
  examPass: 85,
  modules: [
  // ───────────────────────── MODULE 1 ─────────────────────────
  {
    id: "m1",
    num: 1,
    title: "The Basics",
    sub: "Why we screen, your tools, and where your job stops",
    time: "About 1 hour plus the practical",
    learn: [
      {
        h: "Why screen at all",
        pic: "why",
        body: [
          "A throw is a chain: ankle, hip, trunk, shoulder, elbow. If one link can't move the way it should, the links next to it pick up the slack. Most of the time that slack goes to the shoulder and the elbow.",
          "A screen finds the stiff link <b>before</b> it shows up as a sore arm or lost velocity. It also gives you a starting number, so you can prove your work is helping.",
          "<b>Rule for this whole course:</b> we only test something if the result changes what you do with the player."
        ]
      },
      {
        h: "Screen vs. diagnose (where your job stops)",
        pic: "scope",
        body: [
          "You are <b>screening</b>: measuring, comparing to the standards, and fixing mobility and strength gaps with training. You are <b>not diagnosing</b>: you never tell a player what is wrong with his body or call it an injury.",
          "<b>Say:</b> \"Your throwing shoulder is 22° short on internal rotation compared to your glove side. That's a gap we want to close.\"",
          "<b>Don't say:</b> \"You have GIRD\" or \"Your labrum is tight.\" Those are diagnoses. Leave them to the AT, a PT or a doctor."
        ]
      },
      {
        h: "Red flags: stop and refer",
        pic: "flag",
        body: [
          "Stop the test and send him to the AT (or tell the parent to see a doctor or PT) if any of these show up:",
          "<ul><li>Pain during any test (not stretch, <b>pain</b>)</li><li>Numbness, tingling or a dead-arm feeling</li><li>Pain at night or pain at rest</li><li>Inside-elbow pain when throwing</li><li>Swelling, or a click or pop that comes with pain</li><li>A sudden velocity drop that comes with soreness</li><li>Side-to-side gaps far past the flag levels (IR or cross-body loss at twice the flag, or any other gap of 15° or more)</li><li>Any recent injury that hasn't been cleared</li></ul>",
          "Knowing when to hand a player off is part of being qualified. Referring a kid is never a fail. Missing a red flag is."
        ]
      },
      {
        h: "Your kit",
        pic: "kit",
        body: [
          "<ul><li><b>12-inch goniometer</b> (an angle ruler, about $10). This is your main tool.</li><li><b>Phone level or clinometer app</b> (free) as a backup, or for measuring trunk and hip angles.</li><li>Tape measure, masking tape, a training table or bench, a med ball, a stopwatch, and your phone to film.</li></ul>",
          "Everything in this course can be done in your gym with this kit."
        ]
      },
      {
        h: "How to get numbers you can trust",
        pic: "measure",
        body: [
          "A number is only useful if you'd get the same number tomorrow. Even PTs are off by about 5° from one try to the next, so you want to stay inside that.",
          "<ul><li><b>Same setup every time:</b> same table, same body position, same hand holding the shoulder blade.</li><li><b>Before throwing or lifting.</b> Throwing drops internal rotation for a day or more, so post-throw numbers look worse than they are.</li><li><b>Measure each side twice</b> and use the average. If the two tries are more than 5° apart, do a third.</li><li><b>Glove arm first,</b> then throwing arm. You're always comparing the two sides.</li><li><b>Write it down right away.</b> Use the practical log in this page.</li></ul>",
          "A change smaller than 5° is noise. A change bigger than 5° is real."
        ]
      },
      {
        h: "Reading a goniometer",
        pic: "gonio",
        body: [
          "A goniometer has three parts: the <b>pivot</b> (the circle), the <b>still arm</b> and the <b>moving arm</b>.",
          "<ol><li>Put the pivot on the joint you're measuring.</li><li>Line the still arm up with a fixed reference, like straight up and down.</li><li>Line the moving arm up with the body part that moved (for the shoulder, the forearm).</li><li>Read the number where the moving arm crosses the scale.</li></ol>",
          "Watch it done: <a target=_blank href='" + YT("how to use a goniometer shoulder range of motion") + "'>goniometer basics ▶</a>"
        ]
      }
    ],
    cards: [
      { t: "Screen, don't diagnose", lines: ["Measure → compare → train the gap", "Say the number and the side, never the name of an injury", "Pain = stop and refer"] },
      { t: "Red flags", lines: ["Pain (not stretch) in any test", "Numbness, tingling, dead arm", "Night or rest pain", "Inside-elbow pain", "Swelling / painful click", "Velo drop + soreness", "IR or cross-body loss ≥ 2× flag, other gaps ≥ 15°"] },
      { t: "Clean numbers", lines: ["Before throwing or lifting", "Same setup every time", "Glove arm first", "2 tries per side, average them", "Tries > 5° apart → do a 3rd", "Change < 5° = noise"] }
    ],
    practical: [
      { id: "kit", t: "Get your kit together: goniometer (or phone app), tape measure, table or bench, phone for filming." },
      { id: "self", t: "Practice reading the goniometer on your own elbow and knee 10 times until it feels automatic." },
      { id: "rel", t: "Repeat test: measure one player's throwing-arm internal rotation (Module 2 setup), wait 10 minutes, measure again. Both numbers should be within 5°. Log it below.", log: "rel" },
      { id: "film1", t: "Film yourself doing the repeat test and send the video to Claude for review." }
    ],
    quiz: [
      { q: "A pitcher feels a sharp pinch in the back of his shoulder during your rotation test. What do you do?",
        a: ["Push a little further to get a true number", "Stop the test, note it, and send him to the AT", "Skip that side and test the other arm", "Have him stretch and retest right away"], c: 1,
        e: "Pain during a test is a red flag. You stop, write it down, and refer. Never push through pain to get a number." },
      { q: "Which of these should you say to a parent?",
        a: ["\"He has GIRD.\"", "\"His labrum is tight.\"", "\"His throwing shoulder is 20° short on internal rotation compared to his other side, and we're working on it.\"", "\"He probably has an impingement.\""], c: 2,
        e: "Give the number and the side, not a diagnosis. GIRD, labrum and impingement are medical labels that belong to the AT, PT or doctor." },
      { q: "You measure a pitcher's internal rotation right after his bullpen and it's 12° lower than last week. Best read?",
        a: ["He's getting worse, so cut his throwing", "The number is probably low because he just threw; retest before throwing", "Refer him to a doctor", "The goniometer is broken"], c: 1,
        e: "Throwing drops internal rotation for a day or more. Always measure before throwing or lifting, or you'll chase fake problems." },
      { q: "Your two tries on the same arm come out 64° and 72°. What next?",
        a: ["Use 72°, the better number", "Average them: 68°", "Do a third try, since they're more than 5° apart", "Use 64° to be safe"], c: 2,
        e: "Tries more than 5° apart mean something in your setup changed. Do a third and average the two closest." },
      { q: "A player's internal rotation went from 50° to 53° after 4 weeks of work. What does that tell you?",
        a: ["The program is working", "It's inside the 5° noise range, so you can't say it changed yet", "The program is failing", "He needs a different stretch"], c: 1,
        e: "Changes under 5° are measurement noise. Keep going and retest. Only call it progress when it moves more than 5°." },
      { q: "Which arm do you measure first?",
        a: ["Throwing arm", "Glove arm", "Doesn't matter", "Whichever is tighter"], c: 1,
        e: "Glove arm first gives you the baseline you compare the throwing arm to. Doing it the same way every time keeps your numbers clean." },
      { q: "An outfielder says his elbow sometimes goes numb and tingly down to his pinky after long toss. Your move?",
        a: ["Add forearm stretches", "Refer him: numbness or tingling is a red flag", "Screen his shoulder to find the cause", "Have him throw less for a week, then screen"], c: 1,
        e: "Numbness or tingling (especially toward the pinky) can mean a nerve is involved. That's never a training fix. Refer it." },
      { q: "Why do we screen players at all?",
        a: ["To diagnose injuries early", "To find movement gaps before they become problems, and to get a starting number to measure progress", "To decide who makes the team", "Because ATs are too busy"], c: 1,
        e: "Screening finds gaps and gives you a baseline. It is not diagnosing, and it's not for cutting players." },
      { q: "What's the rule for deciding whether a test belongs in your screen?",
        a: ["Include every test you can find", "Only tests pro teams use", "Only tests whose result changes what you'd do with the player", "Only tests that take under a minute"], c: 2,
        e: "If the result wouldn't change your plan, it's wasted time. Every test in this course has a 'what to do' attached." },
      { q: "A catcher's throwing shoulder is 45° short on internal rotation compared to his glove side, but he says it doesn't hurt. Best move?",
        a: ["Start him on stretches and retest in 4 weeks", "Refer him: the gap is more than twice the flag level", "Ignore it, since there's no pain", "Have him stop throwing"], c: 1,
        e: "No pain is good, but an IR loss more than double the flag level (20°) is a refer, not just a training fix. Let the AT take a look, then train what they clear." },
      { q: "Where do you put the pivot of the goniometer?",
        a: ["On the joint you're measuring", "On the middle of the forearm", "On the table", "Anywhere, as long as you're consistent"], c: 0,
        e: "The pivot always goes on the joint. For shoulder rotation with the elbow bent, that's at the point of the elbow (the axis the forearm turns around)." },
      { q: "A parent asks if their son is injured because his numbers were off. Best answer?",
        a: ["\"Yes, probably.\"", "\"No, he's fine.\"", "\"I can't diagnose injuries. The screen shows a movement gap we can train. If you're worried about an injury, the AT or a doctor is the right person.\"", "\"Let me look it up.\""], c: 2,
        e: "Stay in your lane: explain what the screen shows and point medical questions to the right people." }
    ],
    sources: [
      "Reinold MM et al. Changes in shoulder and elbow passive range of motion after pitching in professional baseball players. Am J Sports Med, 2008.",
      "Wilk KE et al. Correlation of glenohumeral internal rotation deficit and total rotational motion to shoulder injuries in professional baseball pitchers. Am J Sports Med, 2011."
    ]
  },

  // ───────────────────────── MODULE 2 ─────────────────────────
  {
    id: "m2",
    num: 2,
    title: "The Shoulder",
    sub: "Internal and external rotation, total arc, flexion and cross-body reach",
    time: "1–2 hours plus screening 3 players",
    learn: [
      {
        h: "What throwing does to the shoulder",
        pic: "adapt",
        body: [
          "Years of throwing change the throwing shoulder. It's normal for it to have <b>more external rotation</b> (layback) and <b>less internal rotation</b> than the glove side. Some of that is bone (the upper arm twists over the years) and some is the back of the shoulder getting tight.",
          "So you <b>don't</b> expect both arms to match. What you care about is:",
          "<ol><li><b>How much internal rotation he lost</b> compared to his glove side</li><li><b>Total arc:</b> internal plus external added together. This should be about the same on both arms.</li><li>Whether he gained enough external rotation to go with it</li><li>Overhead reach (flexion)</li></ol>",
          "These apply to every thrower: pitchers, catchers and position players."
        ]
      },
      {
        h: "Setup for rotation (internal and external)",
        pic: "setup",
        body: [
          "<ol><li>Player lies on his back on the table, knees bent.</li><li>Arm out to the side at 90° (level with the shoulder), elbow bent to 90°, forearm pointing at the ceiling.</li><li>Put a small folded towel under the upper arm so the elbow is level with the shoulder, not hanging below it.</li><li><b>Pin the shoulder:</b> put your hand on the front of his shoulder to keep it from rolling forward. This is the most important step.</li><li>Pivot of the goniometer at the point of the elbow, still arm straight up and down, moving arm along the forearm.</li></ol>",
          "Watch it done: <a target=_blank href='" + YT("supine shoulder internal external rotation goniometer 90 degrees abduction") + "'>rotation setup ▶</a>"
        ]
      },
      {
        h: "Internal rotation (IR)",
        pic: "ir",
        body: [
          "From the setup, gently let the forearm fall forward toward his feet (palm toward the table).",
          "<b>Stop the moment you feel the shoulder start to roll up into your hand.</b> That's his true number. If you keep going, you're measuring the shoulder blade, not the joint.",
          "Typical throwing arm: about 40–60°. The number alone matters less than the gap compared to the glove side."
        ]
      },
      {
        h: "External rotation (ER)",
        pic: "er",
        body: [
          "From the same setup, let the forearm fall back toward his head.",
          "Stop when you feel firm resistance, or when his low back starts to arch off the table.",
          "Typical throwing arm: about 100–130°, usually 5–15° more than the glove side."
        ]
      },
      {
        h: "Total arc and the flag levels",
        pic: "arc",
        body: [
          "<b>Total arc = IR + ER.</b> Work it out for each arm, then compare.",
          "<table class=std><tr><th>What to check</th><th>College / adult flag</th><th>High school / youth flag</th></tr><tr><td>IR lost vs. glove arm</td><td>20° or more</td><td>25° or more</td></tr><tr><td>Total arc vs. glove arm</td><td>5° or more short</td><td>5° or more short</td></tr><tr><td>ER gained vs. glove arm</td><td>Less than 5° more</td><td>Less than 5° more</td></tr><tr><td>Flexion vs. glove arm</td><td>5° or more short</td><td>5° or more short</td></tr><tr><td>Cross-body vs. glove arm</td><td>—</td><td>15° or more short</td></tr></table>",
          "The page does this math for you in the practical. Know what each flag means, but you don't have to memorize the numbers. They're on your cheat card."
        ]
      },
      {
        h: "Flexion (overhead reach)",
        pic: "flex",
        body: [
          "<ol><li>Player on his back, knees bent, low back flat on the table.</li><li>Raise the straight arm overhead, thumb up, until it stops or the low back starts to arch.</li><li>Pivot at the side of the shoulder, still arm along the side of the body, moving arm along the upper arm.</li></ol>",
          "Typical: 170–180°. A short throwing side ties to elbow problems, and it's often a lat or mid-back issue, not the shoulder itself.",
          "Watch it done: <a target=_blank href='" + YT("shoulder flexion goniometer supine measurement") + "'>flexion ▶</a>"
        ]
      },
      {
        h: "Cross-body reach (horizontal adduction)",
        pic: "cross",
        body: [
          "<ol><li>Player on his back. Pin the outside edge of his shoulder blade down with your hand.</li><li>Arm straight up toward the ceiling, then bring it across his chest.</li><li>Stop when the shoulder blade starts to lift into your hand. Measure the angle from straight up.</li></ol>",
          "This checks the back of the shoulder. If it's short, the cross-body stretch is usually the fix."
        ]
      },
      {
        h: "What to do with each result",
        pic: "fix",
        body: [
          "<table class=std><tr><th>Result</th><th>What to do</th></tr><tr><td>IR loss over the flag, total arc OK</td><td>Usually normal adaptation. Keep an eye on it, add the cross-body stretch, retest in 4–6 weeks.</td></tr><tr><td>IR loss over the flag <b>and</b> total arc short</td><td>The real concern. Cross-body stretch, soft tissue on the back of the shoulder (lacrosse ball), check his throwing workload and recovery, retest in 2–3 weeks.</td></tr><tr><td>Not enough ER gain</td><td>Thoracic (mid-back) mobility work (open books, foam roller extensions) and rotator cuff strength.</td></tr><tr><td>Flexion short</td><td>Lat stretch, foam roller T-spine extension, wall slides.</td></tr><tr><td>Cross-body short</td><td>Cross-body stretch with the shoulder blade pinned, 3 × 30 seconds daily.</td></tr><tr><td>IR or cross-body loss 2× the flag, any other gap 15°+, or any pain</td><td><b>Refer</b> to the AT before training it.</td></tr></table>",
          "Why the cross-body stretch over the sleeper stretch: in research it improved IR more, with less risk of pinching the front of the shoulder.",
          "Watch it done: <a target=_blank href='" + YT("cross body stretch scapula stabilized baseball posterior shoulder") + "'>cross-body stretch ▶</a>"
        ]
      }
    ],
    cards: [
      { t: "Rotation setup", lines: ["On back, knees bent", "Arm 90° out, elbow 90°, towel under arm", "PIN the front of the shoulder", "Pivot at the elbow point", "IR: stop when the shoulder rolls up", "ER: stop at firm feel or a back arch"] },
      { t: "Flags (college / HS)", lines: ["IR loss: ≥20° / ≥25°", "Total arc short: ≥5°", "ER gain: <5° more", "Flexion short: ≥5°", "Cross-body short (HS): ≥15°", "IR / cross-body 2× flag, other gaps 15°+, or pain → REFER"] },
      { t: "Typical throwing arm", lines: ["IR 40–60°", "ER 100–130°", "Total arc ~160–180° (match the glove side)", "Flexion 170–180°"] },
      { t: "Fixes", lines: ["IR / cross-body → cross-body stretch + lacrosse ball", "Arc short → also check workload, retest in 2–3 wks", "ER low → T-spine + cuff strength", "Flexion low → lats + T-spine + wall slides"] }
    ],
    practical: [
      { id: "s1", t: "Screen player 1 (log him below).", log: "shoulder" },
      { id: "s2", t: "Screen player 2." },
      { id: "s3", t: "Screen player 3: try for a different position or age level than the first two." },
      { id: "film2", t: "Film one full rotation screen (both arms) and send it to Claude for review." },
      { id: "plan", t: "For any flagged player, write his fix plan in the notes on his log entry." }
    ],
    quiz: [
      { q: "College RHP. Glove arm: IR 65°, ER 100°. Throwing arm: IR 45°, ER 120°. What do you see?",
        a: ["Big problem, refer him", "IR loss is 20° (right at the flag), but total arc matches (165 vs 165). Normal adaptation: monitor, cross-body stretch, retest", "Everything is perfect", "ER is too high, so stretch it less"], c: 1,
        e: "He lost 20° of IR but gained 20° of ER, so total arc is the same on both sides. That's the classic thrower's shoulder. Watch it, don't panic." },
      { q: "College catcher. Glove arm: IR 60°, ER 100° (arc 160). Throwing arm: IR 38°, ER 114° (arc 152). What's the concern?",
        a: ["IR loss is 22° AND total arc is 8° short. That's the real concern: start the fixes, check workload, retest in 2–3 weeks", "No concern, ER is higher", "Only the ER matters", "Refer immediately"], c: 0,
        e: "Losing IR without gaining enough ER drops the total arc. A short total arc is the strongest flag for shoulder trouble. It's under the refer levels with no pain, so train it and retest soon." },
      { q: "During IR you feel his shoulder roll up into your hand at 48°, but the forearm keeps going to 60°. What do you record?",
        a: ["60°", "48°", "54°, the average", "Retest with the other hand"], c: 1,
        e: "The number is where the shoulder starts to roll. Everything past that is the shoulder blade moving, not the joint." },
      { q: "A pitcher's throwing arm has only 2° more ER than his glove arm. What does that suggest, and what's the fix?",
        a: ["Normal, nothing to do", "He didn't gain enough ER (flag is under 5°). Add T-spine mobility and rotator cuff strength", "Refer him", "Stretch his IR harder"], c: 1,
        e: "Throwers usually gain ER on the throwing side. Too little gain is a flag tied to injury in research. Train the mid-back and the cuff." },
      { q: "A HS shortstop's throwing-side flexion is 165° and his glove side is 176°. What's your fix?",
        a: ["Sleeper stretch", "Lat stretch, foam roller T-spine extension and wall slides", "Refer him", "Nothing, it's normal"], c: 1,
        e: "An 11° flexion gap is over the 5° flag. Overhead reach is usually limited by the lats and mid-back, so that's where to train." },
      { q: "Why do we care more about total arc than raw IR?",
        a: ["Total arc is easier to measure", "Some IR loss is normal adaptation, but if total arc drops, the shoulder has truly lost motion", "Raw IR doesn't matter at all", "Total arc tells you velocity"], c: 1,
        e: "Throwers naturally trade IR for ER. Total arc shows whether motion was traded or actually lost." },
      { q: "What's the most important step in the rotation setup?",
        a: ["The towel under the arm", "Pinning the front of the shoulder so it doesn't roll forward", "Having the player relax", "Using a long goniometer"], c: 1,
        e: "If the shoulder rolls forward, IR looks bigger than it is. Pinning it is the difference between a real number and a fake one." },
      { q: "Which stretch does the course recommend first for lost IR or cross-body reach, and why?",
        a: ["Sleeper stretch, because it's the most common", "Cross-body stretch with the shoulder blade pinned, because research shows it gains more IR with less risk of pinching the front of the shoulder", "Towel stretch", "Doorway pec stretch"], c: 1,
        e: "The cross-body stretch beat the sleeper stretch in a head-to-head study. The sleeper can pinch the front of the shoulder if it's done wrong." },
      { q: "A 15-year-old pitcher has a 24° IR loss with total arc 3° short. HS flags. What's your call?",
        a: ["Over the flag, so refer", "Under the HS IR flag (25°) and under the 5° arc flag: monitor, add the cross-body stretch, retest in 4–6 weeks", "He needs to stop throwing", "Ignore it until he's in college"], c: 1,
        e: "The youth IR flag is 25° and the arc flag is 5°, so he's close on both but under. Monitor and do preventive work." },
      { q: "You screen a college pitcher and get: throwing IR 18°, glove IR 62°. No pain. What now?",
        a: ["Cross-body stretch and retest", "IR loss is 44°, more than 2× the 20° flag. Refer to the AT before training it", "Normal for pitchers", "Measure again tomorrow and see"], c: 1,
        e: "An IR loss more than double the flag is a refer, even with no pain. Get him looked at, then train what they clear." },
      { q: "When is the best time to screen shoulders?",
        a: ["Right after he throws, so you see game-day numbers", "Before throwing or lifting, same time of day each time", "After a lift", "Any time"], c: 1,
        e: "Throwing and lifting change the numbers for a day or more. Before activity, at the same time of day, gives you clean comparisons." },
      { q: "During flexion, his low back arches off the table at 160°. What do you record?",
        a: ["Push to 180° and hold the back down", "Record 160°. The arch means he's out of shoulder motion and borrowing from his back", "Record 180°", "Skip the test"], c: 1,
        e: "Once the low back arches, he's making up motion somewhere else. Stop there and record that number." },
      { q: "Do these shoulder flags apply to position players and catchers, or only pitchers?",
        a: ["Only pitchers", "All throwers. Most of the research is on pitchers, but the same rules apply to catchers and position players", "Only catchers", "Only players over 18"], c: 1,
        e: "Any overhead thrower adapts the same way. Use the same flags for everyone, with youth flags for HS and younger." },
      { q: "A college lefty's total arc is 8° short on his throwing side after a heavy 3-week throwing stretch. No pain. Best plan?",
        a: ["Refer immediately", "Start the fixes, check and possibly back off his throwing workload, retest in 2–3 weeks", "Ignore it", "Have him throw more to loosen up"], c: 1,
        e: "Short total arc after heavy throwing points to workload and recovery. Train it, look at the workload, and retest soon. It's under the 15° refer level with no pain, so no refer yet." }
    ],
    sources: [
      "Burkhart SS, Morgan CD, Kibler WB. The disabled throwing shoulder: spectrum of pathology. Arthroscopy, 2003.",
      "Wilk KE et al. Correlation of glenohumeral internal rotation deficit and total rotational motion to shoulder injuries in professional baseball pitchers. Am J Sports Med, 2011.",
      "Wilk KE et al. Deficits in glenohumeral passive range of motion increase risk of elbow injury in professional baseball pitchers. Am J Sports Med, 2014.",
      "Wilk KE et al. Deficits in glenohumeral passive range of motion increase risk of shoulder injury in professional baseball pitchers. Am J Sports Med, 2015.",
      "Shanley E et al. Shoulder range of motion measures as risk factors for shoulder and elbow injuries in high school softball and baseball players. Am J Sports Med, 2011.",
      "Camp CL et al. Decreased shoulder external rotation and flexion are greater predictors of injury than internal rotation deficits. Am J Sports Med, 2017.",
      "McClure P et al. A randomized controlled comparison of stretching procedures for posterior shoulder tightness. J Orthop Sports Phys Ther, 2007."
    ]
  }
  ],
  coming: [
    { num: 3, title: "Hips and Trunk", sub: "Hip rotation, thoracic rotation, separation" },
    { num: 4, title: "Lower Half and Balance", sub: "Ankle, overhead squat, single-leg balance" },
    { num: 5, title: "Power and Strength", sub: "Jumps, med ball throws, grip, by age group" },
    { num: 6, title: "Putting It Together", sub: "Full screen, fix plans, retests" },
    { num: 7, title: "Final Exam", sub: "Written exam plus a full practical screen" }
  ]
};
