import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import authRoutes from './routes/auth.js'
import adminRoutes from './routes/admin.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Supabase client (optional - will work without for testing)
let supabase = null
try {
  const { createClient } = await import('@supabase/supabase-js')
  const supabaseUrl = process.env.SUPABASE_URL
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (supabaseUrl && supabaseKey && supabaseUrl !== 'your_supabase_project_url') {
    supabase = createClient(supabaseUrl, supabaseKey)
    console.log('Supabase connected successfully')
  } else {
    console.log('Supabase not configured - running in demo mode')
  }
} catch (error) {
  console.log('Supabase initialization failed - running in demo mode')
}

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' })
})

// API Routes
app.use('/api/auth', authRoutes)
app.use('/api/admin', adminRoutes)

// Routes
app.get('/api/website-settings', async (req, res) => {
  try {
    if (!supabase) {
      // Demo mode data
      res.json({
        site_name: 'EvitReviews',
        tagline: 'Smart Choices. Better Products. Everyday.',
        primary_color: '#102a43',
        secondary_color: '#ffffff',
        accent_color: '#f97316'
      })
      return
    }

    const { data, error } = await supabase
      .from('website_settings')
      .select('*')
      .single()

    if (error) throw error
    res.json(data)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

app.get('/api/navigation', async (req, res) => {
  try {
    if (!supabase) {
      res.json([
        { id: 1, label: 'Home', link: '/', order_index: 0, is_dropdown: false },
        { id: 2, label: 'Categories', link: '#', order_index: 1, is_dropdown: true },
        { id: 3, label: 'About', link: '/about', order_index: 2, is_dropdown: false },
        { id: 4, label: 'Contact', link: '/contact', order_index: 3, is_dropdown: false }
      ])
      return
    }

    const { data, error } = await supabase
      .from('navigation_items')
      .select('*')
      .eq('is_active', true)
      .order('order_index', { ascending: true })

    if (error) throw error
    res.json(data)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

app.get('/api/categories', async (req, res) => {
  try {
    if (!supabase) {
      res.json([
        { id: 1, name: 'Electronics', slug: 'electronics', icon: '🎧', order_index: 0 },
        { id: 2, name: 'Home & Kitchen', slug: 'home-kitchen', icon: '🏠', order_index: 1 },
        { id: 3, name: 'Computers & Accessories', slug: 'computers-accessories', icon: '💻', order_index: 2 },
        { id: 4, name: 'Health & Personal Care', slug: 'health-personal-care', icon: '💊', order_index: 3 },
        { id: 5, name: 'Office Products', slug: 'office-products', icon: '📁', order_index: 4 },
        { id: 6, name: 'Outdoor & Sports', slug: 'outdoor-sports', icon: '⚽', order_index: 5 }
      ])
      return
    }

    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .eq('is_visible', true)
      .order('order_index', { ascending: true })

    if (error) throw error
    res.json(data)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

app.get('/api/categories/:slug', async (req, res) => {
  try {
    const { slug } = req.params

    if (!supabase) {
      res.json({ name: 'Electronics', slug: 'electronics', icon: '🎧' })
      return
    }

    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .eq('slug', slug)
      .single()

    if (error) throw error
    res.json(data)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

app.get('/api/articles', async (req, res) => {
  try {
    if (!supabase) {
      res.json([
        { id: 1, title: 'Sony WH-1000XM5 Review', slug: 'sony-wh-1000xm5-review', article_type: 'review', status: 'published' }
      ])
      return
    }

    const { data, error } = await supabase
      .from('articles')
      .select('*, categories(name, slug)')
      .eq('status', 'published')
      .order('published_at', { ascending: false })

    if (error) throw error
    res.json(data)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

app.get('/api/articles/:slug', async (req, res) => {
  try {
    const { slug } = req.params

    if (!supabase) {
      res.json({ title: 'Sony WH-1000XM5 Review', slug: 'sony-wh-1000xm5-review', article_type: 'review' })
      return
    }

    const { data, error } = await supabase
      .from('articles')
      .select('*, categories(*), article_faqs(*), article_products(*, products(*))')
      .eq('slug', slug)
      .eq('status', 'published')
      .single()

    if (error) throw error
    res.json(data)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

app.get('/api/homepage-sections', async (req, res) => {
  try {
    if (!supabase) {
      res.json([])
      return
    }

    const { data, error } = await supabase
      .from('homepage_sections')
      .select('*')
      .eq('is_visible', true)
      .order('order_index', { ascending: true })

    if (error) throw error
    res.json(data)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

app.get('/api/footer-links', async (req, res) => {
  try {
    if (!supabase) {
      res.json([])
      return
    }

    const { data, error } = await supabase
      .from('footer_links')
      .select('*')
      .eq('is_active', true)
      .order('order_index', { ascending: true })

    if (error) throw error
    res.json(data)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

app.get('/api/social-media', async (req, res) => {
  try {
    if (!supabase) {
      res.json([])
      return
    }

    const { data, error } = await supabase
      .from('social_media_links')
      .select('*')
      .eq('is_active', true)
      .order('order_index', { ascending: true })

    if (error) throw error
    res.json(data)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Newsletter subscription
app.post('/api/newsletter/subscribe', async (req, res) => {
  try {
    const { email } = req.body

    if (!supabase) {
      res.json({ success: true, message: 'Demo mode - subscription not saved' })
      return
    }

    const { data, error } = await supabase
      .from('newsletter_subscribers')
      .insert({ email })
      .select()
      .single()

    if (error) throw error
    res.json({ success: true, data })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Search endpoint
app.get('/api/search', async (req, res) => {
  try {
    const { q } = req.query

    if (!supabase) {
      res.json({ articles: [] })
      return
    }

    const { data: articles, error: articlesError } = await supabase
      .from('articles')
      .select('id, title, slug, excerpt, featured_image_url, article_type')
      .eq('status', 'published')
      .or(`title.ilike.%${q}%,excerpt.ilike.%${q}%`)
      .limit(10)

    if (articlesError) throw articlesError

    res.json({ articles })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
