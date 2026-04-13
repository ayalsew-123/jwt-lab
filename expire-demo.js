const jwt = require('jsonwebtoken')

const SECRET = 'my-super-secret-key-2024'

const token = jwt.sign(
  { userId: 42, email: 'student@gmu.edu' },
  SECRET,
  { expiresIn: '5s' }
)

console.log('Token created with 5-second expiration')
console.log()

try {
  const decoded = jwt.verify(token, SECRET)
  console.log('✅ Immediate check: Token is VALID')
  console.log('   Expires at:', new Date(decoded.exp * 1000).toLocaleTimeString())
} catch (err) {
  console.log('❌ Immediate check failed:', err.message)
}

console.log('Waiting 6 seconds...')
console.log()

setTimeout(() => {
  try {
    jwt.verify(token, SECRET)
    console.log('✅ After 6s: Token is VALID')
  } catch (err) {
    console.log('❌ After 6s: Token EXPIRED!')
    console.log('   Error:', err.message)
  }
}, 6000)