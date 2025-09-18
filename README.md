# 5 TR Moviez - Movie Download Website

A modern, responsive movie download website with an admin dashboard for managing movies and download links.

## Features

### User Interface
- **Modern Design**: Beautiful, responsive UI with gradient backgrounds and smooth animations
- **Category Navigation**: Browse movies by Tamil, Telugu, Kannada, and English categories
- **Search Functionality**: Search movies by title or genre
- **Movie Details**: View detailed movie information with multiple download options
- **Banner Management**: Customizable banner with admin control

### Admin Dashboard
- **Authentication**: Secure login system (Username: `admin`, Password: `admin123`)
- **Movie Management**: Add, edit, and delete movies
- **Download Links**: Manage multiple download options per movie (different qualities and sizes)
- **Banner Settings**: Customize website banner title, subtitle, and background image
- **Statistics**: View total movies, downloads, and views
- **Recent Movies**: Display recently added movies

### Technical Features
- **Local Database**: Uses browser localStorage for data persistence
- **No Backend Required**: Pure HTML, CSS, and JavaScript
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Modern UI Components**: Cards, modals, and smooth transitions

## File Structure

```
5-moviez/
├── index.html          # Main website homepage
├── admin.html          # Admin dashboard
├── styles.css          # Main website styles
├── admin-styles.css    # Admin dashboard styles
├── script.js           # Main website functionality
├── admin-script.js     # Admin dashboard functionality
└── README.md          # This file
```

## How to Use

### For Users
1. Open `index.html` in your web browser
2. Browse movies by category or use the search function
3. Click on any movie to view details and download options
4. Click download buttons to access movie files

### For Admins
1. Open `admin.html` in your web browser
2. Login with credentials:
   - Username: `admin`
   - Password: `admin123`
3. Use the sidebar to navigate between different admin functions:
   - **Dashboard**: View statistics and recent movies
   - **Manage Movies**: Add, edit, or delete movies
   - **Banner Settings**: Customize the website banner
   - **Download Links**: Manage download options for movies

## Adding Movies

1. Go to Admin Dashboard → Manage Movies
2. Click "Add New Movie" button
3. Fill in the movie details:
   - Title
   - Category (Tamil, Telugu, Kannada, English)
   - Genre
   - Poster URL
   - Description
4. Add download links with different qualities and sizes
5. Click "Save Movie"

## Managing Download Links

Each movie can have multiple download options:
- **Quality**: e.g., HD, 1080p, 4K
- **Size**: e.g., 1.2 GB, 2.5 GB
- **Download URL**: The actual download link

## Customizing Banner

1. Go to Admin Dashboard → Banner Settings
2. Update:
   - Banner Title
   - Banner Subtitle
   - Background Image URL
3. Preview changes in real-time
4. Click "Update Banner" to save

## Sample Data

The website comes with sample movies to demonstrate functionality:
- Vikram (Tamil)
- RRR (Telugu)
- KGF Chapter 2 (Kannada)
- Avatar: The Way of Water (English)

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Data Storage

All data is stored in the browser's localStorage, which means:
- Data persists between browser sessions
- Data is specific to each browser/device
- No server or database setup required

## Security Note

This is a demo website using localStorage. For production use, consider:
- Implementing a proper backend database
- Adding user authentication
- Implementing proper file hosting
- Adding download tracking and analytics

## Customization

### Colors and Styling
Edit `styles.css` and `admin-styles.css` to customize:
- Color schemes
- Fonts
- Layout spacing
- Animations

### Adding New Categories
1. Update the category options in both HTML files
2. Modify the JavaScript category handling
3. Update CSS for new category styles

### Adding New Features
The modular JavaScript structure makes it easy to add new features:
- Extend the MovieDatabase class
- Add new admin sections
- Implement additional user features

## Troubleshooting

### Common Issues
1. **Movies not loading**: Check browser console for JavaScript errors
2. **Admin login not working**: Ensure you're using correct credentials
3. **Images not displaying**: Verify image URLs are accessible
4. **Downloads not working**: Check if download URLs are valid

### Browser Console
Press F12 to open browser developer tools and check for any error messages.

## Support

For issues or questions about this website, check the browser console for error messages and ensure all files are properly loaded.