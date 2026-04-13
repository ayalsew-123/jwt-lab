const jwt = require('jsonwebtoken')

const SECRET = 'my-super-secret-key-2024'

const payload = {
  userId: 42,
  email: 'student@gmu.edu',
  role: 'user'
}

const token = jwt.sign(payload, SECRET, { expiresIn: '1h' })

console.log('=== JWT Created ===')
console.log('Token:', token)
console.log()

const parts = token.split('.')
console.log('Header (Base64):', parts[0])
console.log('Payload (Base64):', parts[1])
console.log('Signature:', parts[2])
console.log()

const decodedPayload = JSON.parse(
  Buffer.from(parts[1], 'base64').toString()
)

console.log('Decoded Payload:', decodedPayload)