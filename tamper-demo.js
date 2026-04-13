const jwt = require('jsonwebtoken')

const SECRET = 'my-super-secret-key-2024'

const token = jwt.sign(
  { userId: 42, email: 'student@gmu.edu', role: 'user' },
  SECRET,
  { expiresIn: '1h' }
)

console.log('Original token (role: user):')
console.log(token)
console.log()

try {
  const decoded = jwt.verify(token, SECRET)
  console.log('✅ Original token is VALID, role:', decoded.role)
} catch (err) {
  console.log('❌ Failed:', err.message)
}

console.log()
console.log('--- Now tampering with the token ---')
console.log()

const parts = token.split('.')
const payload = JSON.parse(
  Buffer.from(parts[1], 'base64').toString()
)

payload.role = 'admin'

const tamperedPayload = Buffer.from(
  JSON.stringify(payload)
).toString('base64url')

const tamperedToken = parts[0] + '.' + tamperedPayload + '.' + parts[2]

console.log('Tampered token (role changed to admin):')
console.log(tamperedToken)
console.log()

const decoded = jwt.decode(tamperedToken)
console.log('Decoded tampered payload:', decoded)
console.log('Role appears to be:', decoded.role)
console.log()

try {
  jwt.verify(tamperedToken, SECRET)
  console.log('✅ Tampered token is valid')
} catch (err) {
  console.log('❌ Tampered token REJECTED:', err.message)
  console.log('   The signature no longer matches the payload!')
}