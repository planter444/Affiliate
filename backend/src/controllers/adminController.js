import { supabase } from '../config/database.js'

// Navigation Management
export const getNavigation = async (req, res) => {
  try {
    if (!supabase) {
      return res.json([
        { id: 1, label: 'Home', link: '/', order_index: 0, is_dropdown: false, is_active: true },
        { id: 2, label: 'Categories', link: '#', order_index: 1, is_dropdown: true, is_active: true },
        { id: 3, label: 'About', link: '/about', order_index: 2, is_dropdown: false, is_active: true },
        { id: 4, label: 'Contact', link: '/contact', order_index: 3, is_dropdown: false, is_active: true }
      ])
    }

    const { data, error } = await supabase
      .from('navigation_items')
      .select('*')
      .order('order_index', { ascending: true })

    if (error) throw error
    res.json(data)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

export const createNavigation = async (req, res) => {
  try {
    const { label, link, order_index, parent_id, is_dropdown, is_active } = req.body

    if (!supabase) {
      return res.json({ id: Date.now(), label, link, order_index, is_dropdown, is_active })
    }

    const { data, error } = await supabase
      .from('navigation_items')
      .insert({ label, link, order_index, parent_id, is_dropdown, is_active })
      .select()
      .single()

    if (error) throw error
    res.json(data)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

export const updateNavigation = async (req, res) => {
  try {
    const { id } = req.params
    const updates = req.body

    if (!supabase) {
      return res.json({ id, ...updates })
    }

    const { data, error } = await supabase
      .from('navigation_items')
      .update(updates)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    res.json(data)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

export const deleteNavigation = async (req, res) => {
  try {
    const { id } = req.params

    if (!supabase) {
      return res.json({ success: true })
    }

    const { error } = await supabase
      .from('navigation_items')
      .delete()
      .eq('id', id)

    if (error) throw error
    res.json({ success: true })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

// Categories Management
export const getCategories = async (req, res) => {
  try {
    if (!supabase) {
      return res.json([
        { id: 1, name: 'Electronics', slug: 'electronics', icon: '🎧', order_index: 0, is_visible: true },
        { id: 2, name: 'Home & Kitchen', slug: 'home-kitchen', icon: '🏠', order_index: 1, is_visible: true },
        { id: 3, name: 'Computers & Accessories', slug: 'computers-accessories', icon: '💻', order_index: 2, is_visible: true },
        { id: 4, name: 'Health & Personal Care', slug: 'health-personal-care', icon: '💊', order_index: 3, is_visible: true },
        { id: 5, name: 'Office Products', slug: 'office-products', icon: '📁', order_index: 4, is_visible: true },
        { id: 6, name: 'Outdoor & Sports', slug: 'outdoor-sports', icon: '⚽', order_index: 5, is_visible: true }
      ])
    }

    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .order('order_index', { ascending: true })

    if (error) throw error
    res.json(data)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

export const createCategory = async (req, res) => {
  try {
    const { name, slug, description, image_url, icon, order_index, is_visible } = req.body

    if (!supabase) {
      return res.json({ id: Date.now(), name, slug, description, image_url, icon, order_index, is_visible })
    }

    const { data, error } = await supabase
      .from('categories')
      .insert({ name, slug, description, image_url, icon, order_index, is_visible })
      .select()
      .single()

    if (error) throw error
    res.json(data)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

export const updateCategory = async (req, res) => {
  try {
    const { id } = req.params
    const updates = req.body

    if (!supabase) {
      return res.json({ id, ...updates })
    }

    const { data, error } = await supabase
      .from('categories')
      .update(updates)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    res.json(data)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

export const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params

    if (!supabase) {
      return res.json({ success: true })
    }

    const { error } = await supabase
      .from('categories')
      .delete()
      .eq('id', id)

    if (error) throw error
    res.json({ success: true })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

// Articles Management
export const getArticles = async (req, res) => {
  try {
    if (!supabase) {
      return res.json([
        { id: 1, title: 'Sony WH-1000XM5 Review', slug: 'sony-wh-1000xm5-review', article_type: 'review', status: 'published' }
      ])
    }

    const { data, error } = await supabase
      .from('articles')
      .select('*, categories(*)')
      .order('created_at', { ascending: false })

    if (error) throw error
    res.json(data)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

export const createArticle = async (req, res) => {
  try {
    const articleData = req.body

    if (!supabase) {
      return res.json({ id: Date.now(), ...articleData })
    }

    const { data, error } = await supabase
      .from('articles')
      .insert(articleData)
      .select()
      .single()

    if (error) throw error
    res.json(data)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

export const updateArticle = async (req, res) => {
  try {
    const { id } = req.params
    const updates = req.body

    if (!supabase) {
      return res.json({ id, ...updates })
    }

    const { data, error } = await supabase
      .from('articles')
      .update(updates)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    res.json(data)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

export const deleteArticle = async (req, res) => {
  try {
    const { id } = req.params

    if (!supabase) {
      return res.json({ success: true })
    }

    const { error } = await supabase
      .from('articles')
      .delete()
      .eq('id', id)

    if (error) throw error
    res.json({ success: true })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

// Homepage Sections Management
export const getHomepageSections = async (req, res) => {
  try {
    if (!supabase) {
      return res.json([])
    }

    const { data, error } = await supabase
      .from('homepage_sections')
      .select('*')
      .order('order_index', { ascending: true })

    if (error) throw error
    res.json(data)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

export const updateHomepageSection = async (req, res) => {
  try {
    const { id } = req.params
    const updates = req.body

    if (!supabase) {
      return res.json({ id, ...updates })
    }

    const { data, error } = await supabase
      .from('homepage_sections')
      .update(updates)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    res.json(data)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

// Website Settings
export const getWebsiteSettings = async (req, res) => {
  try {
    if (!supabase) {
      return res.json({
        site_name: 'EvitReviews',
        tagline: 'Smart Choices. Better Products. Everyday.',
        primary_color: '#102a43',
        secondary_color: '#ffffff',
        accent_color: '#f97316'
      })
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
}

export const updateWebsiteSettings = async (req, res) => {
  try {
    const updates = req.body

    if (!supabase) {
      return res.json({ ...updates })
    }

    const { data, error } = await supabase
      .from('website_settings')
      .update(updates)
      .eq('id', updates.id || 1)
      .select()
      .single()

    if (error) throw error
    res.json(data)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}
