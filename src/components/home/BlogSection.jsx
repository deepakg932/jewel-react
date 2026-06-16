import React from 'react';
import { Calendar, User } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

const BlogSection = () => {
  const blogRef = useScrollAnimation();

  const blogs = [
    {
      id: 1,
      title: "How to Choose the Perfect Engagement Ring",
      excerpt: "A comprehensive guide to finding the ring that symbolizes your love...",
      image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&h=400&fit=crop",
      date: "Dec 15, 2024",
      author: "Emma Thompson",
      category: "Guides",
    },
    {
      id: 2,
      title: "The Ultimate Jewelry Care Guide",
      excerpt: "Keep your precious pieces sparkling for generations with these tips...",
      image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&h=400&fit=crop",
      date: "Dec 10, 2024",
      author: "Maria Garcia",
      category: "Care",
    },
    {
      id: 3,
      title: "Trending Gemstones for 2024",
      excerpt: "Discover which gemstones are making waves in the jewelry world...",
      image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=600&h=400&fit=crop",
      date: "Dec 5, 2024",
      author: "James Wilson",
      category: "Trends",
    },
  ];

  return (
    <div ref={blogRef} className="scroll-animate mb-16">
      <div className="text-center mb-8">
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-primary mb-3">Journal & Stories</h2>
        <p className="text-muted-foreground">Insights, guides, and inspiration from our experts</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {blogs.map((blog) => (
          <div key={blog.id} className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
            <div className="overflow-hidden h-48">
              <img src={blog.image} alt={blog.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            </div>
            <div className="p-4">
              <div className="flex items-center gap-3 text-xs text-muted-foreground mb-2">
                <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {blog.date}</span>
                <span className="flex items-center gap-1"><User className="w-3 h-3" /> {blog.author}</span>
              </div>
              <h3 className="font-serif text-lg font-bold text-primary mb-2">{blog.title}</h3>
              <p className="text-muted-foreground text-sm mb-3">{blog.excerpt}</p>
              <a href="#" className="text-accent font-semibold text-sm hover:text-primary transition">Read More →</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlogSection;