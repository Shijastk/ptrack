// Check-digit validators for tracking numbers, shared by the runtime detector and
// the build script (scripts/build-carrier-formats.mjs). Algorithms and per-carrier
// parameters come from the MIT-licensed jkeen/tracking_number_data dataset. The
// build script proves each one against the dataset's own valid + invalid test
// numbers before enabling it, so these only ever run where they are known correct.

/**
 * @typedef {Object} ChecksumSpec
 * @property {'s10'|'mod10'|'luhn'|'mod7'|'sum_product_with_weightings_and_modulo'} name
 * @property {number} [evens_multiplier]
 * @property {number} [odds_multiplier]
 * @property {boolean} [reverse]
 * @property {number[]} [weightings]
 * @property {number} [modulo1]
 * @property {number} [modulo2]
 */

const digits = (s) => s.split('').map((c) => Number(c)) // letters -> NaN (fails safely)

/** UPU S10 check digit: weighted sum of the 8 serial digits, modulo 11. */
export function validateS10(value) {
  // value is normalized: 2 letters, 8 serial digits, 1 check digit, 2-letter country
  const serial = value.slice(2, 10)
  const check = Number(value[10])
  const w = [8, 6, 4, 2, 3, 5, 9, 7]
  let sum = 0
  for (let i = 0; i < 8; i++) sum += Number(serial[i]) * w[i]
  let c = 11 - (sum % 11)
  if (c === 10) c = 0
  else if (c === 11) c = 5
  return c === check
}

function mod10(serial, check, spec) {
  let ds = digits(serial)
  if (spec.reverse) ds = ds.reverse()
  let total = 0
  for (let i = 0; i < ds.length; i++) {
    const m = i % 2 === 0 ? spec.evens_multiplier : spec.odds_multiplier
    total += ds[i] * m
  }
  if (!Number.isFinite(total)) return false
  return (10 - (total % 10)) % 10 === Number(check)
}

function luhn(serial, check) {
  const ds = digits(serial + check)
  if (ds.some((d) => !Number.isFinite(d))) return false
  let sum = 0
  let dbl = false
  for (let i = ds.length - 1; i >= 0; i--) {
    let d = ds[i]
    if (dbl) { d *= 2; if (d > 9) d -= 9 }
    sum += d
    dbl = !dbl
  }
  return sum % 10 === 0
}

function mod7(serial, check) {
  const n = Number(serial)
  if (!Number.isFinite(n)) return false
  return n % 7 === Number(check)
}

function sumProduct(serial, check, spec) {
  const ds = digits(serial)
  const w = spec.weightings || []
  if (ds.length !== w.length || ds.some((d) => !Number.isFinite(d))) return false
  let total = 0
  for (let i = 0; i < ds.length; i++) total += ds[i] * w[i]
  const c = (total % spec.modulo1) % spec.modulo2
  return c === Number(check)
}

/**
 * Validates a tracking number against a checksum spec, using the regex's named
 * capture groups (SerialNumber, CheckDigit). Unknown algorithms return false so an
 * unverified checksum never silently "passes".
 * @param {ChecksumSpec} spec
 * @param {string} value normalized tracking number
 * @param {Record<string,string>} groups regex named groups
 */
export function runChecksum(spec, value, groups) {
  if (spec.name === 's10') return validateS10(value)
  const serial = groups?.SerialNumber
  const check = groups?.CheckDigit
  if (serial == null || check == null) return false
  switch (spec.name) {
    case 'mod10': return mod10(serial, check, spec)
    case 'luhn': return luhn(serial, check)
    case 'mod7': return mod7(serial, check)
    case 'sum_product_with_weightings_and_modulo': return sumProduct(serial, check, spec)
    default: return false
  }
}
