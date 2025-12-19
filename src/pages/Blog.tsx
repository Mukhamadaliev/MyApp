import { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { fetchBlogPosts, BlogPost } from '../data/mockData';
import { FaCalendar, FaUser } from 'react-icons/fa';
import Card from '../components/Card';
import Button from '../components/Button';
import './Blog.css';

function Blog() {
  const { language, t } = useLanguage();
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetchBlogPosts().then((data) => {
      setPosts(data);
      setLoading(false);
    });
  }, []);

  return (
    <div className="blog">
      <div className="container">
        <div className="blog-header">
          <h1 className="page-title">{t('blog.title')}</h1>
          <p className="page-subtitle">{t('blog.subtitle')}</p>
        </div>

        {loading ? (
          <div className="loading">
            <p>{t('blog.loading')}</p>
          </div>
        ) : (
          <div className="blog-grid">
            {posts.map((post) => (
              <Card key={post.id} className="blog-card">
                <h3 className="blog-title">{post.title[language]}</h3>
                <div className="blog-meta">
                  <span className="meta-item">
                    <FaCalendar />
                    {post.date}
                  </span>
                  <span className="meta-item">
                    <FaUser />
                    {post.author}
                  </span>
                </div>
                <p className="blog-excerpt">{post.excerpt[language]}</p>
                <Button variant="outline">{t('blog.readMore')}</Button>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Blog;
