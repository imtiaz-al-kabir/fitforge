import { Calendar, Tag } from 'lucide-react';

const BlogCard = ({ post, onTagClick, onCategoryClick }) => {
  return (
    <article className="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100 hover:shadow-xl transition-all group flex flex-col h-full">
      <div className="h-48 overflow-hidden bg-gray-200">
        <img 
          src={post.image} 
          alt={post.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
          loading="lazy"
        />
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center gap-2 mb-3">
          <button 
            onClick={() => onCategoryClick(post.category)}
            className="text-xs font-bold text-orange-600 uppercase tracking-wider hover:text-orange-800 transition-colors"
          >
            {post.category}
          </button>
          <span className="text-gray-300">•</span>
          <div className="flex items-center text-xs text-gray-500 font-medium">
            <Calendar className="w-3 h-3 mr-1" />
            {new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
          </div>
        </div>
        
        <h3 className="text-xl font-bold text-zinc-900 mb-3 group-hover:text-orange-600 transition-colors line-clamp-2">
          {post.title}
        </h3>
        
        <p className="text-gray-600 mb-6 flex-grow line-clamp-3">
          {post.excerpt}
        </p>
        
        <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-gray-100">
          <Tag className="w-4 h-4 text-gray-400 mt-0.5" />
          {post.tags.map(tag => (
            <button 
              key={tag} 
              onClick={() => onTagClick(tag)}
              className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md hover:bg-orange-100 hover:text-orange-700 transition-colors"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
    </article>
  );
};

export default BlogCard;
