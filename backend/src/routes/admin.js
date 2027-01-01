import express from 'express'
import { authenticateAdmin } from '../middleware/auth.js'
import {
  getNavigation,
  createNavigation,
  updateNavigation,
  deleteNavigation,
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
  getArticles,
  createArticle,
  updateArticle,
  deleteArticle,
  getHomepageSections,
  updateHomepageSection,
  getWebsiteSettings,
  updateWebsiteSettings
} from '../controllers/adminController.js'

const router = express.Router()

// Navigation
router.get('/navigation', authenticateAdmin, getNavigation)
router.post('/navigation', authenticateAdmin, createNavigation)
router.put('/navigation/:id', authenticateAdmin, updateNavigation)
router.delete('/navigation/:id', authenticateAdmin, deleteNavigation)

// Categories
router.get('/categories', authenticateAdmin, getCategories)
router.post('/categories', authenticateAdmin, createCategory)
router.put('/categories/:id', authenticateAdmin, updateCategory)
router.delete('/categories/:id', authenticateAdmin, deleteCategory)

// Articles
router.get('/articles', authenticateAdmin, getArticles)
router.post('/articles', authenticateAdmin, createArticle)
router.put('/articles/:id', authenticateAdmin, updateArticle)
router.delete('/articles/:id', authenticateAdmin, deleteArticle)

// Homepage Sections
router.get('/homepage-sections', authenticateAdmin, getHomepageSections)
router.put('/homepage-sections/:id', authenticateAdmin, updateHomepageSection)

// Website Settings
router.get('/website-settings', authenticateAdmin, getWebsiteSettings)
router.put('/website-settings', authenticateAdmin, updateWebsiteSettings)

export default router
