import React from 'react';

const blogPosts = [
  {
    title: 'Understanding GST Reconciliation: A Practical Guide',
    category: 'GST',
    image: '/images/blog-gst.jpg',
    status: 'Coming Soon'
  },
  {
    title: 'Key Changes in Income Tax for AY 2025-26',
    category: 'Income Tax',
    image: '/images/blog-tax.jpg',
    status: 'Coming Soon'
  },
  {
    title: 'Ind AS vs AS: What Every CFO Should Know',
    category: 'Accounting Standards',
    image: '/images/blog-accounting.jpg',
    status: 'Coming Soon'
  }
];

const Blog: React.FC = () => {
  return (
    <section className="blog" id="blog" aria-label="Blog section">
      <div className="container">
        <p className="section-label fade-in">Insights</p>
        <h2 className="section-heading fade-in">Articles & Thoughts</h2>
        
        <p className="blog-intro fade-in">
          Coming soon — stay tuned for articles on taxation, audit best practices, and financial compliance in India.
        </p>
        
        <div className="blog-grid">
          {blogPosts.map((post, index) => (
            <article key={index} className="blog-card fade-in">
              <div className="blog-image">
                <img src={post.image} alt={post.title} loading="lazy" />
              </div>
              <div className="blog-content">
                <span className="blog-category">{post.category}</span>
                <h3 className="blog-title">{post.title}</h3>
                <span className="blog-badge">{post.status}</span>
                <a href="#" className="blog-link" tabIndex={-1}>Read More →</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
