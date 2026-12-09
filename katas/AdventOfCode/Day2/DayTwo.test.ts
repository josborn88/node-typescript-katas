import test from 'node:test';
import assert from 'node:assert';

import { farmingRoute } from './DayTwo.ts';

test('farmingRoute returns 16 from obbvb', () => {
    const program = 'obbvb';

    assert.deepEqual(farmingRoute(program, false), 16);
})

test('farmingRoute returns 11 from roygbv', () => {
    const program = 'roygbv';

    assert.deepEqual(farmingRoute(program, false), 11);
})

// test('farmingRoute returns what I need from roygbv', () => {
//     const program = 'bobbvyororrybbyyyyvvbrobrborrbrybvbbryryrobbryvboyvyrbrbvbyryvvrrbrrybbryryyobrrvrvrbrbyoybbrryoroyvvyyyvyyyyyybyrrrbyvroryyybyyybbybyovyvyyryrrobryvryryyyrryrooyoborvyvrvryrrrryrbrrrybryvrrryryborvrvyvryobryrroroyrryoobvyborybryyoybryoybyrororbyorrbroybbrvybryyyoryryoyrroyorvryoyvyroorrrrobrvvrobvbryyobrobbryyybrrvybrrryryybovorrbryorbrorobbrbbyoybvooyvrvrbyobrrybyyoybrrvryvobborvbrbbybvryrbbrryyyorvoyorbrbyybbyrrbyobybvvobbbrorrbvvrrybbyobvvyvoybyyryorboyybrroorrbrrrbbyvbyrrbobybryvorryoyrrvrryrrrrbbvvryyrrvybbbyybbrbyyvoyyobryybvoyyyrbyvorryyrybvbbyyovyyyoovrobrbyooryybybbrbyryrbbrybyyvyyrrbrbbbbbybyrbroyyyobyrrrbvrbrrvvbboyrbyyrvbovrrrvryyrryybryyorrvyborbbyoyoyyyrvrryyybbyrvvorybryyvbobrbyyrrybybvobbyyryoyyybbyooryrovrrvbvvrovoybyvybyryyyvyrbyyyrobrbbyrybybboyyyrryovoyybrrrroyoyoybryybryrryrrborrrvvrbobrybrvrvvyyrrvobyryyyryborryyvybobryybvrbvvyyorrryvyybrobyyyryrbbrybrbbyrryybryrrvbroryyorrryyyoyvbovoybyvbryvbyvybbrbyrborrbbvryvorrbybbrvorbbyrrovrroybyrob';

//     assert.deepEqual(farmingRoute(program, true), 11);
// })

test('farmingRoute returns 32 from rybryb when reordered', () => {
    const program = 'rybryb';

    assert.deepEqual(farmingRoute(program, true), 32);
})

test('farmingRoute repeats the waypoint cycle for long programs', () => {
    const program = 'r'.repeat(10_000);

    assert.equal(farmingRoute(program, false), 60_000);
})