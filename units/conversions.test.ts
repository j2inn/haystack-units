import { strict as assert } from 'assert'
import { HNum, HUnit } from 'haystack-core'
import * as units from '../src'

function check(value: number, from: HUnit, to: HUnit, expected: number) {
	const actual = HNum.make(value, from).convertTo(to).value
	assert.ok(
		Math.abs(actual - expected) <= Math.abs(expected) * 1e-12,
		`${value} ${from} converted to ${to}: expected ${expected}, got ${actual}`
	)
}

// International Table BTU, in joules.
const btu = 1055.05585262
const squareFoot = 0.3048 ** 2
check(1000, units.btusPerHour, units.kilobtusPerHour, 1)
check(1, units.kilobtusPerHour, units.watt, (1000 * btu) / 3600)
check(1, units.megabtusPerHour, units.kilobtusPerHour, 1000)
check(1, units.thermsPerHour, units.kilobtusPerHour, 100)
check(1, units.btu, units.joule, btu)
check(1, units.kilobtu, units.btu, 1000)
check(1, units.megabtu, units.btu, 1e6)
check(1, units.therm, units.btu, 1e5)
check(1, units.btuPerPound, units.joulesPerKilogram, 2326)
check(1, units.btusPerPoundDryAir, units.joulesPerKilogram, 2326)
check(1, units.btuPerSquareFoot, units.joulesPerSquareMeter, btu / squareFoot)
check(1, units.kilobtuPerSquareFoot, units.btuPerSquareFoot, 1000)
check(1, units.megabtuPerSquareFoot, units.btuPerSquareFoot, 1e6)
check(
	1,
	units.kilobtusPerHourPerSquareFoot,
	units.wattsPerSquareMeter,
	(1000 * btu) / 3600 / squareFoot
)

// HNum does not convert dimensionless units. Check the Btu/Wh scale directly.
assert.equal(units.energyEfficiencyRatio.scale, units.btusPerHour.scale)
