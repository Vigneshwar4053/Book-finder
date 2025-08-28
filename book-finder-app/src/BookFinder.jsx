import React, { useState, useEffect } from 'react';
import { Search, Heart, Book, Calendar, Star, ExternalLink, Filter, Grid, List, Menu, X, ChevronDown } from 'lucide-react';

const BookFinder = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchType, setSearchType] = useState('title');
  const [favorites, setFavorites] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('relevance');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const searchBooks = async (query, type = 'title', sort = 'relevance') => {
    if (!query.trim()) return;
    setLoading(true);

    try {
      const res = await fetch(`http://localhost:5000/books?query=${encodeURIComponent(query)}&type=${type}&sort=${sort}`);
      const data = await res.json();
      setBooks(data);
    } catch (err) {
      console.error('Search error:', err);
      setBooks([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    searchBooks(searchQuery, searchType, sortBy);
    setMobileMenuOpen(false);
  };

  const toggleFavorite = (book) => {
    setFavorites(prev =>
      prev.some(fav => fav.key === book.key)
        ? prev.filter(fav => fav.key !== book.key)
        : [...prev, book]
    );
  };

  const isFavorite = (bookKey) => favorites.some(fav => fav.key === bookKey);

  const getCoverUrl = (cover) => {
    if (!cover) return '/api/placeholder/120/180';
    return typeof cover === 'string' ? cover : `https://covers.openlibrary.org/b/id/${cover}-M.jpg`;
  };

  useEffect(() => {
    // Load popular fiction books on first load
    searchBooks('fiction', 'subject');
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800 text-white">
      {/* Header */}
      <header className="bg-gray-800/90 backdrop-blur-sm shadow-xl border-b border-gray-700/50 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center shadow-lg">
                <Book className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
              </div>
              <h1 className="text-lg sm:text-2xl font-bold bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
                BookFinder
              </h1>
            </div>

            {/* Desktop Favorites */}
            <div className="hidden sm:flex items-center gap-4">
              <div className="flex items-center gap-2 px-3 py-2 bg-gray-700/50 rounded-lg">
                <Heart className="w-4 h-4 text-red-400" />
                <span className="text-sm font-medium">{favorites.length}</span>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="sm:hidden p-2 rounded-lg bg-gray-700/50 hover:bg-gray-600/50 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="sm:hidden border-t border-gray-700/50 py-4 space-y-4">
              <div className="flex items-center gap-2 px-3 py-2 bg-gray-700/50 rounded-lg w-fit">
                <Heart className="w-4 h-4 text-red-400" />
                <span className="text-sm font-medium">{favorites.length} favorites</span>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Search Section */}
        <div className="bg-gray-800/60 backdrop-blur-sm rounded-2xl p-4 sm:p-6 mb-6 shadow-xl border border-gray-700/30">
          <div className="space-y-4">
            {/* Search Input */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search for books..."
                className="w-full px-4 py-3 pr-12 rounded-xl bg-white/10 backdrop-blur-sm border border-gray-600/30 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500/50 transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch(e)}
              />
              <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            </div>

            {/* Controls Row */}
            <div className="flex flex-col sm:flex-row gap-3">
              {/* Search Type */}
              <select 
                value={searchType} 
                onChange={(e) => setSearchType(e.target.value)} 
                className="px-4 py-3 rounded-xl bg-white/10 backdrop-blur-sm border border-gray-600/30 text-white focus:outline-none focus:ring-2 focus:ring-orange-500/50"
              >
                <option value="title" className="bg-gray-800">Title</option>
                <option value="author" className="bg-gray-800">Author</option>
                <option value="subject" className="bg-gray-800">Genre/Subject</option>
                <option value="isbn" className="bg-gray-800">ISBN</option>
              </select>

              {/* Search Button */}
              <button 
                onClick={handleSearch} 
                className="px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 rounded-xl font-medium transition-all shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center gap-2"
              >
                <Search className="w-4 h-4" />
                <span>Search</span>
              </button>
            </div>
          </div>
        </div>

        {/* Results Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          {/* Left Side */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <button
              onClick={() => setFiltersOpen(!filtersOpen)}
              className="sm:hidden flex items-center gap-2 px-4 py-2 bg-gray-700/50 rounded-lg text-sm"
            >
              <Filter className="w-4 h-4" />
              Filters
              <ChevronDown className={`w-4 h-4 transition-transform ${filtersOpen ? 'rotate-180' : ''}`} />
            </button>
            
            <div className={`flex items-center gap-4 ${filtersOpen ? 'block' : 'hidden sm:flex'}`}>
              <div className="hidden sm:flex items-center gap-2">
                <Filter className="w-4 h-4 text-gray-400" />
              </div>
              <select 
                value={sortBy} 
                onChange={(e) => setSortBy(e.target.value)} 
                className="px-3 py-2 rounded-lg bg-gray-700/50 border border-gray-600/30 text-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/50"
              >
                <option value="relevance" className="bg-gray-800">Sort by Relevance</option>
                <option value="title" className="bg-gray-800">Sort by Title</option>
                <option value="year" className="bg-gray-800">Sort by Year</option>
              </select>
              <span className="text-sm text-gray-400">{books.length} books found</span>
            </div>
          </div>

          {/* View Mode Toggle */}
          <div className="flex gap-1 bg-gray-700/30 p-1 rounded-lg">
            <button 
              onClick={() => setViewMode('grid')} 
              className={`p-2 rounded-md transition-all ${viewMode === 'grid' ? 'bg-orange-500 shadow-md' : 'hover:bg-gray-600/50'}`}
            >
              <Grid className="w-4 h-4" />
            </button>
            <button 
              onClick={() => setViewMode('list')} 
              className={`p-2 rounded-md transition-all ${viewMode === 'list' ? 'bg-orange-500 shadow-md' : 'hover:bg-gray-600/50'}`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Results */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-16 sm:py-24">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mb-4"></div>
            <p className="text-gray-400">Searching for books...</p>
          </div>
        ) : books.length > 0 ? (
          viewMode === 'grid' ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
              {books.map(book => (
                <div key={book.key} className="bg-gray-800/40 backdrop-blur-sm rounded-xl overflow-hidden shadow-lg border border-gray-700/30 hover:shadow-xl hover:scale-105 transition-all duration-300">
                  <div className="aspect-[3/4] relative overflow-hidden">
                    <img 
                      src={getCoverUrl(book.cover_i)} 
                      alt={book.title} 
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src = '/api/placeholder/120/180';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <div className="p-3 sm:p-4">
                    <h3 className="font-semibold text-sm sm:text-base line-clamp-2 mb-1">{book.title}</h3>
                    <p className="text-orange-400 text-xs sm:text-sm mb-3 line-clamp-1">
                      {book.author_name?.join(', ') || 'Unknown Author'}
                    </p>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => toggleFavorite(book)} 
                        className={`flex-1 p-2 rounded-lg transition-all ${
                          isFavorite(book.key) 
                            ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30' 
                            : 'bg-gray-600/30 hover:bg-gray-600/50'
                        }`}
                      >
                        <Heart className={`w-4 h-4 mx-auto ${isFavorite(book.key) ? 'fill-current' : ''}`} />
                      </button>
                      <button 
                        onClick={() => setSelectedBook(book)} 
                        className="flex-1 p-2 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 rounded-lg transition-all text-sm font-medium"
                      >
                        View
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-3 sm:space-y-4">
              {books.map(book => (
                <div key={book.key} className="flex bg-gray-800/40 backdrop-blur-sm p-4 rounded-xl items-center gap-4 hover:bg-gray-800/60 transition-all border border-gray-700/30">
                  <img 
                    src={getCoverUrl(book.cover_i)} 
                    alt={book.title} 
                    className="w-12 h-16 sm:w-16 sm:h-24 object-cover rounded-lg flex-shrink-0"
                    onError={(e) => {
                      e.target.src = '/api/placeholder/80/120';
                    }}
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm sm:text-base line-clamp-2">{book.title}</h3>
                    <p className="text-orange-400 text-xs sm:text-sm line-clamp-1">
                      {book.author_name?.join(', ') || 'Unknown Author'}
                    </p>
                    {book.first_publish_year && (
                      <p className="text-gray-400 text-xs mt-1">{book.first_publish_year}</p>
                    )}
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2 flex-shrink-0">
                    <button 
                      onClick={() => toggleFavorite(book)} 
                      className={`p-2 rounded-full transition-all ${
                        isFavorite(book.key) 
                          ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30' 
                          : 'bg-gray-600/30 hover:bg-gray-600/50'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${isFavorite(book.key) ? 'fill-current' : ''}`} />
                    </button>
                    <button 
                      onClick={() => setSelectedBook(book)} 
                      className="p-2 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 rounded-lg transition-all"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )
        ) : (
          <div className="text-center py-16 sm:py-24">
            <Book className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 text-gray-400" />
            <p className="text-gray-400 text-lg">No books found</p>
            <p className="text-gray-500 text-sm mt-2">Try searching with different keywords</p>
          </div>
        )}
      </div>

      {/* Modal */}
      {selectedBook && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-gray-800/95 backdrop-blur-sm rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-700/50">
            {/* Modal Header */}
            <div className="flex justify-between items-start p-4 sm:p-6 border-b border-gray-700/50">
              <h2 className="text-xl sm:text-2xl font-bold pr-4 line-clamp-2">{selectedBook.title}</h2>
              <button 
                onClick={() => setSelectedBook(null)}
                className="p-2 hover:bg-gray-700/50 rounded-lg transition-colors flex-shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-4 sm:p-6">
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 mb-6">
                <img 
                  src={getCoverUrl(selectedBook.cover_i)} 
                  alt={selectedBook.title} 
                  className="w-32 h-48 sm:w-40 sm:h-60 object-cover rounded-xl mx-auto sm:mx-0 shadow-lg"
                  onError={(e) => {
                    e.target.src = '/api/placeholder/200/300';
                  }}
                />
                <div className="flex-1 space-y-3">
                  <div>
                    <h3 className="text-sm font-medium text-gray-400 mb-1">Author</h3>
                    <p className="text-orange-400">{selectedBook.author_name?.join(', ') || 'Unknown Author'}</p>
                  </div>
                  {selectedBook.first_publish_year && (
                    <div>
                      <h3 className="text-sm font-medium text-gray-400 mb-1">Published</h3>
                      <p>{selectedBook.first_publish_year}</p>
                    </div>
                  )}
                  {selectedBook.publisher && (
                    <div>
                      <h3 className="text-sm font-medium text-gray-400 mb-1">Publisher</h3>
                      <p>{Array.isArray(selectedBook.publisher) ? selectedBook.publisher.join(', ') : selectedBook.publisher}</p>
                    </div>
                  )}
                  {selectedBook.isbn && (
                    <div>
                      <h3 className="text-sm font-medium text-gray-400 mb-1">ISBN</h3>
                      <p className="font-mono text-sm">{Array.isArray(selectedBook.isbn) ? selectedBook.isbn[0] : selectedBook.isbn}</p>
                    </div>
                  )}
                  {selectedBook.subject && (
                    <div>
                      <h3 className="text-sm font-medium text-gray-400 mb-1">Genres</h3>
                      <div className="flex flex-wrap gap-2">
                        {selectedBook.subject.slice(0, 3).map((genre, index) => (
                          <span key={index} className="px-2 py-1 bg-orange-500/20 text-orange-400 rounded-lg text-xs">
                            {genre}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button 
                  onClick={() => toggleFavorite(selectedBook)} 
                  className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all ${
                    isFavorite(selectedBook.key) 
                      ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30 border border-red-500/30' 
                      : 'bg-gray-600/30 hover:bg-gray-600/50 border border-gray-600/30'
                  }`}
                >
                  {isFavorite(selectedBook.key) ? 'Remove from Favorites' : 'Add to Favorites'}
                </button>
                <button 
                  onClick={() => window.open(selectedBook.link || `https://openlibrary.org${selectedBook.key}`, '_blank')} 
                  className="flex-1 py-3 px-4 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 rounded-xl font-medium transition-all shadow-lg"
                >
                  View Book
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookFinder;