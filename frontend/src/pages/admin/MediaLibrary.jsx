import React, { useState } from 'react'
import { Upload, Image as ImageIcon, Trash2 } from 'lucide-react'

const MediaLibrary = () => {
  const [selectedFile, setSelectedFile] = useState(null)
  const [uploadedImages, setUploadedImages] = useState([])

  const handleFileSelect = (e) => {
    setSelectedFile(e.target.files[0])
  }

  const handleUpload = () => {
    if (selectedFile) {
      // In production, this would upload to Supabase Storage or your backend
      const reader = new FileReader()
      reader.onloadend = () => {
        setUploadedImages([...uploadedImages, {
          id: Date.now(),
          name: selectedFile.name,
          url: reader.result,
          size: selectedFile.size
        }])
        setSelectedFile(null)
      }
      reader.readAsDataURL(selectedFile)
    }
  }

  const handleDelete = (id) => {
    setUploadedImages(uploadedImages.filter(img => img.id !== id))
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-navy-900 mb-6">Media Library</h1>

      <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
        <h2 className="text-lg font-semibold mb-4">Upload New Image</h2>
        <div className="flex items-center space-x-4">
          <input
            type="file"
            accept="image/*"
            onChange={handleFileSelect}
            className="flex-1"
          />
          <button
            onClick={handleUpload}
            disabled={!selectedFile}
            className="bg-orange-500 hover:bg-orange-600 disabled:bg-gray-300 text-white px-4 py-2 rounded-lg flex items-center space-x-2"
          >
            <Upload className="w-4 h-4" />
            <span>Upload</span>
          </button>
        </div>
        {selectedFile && (
          <p className="text-sm text-gray-600 mt-2">Selected: {selectedFile.name}</p>
        )}
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm">
        <h2 className="text-lg font-semibold mb-4">Uploaded Images</h2>
        {uploadedImages.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No images uploaded yet</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {uploadedImages.map((image) => (
              <div key={image.id} className="relative group">
                <img
                  src={image.url}
                  alt={image.name}
                  className="w-full h-32 object-cover rounded-lg"
                />
                <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
                  <button
                    onClick={() => handleDelete(image.id)}
                    className="text-white hover:text-red-300"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
                <p className="text-xs text-gray-600 mt-1 truncate">{image.name}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm mt-6">
        <h2 className="text-lg font-semibold mb-4">Instructions</h2>
        <div className="text-sm text-gray-600 space-y-2">
          <p>• Images uploaded here will be stored locally for demo purposes.</p>
          <p>• In production, images are uploaded to Supabase Storage.</p>
          <p>• Copy the image URL and paste it into the relevant field (categories, articles, etc.).</p>
          <p>• Recommended image size: 1200x630px for featured images.</p>
        </div>
      </div>
    </div>
  )
}

export default MediaLibrary
