import { ArrowRight, Calendar, Clock, User, TrendingUp, Sparkles, BookOpen } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

// Sample blog posts data
const featuredPost = {
  id: 1,
  title: 'Building Modern Web Applications with Next.js 15',
  excerpt: 'Discover the latest features and best practices for creating lightning-fast, SEO-optimized web applications using Next.js 15 and React 19.',
  author: 'Sarah Johnson',
  date: '2025-10-20',
  readTime: '8 min read',
  category: 'Web Development',
  image: '/api/placeholder/1200/600',
  slug: 'building-modern-web-apps-nextjs-15'
}

const recentPosts = [
  {
    id: 2,
    title: 'Mastering TypeScript: Advanced Patterns and Techniques',
    excerpt: 'Deep dive into advanced TypeScript patterns that will make your code more maintainable and type-safe.',
    author: 'Alex Chen',
    date: '2025-10-18',
    readTime: '12 min read',
    category: 'TypeScript',
    slug: 'mastering-typescript-patterns'
  },
  {
    id: 3,
    title: 'The Art of Component Design Systems',
    excerpt: 'Learn how to create scalable, reusable component libraries that stand the test of time.',
    author: 'Emily Rodriguez',
    date: '2025-10-15',
    readTime: '10 min read',
    category: 'Design Systems',
    slug: 'component-design-systems'
  },
  {
    id: 4,
    title: 'Performance Optimization Strategies for React Apps',
    excerpt: 'Practical techniques to make your React applications faster and more responsive.',
    author: 'Michael Park',
    date: '2025-10-12',
    readTime: '15 min read',
    category: 'Performance',
    slug: 'react-performance-optimization'
  }
]

const categories = [
  { name: 'Web Development', count: 24, icon: '🌐' },
  { name: 'TypeScript', count: 18, icon: '📘' },
  { name: 'Design Systems', count: 12, icon: '🎨' },
  { name: 'Performance', count: 15, icon: '⚡' },
  { name: 'Best Practices', count: 21, icon: '✨' },
  { name: 'Tutorials', count: 30, icon: '📚' }
]

