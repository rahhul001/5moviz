const express = require('express');
const cors = require('cors');
const { put, del, list } = require('@vercel/blob');
const multer = require('multer');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Configure multer for file uploads
const upload = multer({ storage: multer.memoryStorage() });

// In-memory storage for demo (in production, use a real database)
let movies = [];
let banner = {
  title: 'Welcome to 5 TR Moviez',
  subtitle: 'Download your favorite movies in HD quality',
  backgroundImage: 'https://images.unsplash.com/photo-1489599909698-6c8e8c0b8d8e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'
};
let stats = { totalDownloads: 0, totalViews: 0 };

// Initialize sample data
const initSampleData = () => {
  if (movies.length === 0) {
    movies = [
      {
        id: 1,
        title: 'Vikram',
        category: 'tamil',
        genre: 'Action, Thriller',
        year: 2022,
        rating: 8.5,
        description: 'A special agent investigates a murder case involving drug cartels.',
        poster: 'https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
        downloadLinks: [
          { quality: 'HD', size: '1.2 GB', url: 'https://example.com/download1' },
          { quality: '1080p', size: '2.5 GB', url: 'https://example.com/download2' }
        ],
        views: 1500,
        downloads: 320
      },
      {
        id: 2,
        title: 'RRR',
        category: 'telugu',
        genre: 'Action, Drama',
        year: 2022,
        rating: 8.2,
        description: 'A fictional story about two legendary revolutionaries and their journey away from home.',
        poster: 'https://images.unsplash.com/photo-1489599909698-6c8e8c0b8d8e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
        downloadLinks: [
          { quality: 'HD', size: '1.5 GB', url: 'https://example.com/download3' },
          { quality: '4K', size: '4.2 GB', url: 'https://example.com/download4' }
        ],
        views: 2200,
        downloads: 450
      },
      {
        id: 3,
        title: 'KGF Chapter 2',
        category: 'kannada',
        genre: 'Action, Crime',
        year: 2022,
        rating: 8.8,
        description: 'Rocky takes control of the Kolar Gold Fields and his newfound power.',
        poster: 'https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
        downloadLinks: [
          { quality: 'HD', size: '1.8 GB', url: 'https://example.com/download5' },
          { quality: '1080p', size: '3.1 GB', url: 'https://example.com/download6' }
        ],
        views: 3000,
        downloads: 680
      },
      {
        id: 4,
        title: 'Avatar: The Way of Water',
        category: 'english',
        genre: 'Sci-Fi, Adventure',
        year: 2022,
        rating: 7.9,
        description: 'Jake Sully and his family explore the regions of Pandora.',
        poster: 'https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
        downloadLinks: [
          { quality: 'HD', size: '2.1 GB', url: 'https://example.com/download7' },
          { quality: '4K', size: '5.5 GB', url: 'https://example.com/download8' }
        ],
        views: 1800,
        downloads: 290
      }
    ];
  }
};

// Initialize sample data
initSampleData();

// API Endpoints
// Movies
app.get('/api/movies', (req, res) => {
  res.json(movies);
});

app.post('/api/movies', (req, res) => {
  movies = req.body;
  res.status(200).send('Movies updated');
});

// Banner
app.get('/api/banner', (req, res) => {
  res.json(banner);
});

app.post('/api/banner', (req, res) => {
  banner = req.body;
  res.status(200).send('Banner updated');
});

// Stats
app.get('/api/stats', (req, res) => {
  res.json(stats);
});

app.post('/api/stats', (req, res) => {
  stats = req.body;
  res.status(200).send('Stats updated');
});

// Blob Storage Endpoints
// Upload file to Vercel Blob
app.post('/api/upload', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const filename = req.file.originalname;
    const fileBuffer = req.file.buffer;

    // Upload to Vercel Blob
    const blob = await put(filename, fileBuffer, {
      access: 'public',
    });

    res.json({
      success: true,
      url: blob.url,
      filename: filename,
      size: fileBuffer.length
    });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ error: 'Upload failed' });
  }
});

// Upload movie poster
app.post('/api/upload/poster', upload.single('poster'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No poster uploaded' });
    }

    const filename = `posters/${Date.now()}-${req.file.originalname}`;
    const fileBuffer = req.file.buffer;

    // Upload to Vercel Blob
    const blob = await put(filename, fileBuffer, {
      access: 'public',
    });

    res.json({
      success: true,
      url: blob.url,
      filename: filename
    });
  } catch (error) {
    console.error('Poster upload error:', error);
    res.status(500).json({ error: 'Poster upload failed' });
  }
});

// Upload movie file
app.post('/api/upload/movie', upload.single('movie'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No movie file uploaded' });
    }

    const filename = `movies/${Date.now()}-${req.file.originalname}`;
    const fileBuffer = req.file.buffer;

    // Upload to Vercel Blob
    const blob = await put(filename, fileBuffer, {
      access: 'public',
    });

    res.json({
      success: true,
      url: blob.url,
      filename: filename,
      size: fileBuffer.length
    });
  } catch (error) {
    console.error('Movie upload error:', error);
    res.status(500).json({ error: 'Movie upload failed' });
  }
});

// List all files in blob storage
app.get('/api/files', async (req, res) => {
  try {
    const { blobs } = await list();
    res.json({ files: blobs });
  } catch (error) {
    console.error('List files error:', error);
    res.status(500).json({ error: 'Failed to list files' });
  }
});

// Delete file from blob storage
app.delete('/api/files/:filename', async (req, res) => {
  try {
    const filename = req.params.filename;
    await del(filename);
    res.json({ success: true, message: 'File deleted' });
  } catch (error) {
    console.error('Delete file error:', error);
    res.status(500).json({ error: 'Failed to delete file' });
  }
});

// Increment views
app.post('/api/movies/:id/increment-views', (req, res) => {
  const movieId = parseInt(req.params.id);
  const movieIndex = movies.findIndex(m => m.id === movieId);
  if (movieIndex > -1) {
    movies[movieIndex].views = (movies[movieIndex].views || 0) + 1;
    stats.totalViews = (stats.totalViews || 0) + 1;
    res.status(200).send('Views incremented');
  } else {
    res.status(404).send('Movie not found');
  }
});

// Increment downloads
app.post('/api/movies/:id/increment-downloads', (req, res) => {
  const movieId = parseInt(req.params.id);
  const movieIndex = movies.findIndex(m => m.id === movieId);
  if (movieIndex > -1) {
    movies[movieIndex].downloads = (movies[movieIndex].downloads || 0) + 1;
    stats.totalDownloads = (stats.totalDownloads || 0) + 1;
    res.status(200).send('Downloads incremented');
  } else {
    res.status(404).send('Movie not found');
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
    vercel: !!process.env.VERCEL,
    blob: !!process.env.BLOB_READ_WRITE_TOKEN
  });
});

// Start server (only if not in Vercel environment)
if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

module.exports = app;
