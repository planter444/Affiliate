import bcrypt from 'bcryptjs'
import { generateToken } from '../middleware/auth.js'
import { supabase } from '../config/database.js'

export const login = async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' })
    }

    if (!supabase) {
      // Demo mode for testing without database
      if (email === 'admin@evitreviews.com' && password === 'admin123') {
        const token = generateToken({ id: 'demo-id', email, role: 'admin' })
        return res.json({
          success: true,
          token,
          admin: {
            id: 'demo-id',
            email,
            name: 'Admin',
            role: 'admin'
          }
        })
      }
      return res.status(401).json({ error: 'Invalid credentials' })
    }

    const { data: admin, error } = await supabase
      .from('admin_users')
      .select('*')
      .eq('email', email)
      .single()

    if (error || !admin) {
      return res.status(401).json({ error: 'Invalid credentials' })
    }

    const isValidPassword = await bcrypt.compare(password, admin.password_hash)

    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid credentials' })
    }

    const token = generateToken(admin)

    res.json({
      success: true,
      token,
      admin: {
        id: admin.id,
        email: admin.email,
        name: admin.name,
        role: admin.role
      }
    })
  } catch (error) {
    console.error('Login error:', error)
    res.status(500).json({ error: 'Login failed' })
  }
}

export const verifyToken = async (req, res) => {
  try {
    // If we reach here, the token is valid (middleware already verified it)
    res.json({
      success: true,
      admin: req.admin
    })
  } catch (error) {
    res.status(500).json({ error: 'Verification failed' })
  }
}