export default function BlogHomePage() {
  return (
    <div className='mx-auto w-full max-w-7xl'>
      {/* Hero Section */}
      <section className='relative mb-16 overflow-hidden rounded-3xl bg-gradient-to-br from-primary/10 via-accent/5 to-secondary/10 px-8 py-20 md:px-16 md:py-28'>
        <div className='relative z-10'>
          <div className='mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary'>
            <Sparkles className='size-4' />
            Welcome to Our Blog
          </div>
          <h1 className='mb-6 text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl'>
            Insights, Stories & 
            <span className='bg-gradient-to-r from-primary to-chart-1 bg-clip-text text-transparent'> Ideas</span>
          </h1>
          <p className='mb-8 max-w-2xl text-lg text-muted-foreground md:text-xl'>
            Explore our collection of articles on web development, design, and technology. 
            Stay updated with the latest trends and best practices.
          </p>
          <div className='flex flex-wrap gap-4'>
            <Button size='lg' className='group'>
              Start Reading
              <ArrowRight className='ml-2 size-4 transition-transform group-hover:translate-x-1' />
            </Button>
            <Button size='lg' variant='outline'>
              <BookOpen className='mr-2 size-4' />
              Browse Topics
            </Button>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className='absolute -right-20 -top-20 size-64 rounded-full bg-primary/20 blur-3xl' />
        <div className='absolute -bottom-20 -left-20 size-64 rounded-full bg-chart-1/20 blur-3xl' />
      </section>

      {/* Featured Post */}
      <section className='mb-16'>
        <div className='mb-8 flex items-center justify-between'>
          <div>
            <h2 className='text-3xl font-bold tracking-tight'>Featured Article</h2>
            <p className='mt-2 text-muted-foreground'>Our top pick for you this week</p>
          </div>
          <TrendingUp className='size-8 text-primary' />
        </div>
        
        <Card className='overflow-hidden transition-all hover:shadow-xl'>
          <div className='grid gap-6 md:grid-cols-2'>
            <div className='relative aspect-video overflow-hidden bg-gradient-to-br from-primary/20 to-chart-1/20 md:aspect-auto'>
              <div className='flex size-full items-center justify-center text-6xl'>
                🚀
              </div>
            </div>
            <div className='flex flex-col justify-between p-6 md:p-8'>
              <div>
                <div className='mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary'>
                  {featuredPost.category}
                </div>
                <h3 className='mb-4 text-2xl font-bold md:text-3xl'>
                  {featuredPost.title}
                </h3>
                <p className='mb-6 text-muted-foreground'>
                  {featuredPost.excerpt}
                </p>
              </div>
              
              <div>
                <div className='mb-6 flex flex-wrap items-center gap-4 text-sm text-muted-foreground'>
                  <div className='flex items-center gap-1.5'>
                    <User className='size-4' />
                    {featuredPost.author}
                  </div>
                  <div className='flex items-center gap-1.5'>
                    <Calendar className='size-4' />
                    {new Date(featuredPost.date).toLocaleDateString('en-US', { 
                      month: 'short', 
                      day: 'numeric', 
                      year: 'numeric' 
                    })}
                  </div>
                  <div className='flex items-center gap-1.5'>
                    <Clock className='size-4' />
                    {featuredPost.readTime}
                  </div>
                </div>
                
                <Button className='group w-full md:w-auto'>
                  Read Full Article
                  <ArrowRight className='ml-2 size-4 transition-transform group-hover:translate-x-1' />
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </section>

      {/* Recent Posts Grid */}
      <section className='mb-16'>
        <div className='mb-8'>
          <h2 className='text-3xl font-bold tracking-tight'>Recent Articles</h2>
          <p className='mt-2 text-muted-foreground'>Fresh content from our writers</p>
        </div>
        
        <div className='grid gap-6 md:grid-cols-2 lg:grid-cols-3'>
          {recentPosts.map((post) => (
            <Card key={post.id} className='group flex flex-col transition-all hover:shadow-xl'>
              <div className='relative aspect-video overflow-hidden rounded-t-xl bg-gradient-to-br from-primary/10 to-chart-2/10'>
                <div className='flex size-full items-center justify-center text-4xl'>
                  {post.id === 2 ? '📘' : post.id === 3 ? '🎨' : '⚡'}
                </div>
              </div>
              
              <CardHeader>
                <div className='mb-2 text-xs font-medium text-primary'>
                  {post.category}
                </div>
                <CardTitle className='line-clamp-2 text-xl transition-colors group-hover:text-primary'>
                  {post.title}
                </CardTitle>
                <CardDescription className='line-clamp-2'>
                  {post.excerpt}
                </CardDescription>
              </CardHeader>
              
              <CardContent className='mt-auto'>
                <div className='mb-4 flex flex-wrap items-center gap-3 text-xs text-muted-foreground'>
                  <div className='flex items-center gap-1'>
                    <User className='size-3' />
                    {post.author}
                  </div>
                  <div className='flex items-center gap-1'>
                    <Clock className='size-3' />
                    {post.readTime}
                  </div>
                </div>
                
                <Button variant='ghost' className='group/btn w-full justify-start p-0 text-primary'>
                  Read More
                  <ArrowRight className='ml-2 size-4 transition-transform group-hover/btn:translate-x-1' />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className='mt-8 text-center'>
          <Button variant='outline' size='lg'>
            View All Articles
            <ArrowRight className='ml-2 size-4' />
          </Button>
        </div>
      </section>

      {/* Categories Section */}
      <section className='mb-16'>
        <div className='mb-8'>
          <h2 className='text-3xl font-bold tracking-tight'>Explore Topics</h2>
          <p className='mt-2 text-muted-foreground'>Browse articles by category</p>
        </div>
        
        <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
          {categories.map((category) => (
            <Card 
              key={category.name} 
              className='group cursor-pointer transition-all hover:border-primary hover:shadow-lg'
            >
              <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-4'>
                <div className='flex items-center gap-3'>
                  <div className='text-3xl'>{category.icon}</div>
                  <div>
                    <CardTitle className='text-base transition-colors group-hover:text-primary'>
                      {category.name}
                    </CardTitle>
                    <CardDescription className='text-xs'>
                      {category.count} articles
                    </CardDescription>
                  </div>
                </div>
                <ArrowRight className='size-5 text-muted-foreground transition-all group-hover:translate-x-1 group-hover:text-primary' />
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className='mb-16'>
        <Card className='relative overflow-hidden bg-gradient-to-br from-primary/10 via-accent/5 to-chart-1/10'>
          <CardHeader className='text-center'>
            <div className='mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-primary/10'>
              <Sparkles className='size-8 text-primary' />
            </div>
            <CardTitle className='text-2xl md:text-3xl'>
              Never Miss an Update
            </CardTitle>
            <CardDescription className='mx-auto max-w-xl text-base'>
              Subscribe to our newsletter and get the latest articles, tutorials, and insights delivered directly to your inbox.
            </CardDescription>
          </CardHeader>
          
          <CardContent className='flex flex-col items-center gap-4 sm:flex-row sm:justify-center'>
            <input
              type='email'
              placeholder='Enter your email'
              className='h-10 w-full max-w-sm rounded-md border border-input bg-background px-4 text-sm outline-none ring-offset-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:w-80'
            />
            <Button size='lg' className='w-full sm:w-auto'>
              Subscribe
              <ArrowRight className='ml-2 size-4' />
            </Button>
          </CardContent>
          
          {/* Decorative elements */}
          <div className='absolute -right-12 -top-12 size-48 rounded-full bg-primary/10 blur-3xl' />
          <div className='absolute -bottom-12 -left-12 size-48 rounded-full bg-chart-1/10 blur-3xl' />
        </Card>
      </section>
    </div>
  )
}
