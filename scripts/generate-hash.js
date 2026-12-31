// Generate bcrypt hash for "password"
// Run: node scripts/generate-hash.js
const bcryptjs = require("bcryptjs")

async function generateHash() {
  try {
    const password = "password"
    const salt = await bcryptjs.genSalt(10)
    const hash = await bcryptjs.hash(password, salt)
    console.log(`Password: ${password}`)
    console.log(`Hash: ${hash}`)
  } catch (error) {
    console.error("Error generating hash:", error)
  }
}

generateHash()
