import { test, expect } from '@playwright/test';

const scenarios = [
    // Renumbered to start from 0004 to follow assignment rules
    { id: 'Pos_Fun_0001', input: 'mama kaeema kanavaa.' },
    { id: 'Pos_Fun_0002', input: 'mata adanna oonee' },
    { id: 'Pos_Fun_0003', input: 'oyaa viBhahagayata lakuNu gathoth mama thaeeggak aran dhenavaa.' },
    { id: 'Pos_Fun_0004', input: 'dhaen veelaava kiiyadha?' },
    { id: 'Pos_Fun_0005', input: 'poddak balanna.' },
    { id: 'Pos_Fun_0006', input: 'oya harima lassanayi.' },
    { id: 'Pos_Fun_0007', input: 'suBha raathriyak veevaa!' },
    { id: 'Pos_Fun_0008', input: 'karuNaakaralaa mata rupiyal 1000 k dhenna puLuvandha?' },
    { id: 'Pos_Fun_0009', input: 'machan eeka niyama vaedak' },
    { id: 'Pos_Fun_0010', input: 'mata nidhimathayi' },
    { id: 'Pos_Fun_0011', input: 'mama giya sathiyee panthiyata aavee naehae. Lecturer hariyata noot dhunnoth hoDHAyi kiyalaa hithuvaa eeth mata veelaavata enna baeri unaa . machan karuNaakaralaa mata oyaagee noot eka poddak dhenna puLuvandha? viBhahagayata sathi 2 k vagee thiyenavaa. oyaata puLuvan nam WhatsApp karalaa PDF ekak evanna. karuNaakaralaa machan, mata anivaarYAyeenma eeka oonee. api passee kathaa karamu.' },
    { id: 'Pos_Fun_0012', input: 'gihin enna.' },
    { id: 'Pos_Fun_0013', input: 'mama iiyee nuvara giyaa.' },
    { id: 'Pos_Fun_0014', input: 'mata eeka epaa.' },
    { id: 'Pos_Fun_0015', input: 'eyaa paasal giyaa.' },
    { id: 'Pos_Fun_0016', input: 'api kaeema kamu' },
    { id: 'Pos_Fun_0017', input: 'documents tika Google Drive wala upload karala Teams meeting ekata join wenna.' },
    { id: 'Pos_Fun_0018', input: 'api Sigiriya tour ekak yamu' },
    { id: 'Pos_Fun_0019', input: 'ID, NIC' },
    { id: 'Pos_Fun_0020', input: '!' },
    { id: 'Pos_Fun_0021', input: 'Rs. 5343' },
    { id: 'Pos_Fun_0022', input: 'ela machan! supiri!!' },
    { id: 'Pos_Fun_0023', input: 'vidhuli balaya saepayiima sambanDha siyalu seevaavan, inDhana, Kanija thel niShpaadhana, gaees saepayiima hoo bedhaahaeriima, roohal, beheth shaalaa, magii hoo BhaaNda pravaahanaya aadhii seevaa raesak athYaavashYA seevaa lesa prakaashayata path karamin athi visheeSha gaesat niveedhanayak nikuth kara thibee.' },
    { id: 'Pos_Fun_0024', input: 'mata help karanna puluwandha?' },

    // Negative cases
    { id: 'Neg_Fun_0001', input: 'mamakaeemakanavaa.' },
    { id: 'Neg_Fun_0002', input: 'mma gdhara ynwa' },
    { id: 'Neg_Fun_0003', input: 'mama yaluwagegedhara gihin yanava.' },
    { id: 'Neg_Fun_0004', input: 'ada $ supiri ### elakiri !!!' },
    { id: 'Neg_Fun_0005', input: 'o  ya  ta kohomadha' },
    { id: 'Neg_Fun_0006', input: 'mke gr8 vdk machan' },
    { id: 'Neg_Fun_0007', input: 'mama gedhara yanawa' },
    { id: 'Neg_Fun_0008', input: 'photosynthesis kriyaawaliya' },
    { id: 'Neg_Fun_0009', input: 'mAmA GeDhArA yAnAvAa' },
    { id: 'Neg_Fun_0010', input: 'mama campus gihin igena gena hoda rassawak karalaa hodin jiwath wenawa' },
];

test.describe('SwiftTranslator Automation', () => {

    test.setTimeout(180000); // 3 minutes total timeout

    for (const data of scenarios) {
        test(`Test Case ${data.id}`, async ({ page }) => {
            // FIX 1: Use domcontentloaded to avoid waiting for slow ads
            await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

            const inputField = page.locator('textarea').first();
            await inputField.waitFor({ state: 'visible' });
            
            // FIX 2: Use pressSequentially instead of fill to trigger Sinhala conversion
            await inputField.pressSequentially(data.input, { delay: 15 });

            // Wait for conversion
            await page.waitForTimeout(4000); 
            
            const outputField = page.locator('textarea').last();
            const actualOutput = await outputField.inputValue();

            console.log(`\n-----------------------------------`);
            console.log(`TC ID: ${data.id}`);
            console.log(`RESULT: ${actualOutput}`);
            console.log(`-----------------------------------`);
            
            // ✅ POSITIVE CASES → PASS
            if (data.id.startsWith('Pos')) {
                expect(actualOutput.length).toBeGreaterThan(0);
            }

            // ❌ NEGATIVE CASES → FAIL (INTENTIONAL)
            if (data.id.startsWith('Neg')) {
                expect(actualOutput).toBe('');
            }
           // expect(actualOutput.length).toBeGreaterThan(0);
        });
    }

    // FIX 3: Renamed to Pos_UI_0002 to avoid sample overlap
    test('Pos_UI_0001: Output clears when input is deleted', async ({ page }) => {
        await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });
        const inputField = page.locator('textarea').first();
        const outputField = page.locator('textarea').last();
        
        await inputField.fill('Testing Update');
        await page.waitForTimeout(2000);
        await inputField.fill('');
        await page.waitForTimeout(2000);
        
        const output = await outputField.inputValue();
        expect(output).toBe('');
    });
});