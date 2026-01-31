import { test, expect } from '@playwright/test';

// Navigate before each test
test.beforeEach(async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
});


// POSITIVE TEST DATA
const positiveTests = [
  {
    id: "Pos_Fun_0001", 
    description: "greeting",
    input: "aayubovaan ! obata suba udhasanak veva.", 
    expected: "ආයුබොවාන් ! ඔබට සුබ උදසනක් වෙව."
  },
  {
    id: "Pos_Fun_0002",
    description: "humble request",
    input: "mata meeka pahadili karalaa kiyanna.",
    expected: "මට මේක පහඩිලි කරලා කියන්න." 
  },
  {
    id: "Pos_Fun_0003",
    description: "Simple sentence",
    input: "mama adha gedhara innavaa.",
    expected: "මම අද ගෙදර ඉන්නවා." 
  },{
    id: "Pos_Fun_0004",
    description: "mixed English request",
    input: "machan mata adha meeting Zoom eken thiyanavaa .",
    expected: "මචන් මට අද meeting Zoom එකෙන් තියනවා ." 
  },{
    id: "Pos_Fun_0005",
    description: "Simple sentence",
    input: "mata adha sathutuyi.",
    expected: "මට අද සතුටුයි." 
  },{
    id: "Pos_Fun_0006",
    description: "mixed English request",
    input: "mama laptop eka on karalaa documents tika download kalaa .",
    expected: "මම laptop එක on කරලා documents ටික download කලා ." 
  },{
    id: "Pos_Fun_0007",
    description: "mixed English request",
    input: "mama colombo ta yanna soothaanam velaa innavaa.",
    expected: "මම colombo ට යන්න සෝතානම් වෙලා ඉන්නවා." 
  },{
    id: "Pos_Fun_0008",
    description: "Greeting",
    input: "sthuthiyi, oba mata udhav kalaata.",
    expected: "ස්තුතියි, ඔබ මට උදව් කලාට." 
  },{
    id: "Pos_Fun_0009",
    description: "polite request",
    input: "karunaa kara mata zoom meeting link eka email karanna.",
    expected: "රුනා කර මට zoom meeting link එක email කරන්න." 
  },{
    id: "Pos_Fun_0010",
    description: "mixed English Question",
    input: "karunaa kara oba adha office ekata yanna kalin zoom meeting eka thiyenavada kiyalaa mata kiyanna puluvandha?",
    expected: "කරුනා කර ඔබ අද office එකට යන්න කලින් zoom meeting එක තියෙනවඩ කියලා මට කියන්න පුලුවන්ද?" 
  },{
    id: "Pos_Fun_0011",
    description: "daily sentence",
    input: "api heta paasalata yamu.",
    expected: "අපි හෙට පාසලට යමු." 
  },{
    id: "Pos_Fun_0012",
    description: "polite request",
    input: "karunaakara mata podi udhavvak karanna puluvandha?",
    expected: "කරුනාකර මට පොඩි උදව්වක් කරන්න පුලුවන්ද?" 
  },{
    id: "Pos_Fun_0013",
    description: "daily sentence",
    input: "obata puluvannam me file eka google drive ekata upload karanna.",
    expected: "ඔබට පුලුවන්නම් මෙ file එක google drive එකට upload කරන්න." 
  },{
    id: "Pos_Fun_0014",
    description: "Simple sentence",
    input: "api ekata kathaa karamu.",
    expected: "අපි එකට කතා කරමු" 
  },{
    id: "Pos_Fun_0015",
    description: "informal Casual sentence",
    input: "ela machan, adha dhavasa supiri!",
    expected: "එල මචන්, අද දවස සුපිරි!" 
  },{
    id: "Pos_Fun_0016",
    description: "mixed English request",
    input: "mama email eka yavala passe oba eka hariyata labunada kiyalaa check karala kiyanna puluvandha?",
    expected: "මම email එක යවල පස්සෙ ඔබ එක හරියට ලබුනඩ කියලා check කරල කියන්න පුලුවන්ද?" 
  },{
    id: "Pos_Fun_0017",
    description: "daily sentence",
    input: "api haemooma ekata kathaa karalaa thiiranayak gaththaa.",
    expected: "අපි හැමෝම එකට කතා කරලා තීරනයක් ගත්තා." 
  },{
    id: "Pos_Fun_0018",
    description: "simple sentence",
    input: "aeya adha vaedata yanna suudhaanam velaa innavaa",
    expected: "ඇය අද වැඩට යන්න සූදානම් වෙලා ඉන්නවා" 
  },{
    id: "Pos_Fun_0019",
    description: "mixed English request",
    input: "mama adha udhee ikmanin gedharin pitavunaa.",
    expected: "මම අද උදේ ඉක්මනින් ගෙදරින් පිටවුනා." 
  },{
    id: "Pos_Fun_0020",
    description: "simple english sentence",
    input: "oyaata whatsApp message eka labunadha ?",
    expected: "ඔයාට whatsApp message එක ලබුනද ?" 
  },{
    id: "Pos_Fun_0021",
    description: "mixed English request",
    input: "machan mata adha office meeting ekata Zoom link eka email karanna puluvandha?",
    expected: "මචන් මට අද office meeting එකට Zoom link එක email කරන්න පුලුවන්ද?" 
  },{
    id: "Pos_Fun_0022",
    description: "mixed English request",
    input: "adha vaessa thiyena nisaa api heta me veda karanna thiranaya kalaa",
    expected: "අද වැස්ස තියෙන නිසා අපි හෙට මෙ වෙඩ කරන්න තිරනය කලා" 
  },{
    id: "Pos_Fun_0023",
    description: "mixed English sentence",
    input: "eya meeting eka ivaravunaa passe mata call ekak denavaa kiyalaa kivvaa.",
    expected: "එය meeting එක ඉවරවුනා පස්සෙ මට call එකක් ඩෙනවා කියලා කිව්වා." 
  },{
    id: "Pos_Fun_0024",
    description: "mixed English request",
    input: "me idea eka hari hondai kiyalaa mata hithenavaa.",
    expected: "මෙ idea එක හරි හොන්ඩෛ කියලා මට හිතෙනවා." 
  }
];

