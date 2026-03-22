import { useState, useMemo } from 'react';
import { blogPosts } from '../data/blogPosts';
import BlogCard from '../components/BlogCard';
import { Search, X } from 'lucide-react';

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedTag, setSelectedTag] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  
  const allCategories = [...new Set(blogPosts.map(post => post.category))];
  const allTags = [...new Set(blogPosts.flatMap(post => post.tags))];

  const filteredPosts = useMemo(() => {
    let result = [...blogPosts];
    
    // Sort by date (latest first)
    result.sort((a, b) => new Date(b.date) - new Date(a.date));

    // Filter logic
    if (selectedCategory) {
      result = result.filter(post => post.category === selectedCategory);
    }
    if (selectedTag) {
      result = result.filter(post => post.tags.includes(selectedTag));
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(post => 
        post.title.toLowerCase().includes(q) || 
        post.excerpt.toLowerCase().includes(q)
      );
    }
    
    return result;
  }, [selectedCategory, selectedTag, searchQuery]);

  const clearFilters = () => {
    setSelectedCategory(null);
    setSelectedTag(null);
    setSearchQuery('');
  };

  const hasActiveFilters = selectedCategory || selectedTag || searchQuery;

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-zinc-900 mb-4">FitForge Blog</h1>
        <div className="w-24 h-1 bg-orange-500 mx-auto mb-6"></div>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Expert insights, training tips, nutrition advice, and gym news to fuel your fitness journey.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Main Content Area */}
        <div className="lg:col-span-3 lg:w-3/4 order-2 lg:order-1">
          {hasActiveFilters && (
            <div className="flex items-center justify-between bg-zinc-50 border border-zinc-200 p-4 rounded-xl mb-8">
              <div className="flex items-center gap-2 flex-wrap text-sm text-gray-600">
                <span className="font-medium">Active filters:</span>
                {selectedCategory && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-orange-100 text-orange-800">
                    Category: {selectedCategory}
                  </span>
                )}
                {selectedTag && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-orange-100 text-orange-800">
                    Tag: {selectedTag}
                  </span>
                )}
                {searchQuery && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-orange-100 text-orange-800">
                    Search: "{searchQuery}"
                  </span>
                )}
              </div>
              <button 
                onClick={clearFilters}
                className="text-sm font-medium text-gray-500 hover:text-red-500 transition-colors flex items-center"
              >
                <X className="w-4 h-4 mr-1" /> Clear All
              </button>
            </div>
          )}

          {filteredPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredPosts.map(post => (
                <BlogCard 
                  key={post.id} 
                  post={post} 
                  onCategoryClick={setSelectedCategory}
                  onTagClick={setSelectedTag}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-24 bg-zinc-50 rounded-2xl border border-zinc-100">
              <h3 className="text-2xl font-bold text-zinc-900 mb-2">No posts found</h3>
              <p className="text-gray-600 mb-6">Try adjusting or clearing your filters to see more results.</p>
              <button 
                onClick={clearFilters}
                className="bg-orange-600 hover:bg-orange-500 text-white px-6 py-2 rounded-full font-bold transition-colors"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1 lg:w-1/4 order-1 lg:order-2 space-y-8">
          {/* Search Widget */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-bold text-zinc-900 mb-4 pb-2 border-b border-gray-100">Search</h3>
            <div className="relative">
              <input 
                type="text" 
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
              />
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
            </div>
          </div>

          {/* Categories Widget */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-bold text-zinc-900 mb-4 pb-2 border-b border-gray-100">Categories</h3>
            <ul className="space-y-2">
              {allCategories.map(category => (
                <li key={category}>
                  <button 
                    onClick={() => setSelectedCategory(category === selectedCategory ? null : category)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors flex justify-between items-center ${
                      selectedCategory === category 
                        ? 'bg-orange-50 text-orange-700 font-bold' 
                        : 'text-gray-600 hover:bg-gray-50 hover:text-orange-600'
                    }`}
                  >
                    {category}
                    <span className="bg-gray-100 text-gray-500 py-0.5 px-2 rounded-full text-xs">
                      {blogPosts.filter(p => p.category === category).length}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Tags Widget */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-bold text-zinc-900 mb-4 pb-2 border-b border-gray-100">Popular Tags</h3>
            <div className="flex flex-wrap gap-2">
              {allTags.map(tag => (
                <button 
                  key={tag}
                  onClick={() => setSelectedTag(tag === selectedTag ? null : tag)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    selectedTag === tag 
                      ? 'bg-orange-600 text-white' 
                      : 'bg-gray-100 text-gray-600 hover:bg-orange-100 hover:text-orange-700'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;
