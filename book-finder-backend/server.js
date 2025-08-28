// server.js
const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 5000;

// Helper: Sort books
function sortBooks(books, sortBy) {
  return books.sort((a, b) => {
    if (sortBy === 'title') return (a.title || '').localeCompare(b.title || '');
    if (sortBy === 'author') return (a.author_name?.[0] || '').localeCompare(b.author_name?.[0] || '');
    if (sortBy === 'year') return (b.first_publish_year || 0) - (a.first_publish_year || 0);
    return 0;
  });
}

// Endpoint to fetch books
app.get('/books', async (req, res) => {
  const { query, type, sort } = req.query;
  if (!query) return res.status(400).json({ message: "Query is required" });

  try {
    // Construct Open Library URL based on type
    let olUrl = `https://openlibrary.org/search.json?${type || 'title'}=${encodeURIComponent(query)}&limit=20`;
    let olResponse = await axios.get(olUrl);
    let books = olResponse.data.docs;

    // Fallback to Google Books if Open Library returns no results
    if (!books || books.length === 0) {
      const gUrl = `https://www.googleapis.com/books/v1/volumes?q=${type ? type + ':' : ''}${encodeURIComponent(query)}&maxResults=20`;
      const gResponse = await axios.get(gUrl);
      books = gResponse.data.items?.map(item => ({
        key: item.id,
        title: item.volumeInfo.title,
        author_name: item.volumeInfo.authors || [],
        first_publish_year: item.volumeInfo.publishedDate ? parseInt(item.volumeInfo.publishedDate.slice(0,4)) : null,
        cover_i: item.volumeInfo.imageLinks?.thumbnail || null,
        publisher: item.volumeInfo.publisher || null,
        isbn: item.volumeInfo.industryIdentifiers?.[0]?.identifier || null
      })) || [];
    }

    // Sort if requested
    if (sort) books = sortBooks(books, sort);

    res.json(books);

  } catch (error) {
    console.error('Error fetching books:', error.message);
    res.status(500).json({ message: "Error fetching books" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