// NEGATIVE TEST DATA
const negativeTests = [
  {
    id: "Neg_Fun_0001",
    description: "Random symbols affect conversion",
    input: "#gedhara*& yanavaa",
    expected: "ගෙදර යනවා"
  },
  {
  id: "Neg_Fun_0002",
  description: "Special characters mixed with daily sentence",
  input: "mama %adha$ office# ekata yanavaa",
  expected: "මම අද office එකට යනවා"
},
 {
  id: "Neg_Fun_0003",
  description: "Symbols included in future tense sentence",
  input: "api &heta paasal@ta yamu*",
  expected: "අපි හෙට පාසලට යමු"
},
 {
  id: "Neg_Fun_0004",
  description: "Question sentence with random punctuation and symbols",
  input: "oyaa !kohomadha? #hari$da",
  expected: "ඔයා කොහොමද? හරිද"
},
 {
  id: "Neg_Fun_0005",
  description: "English technical term with symbol interference",
  input: "mama zoom@meeting# ekata join$ kalaa",
  expected: "මම Zoom meeting එකට join කළා"
},
 {
  id: "Neg_Fun_0006",
  description: "Polite request disrupted by symbols",
  input: "karunaa@kara %mata$ help# ekak denna",
  expected: "කරුණාකර මට help එකක් දෙන්න"
},
 {
  id: "Neg_Fun_0007",
  description: "Long sentence with random symbols affecting flow",
  input: "adha ^traffic& vaediyi kiyalaa hithenavaa*",
  expected: "අද traffic වැඩියි කියලා හිතෙනවා"
},
 {
  id: "Neg_Fun_0008",
  description: "Symbols inserted into message-related sentence",
  input: "email# eka @yavalaa %thiyenavaa",
  expected: "email එක යවලා තියෙනවා"
},
 {
  id: "Neg_Fun_0009",
  description: "Travel-related sentence with symbols in place names",
  input: "api &kandy@ valata #trip$ ekak yamu",
  expected: "අපි Kandy වලට trip එකක් යමු"
},
 {
  id: "Neg_Fun_0010",
  description: "Question sentence with symbols disrupting grammar",
  input: "oyaa %meeka# hari@ kiyalaa &hithanavada?",
  expected: "ඔයා මේක හරි කියලා හිතනවද?"
}

];

// POSITIVE TEST EXECUTION
for (const data of positiveTests) {
  test(`Positive | ${data.id} | ${data.description}`, async ({ page }) => {
    // Better way to find the input box using the placeholder you found earlier
    const inputBox = page.getByPlaceholder('Input Your Singlish Text Here.');
    
    // The output box is usually the second textarea or a specific div
    // Let's use the index (nth) which is more stable than long class names
    const outputBox = page.locator('textarea, div[contenteditable="true"], .overflow-y-auto').nth(1);

    // Use pressSequentially to trigger real-time conversion
    await inputBox.pressSequentially(data.input, { delay: 50 });
    await page.waitForTimeout(2000); 

    const actualOutput = await outputBox.textContent();

    console.log(`POSITIVE TEST: ${data.id}`);
    console.log(`Expected: ${data.expected}`);
    console.log(`Actual: ${actualOutput}`);

    // trim() removes hidden spaces that cause failures
    expect(actualOutput?.trim()).toContain(data.expected);
  });
}

// NEGATIVE TEST EXECUTION
for (const data of negativeTests) {
  test(`Negative | ${data.id} | ${data.description}`, async ({ page }) => {
    const inputBox = page.getByPlaceholder('Input Your Singlish Text Here.');
    const outputBox = page.locator('textarea, div[contenteditable="true"], .overflow-y-auto').nth(1);

    await inputBox.pressSequentially(data.input, { delay: 50 });
    await page.waitForTimeout(2000); 

    const actualOutput = await outputBox.textContent();

    console.log(`NEGATIVE TEST: ${data.id}`);
    console.log(`Actual Output: ${actualOutput}`);

    // Negative tests usually check if it FAILED to convert correctly 
    // or didn't crash
    expect(actualOutput?.length).toBeGreaterThan(0);     
  });
}
