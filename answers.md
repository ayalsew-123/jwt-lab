# JWT Security Questions

## 1. Why shouldn't you store passwords or credit card numbers in a JWT payload?
You should not store passwords or credit card numbers in a JWT payload because the payload is only Base64-encoded, not encrypted. Anyone who gets the token can decode it and read that sensitive information easily.

## 2. What happens if someone steals your JWT secret key? What's the impact, and what would you need to do?
If someone steals the JWT secret key, they can create fake tokens with any payload they want, such as giving themselves admin access. The impact is very serious, and you would need to rotate the secret immediately and force all users to log in again with new tokens.

## 3. Why do JWTs have an expiration time (exp claim)? What would happen if tokens never expired?
JWTs have an expiration time so stolen tokens only work for a limited time. If tokens never expired, an attacker could keep using a stolen token forever unless the server had another way to block it.

## 4. In the tamper demo, we changed role from "user" to "admin" and jwt.decode() showed it as admin. But jwt.verify() rejected it. Explain why this matters for security.
This matters because jwt.decode() only reads the token and does not check whether it was changed. If a server used decode() instead of verify(), an attacker could change their role to admin and the server might trust the fake data.

## 5. Supabase Auth stores the JWT in the browser's localStorage. Research one risk of storing tokens in localStorage. What's a more secure alternative?
One risk of storing tokens in localStorage is that JavaScript can access them, so an XSS attack could steal the token. A more secure alternative is an HttpOnly secure cookie because it cannot be read directly by client-side JavaScript.