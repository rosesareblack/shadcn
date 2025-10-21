import Link from 'next/link'
import { ArrowRight, BookOpen, ChevronRight, Clock, FileText, Search } from 'lucide-react'

import { Button } from '@/components/ui/button'

// Sample blog posts data
const featuredPost = {
  id: 1,
  title: 'Building Modern Web Applications with Next.js 15',
  excerpt:
    'Discover the latest features and best practices for creating lightning-fast, SEO-optimized web applications using Next.js 15 and React 19.',
  author: 'Sarah Johnson',
  date: '2025-10-20',
  readTime: '8 min read',
  category: 'Web Development',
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
  },
  {
    id: 5,
    title: 'Understanding Server Components in React',
    excerpt: 'A comprehensive guide to server components and how they change the React mental model.',
    author: 'Jordan Lee',
    date: '2025-10-10',
    readTime: '11 min read',
    category: 'React',
    slug: 'understanding-server-components'
  },
  {
    id: 6,
    title: 'CSS Grid and Flexbox: A Complete Guide',
    excerpt: 'Master modern CSS layout techniques with practical examples and best practices.',
    author: 'Taylor Smith',
    date: '2025-10-08',
    readTime: '14 min read',
    category: 'CSS',
    slug: 'css-grid-flexbox-guide'
  },
  {
    id: 7,
    title: 'Building Accessible Web Applications',
    excerpt: 'Learn how to create inclusive web experiences that work for everyone.',
    author: 'Morgan Davis',
    date: '2025-10-05',
    readTime: '9 min read',
    category: 'Accessibility',
    slug: 'building-accessible-web-apps'
  }
]

const categories = [
  { name: 'Web Development', count: 24, slug: 'web-development' },
  { name: 'TypeScript', count: 18, slug: 'typescript' },
  { name: 'Design Systems', count: 12, slug: 'design-systems' },
  { name: 'Performance', count: 15, slug: 'performance' },
  { name: 'React', count: 21, slug: 'react' },
  { name: 'CSS', count: 16, slug: 'css' },
  { name: 'Accessibility', count: 14, slug: 'accessibility' },
  { name: 'Best Practices', count: 28, slug: 'best-practices' }
]

export default function BlogHomePage() {
  return (
    <div className='mx-auto w-full max-w-[1400px]'>
      {/* Breadcrumb Navigation - Apple Developer style */}
      <nav className='mb-8 flex items-center gap-2 text-sm text-muted-foreground'>
        <Link href='/' className='transition-colors hover:text-foreground'>
          Home
        </Link>
        <ChevronRight className='size-4' />
        <span className='text-foreground'>Blog</span>
      </nav>

      {/* Header Section - Clean and minimal */}
      <header className='mb-16'>
        <h1 className='mb-4 text-5xl font-semibold tracking-tight md:text-6xl'>Documentation & Articles</h1>
        <p className='mb-8 max-w-3xl text-xl text-muted-foreground'>
          Technical articles, guides, and best practices for modern web development.
        </p>

        {/* Search Bar - VS Code style */}
        <div className='relative max-w-2xl'>
          <Search className='absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground' />
          <input
            type='text'
            placeholder='Search documentation...'
            className='h-12 w-full rounded-lg border bg-background pl-12 pr-4 text-base outline-none transition-all placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20'
          />
        </div>
      </header>

      {/* Quick Links / Categories - VS Code sidebar style */}
      <section className='mb-16'>
        <h2 className='mb-6 text-sm font-semibold uppercase tracking-wider text-muted-foreground'>Browse by Topic</h2>
        <div className='grid gap-3 sm:grid-cols-2 lg:grid-cols-4'>
          {categories.map((category) => (
            <a
              key={category.slug}
              href={`#${category.slug}`}
              className='group flex items-center justify-between rounded-lg border bg-card p-4 transition-all hover:border-primary hover:shadow-sm'
            >
              <div>
                <div className='font-medium transition-colors group-hover:text-primary'>{category.name}</div>
                <div className='text-sm text-muted-foreground'>{category.count} articles</div>
              </div>
              <ChevronRight className='size-4 text-muted-foreground opacity-0 transition-all group-hover:opacity-100' />
            </a>
          ))}
        </div>
      </section>

      {/* Featured Article - Apple Developer clean style */}
      <section className='mb-20'>
        <div className='mb-6 flex items-center gap-3'>
          <div className='flex size-10 items-center justify-center rounded-lg bg-primary/10'>
            <BookOpen className='size-5 text-primary' />
          </div>
          <div>
            <h2 className='text-2xl font-semibold'>Featured Article</h2>
            <p className='text-sm text-muted-foreground'>Recommended reading</p>
          </div>
        </div>

        <article className='group overflow-hidden rounded-xl border bg-card transition-all hover:shadow-lg'>
          <div className='p-8 md:p-10'>
            <div className='mb-4 flex items-center gap-2 text-sm'>
              <span className='rounded-md bg-primary/10 px-2.5 py-1 font-medium text-primary'>
                {featuredPost.category}
              </span>
              <span className='text-muted-foreground'>·</span>
              <span className='text-muted-foreground'>{featuredPost.readTime}</span>
            </div>

            <h3 className='mb-4 text-3xl font-semibold leading-tight transition-colors group-hover:text-primary md:text-4xl'>
              {featuredPost.title}
            </h3>

            <p className='mb-6 max-w-3xl text-lg leading-relaxed text-muted-foreground'>{featuredPost.excerpt}</p>

            <div className='flex items-center justify-between'>
              <div className='flex items-center gap-4 text-sm text-muted-foreground'>
                <span>{featuredPost.author}</span>
                <span>·</span>
                <time dateTime={featuredPost.date}>
                  {new Date(featuredPost.date).toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric'
                  })}
                </time>
              </div>

              <Button variant='ghost' className='group/btn gap-1 text-primary'>
                Read article
                <ArrowRight className='size-4 transition-transform group-hover/btn:translate-x-0.5' />
              </Button>
            </div>
          </div>
        </article>
      </section>

      {/* Recent Articles - Clean list style */}
      <section className='mb-20'>
        <div className='mb-8 flex items-center justify-between'>
          <div>
            <h2 className='text-2xl font-semibold'>Recent Articles</h2>
            <p className='mt-1 text-sm text-muted-foreground'>Latest technical content</p>
          </div>
          <Button variant='outline' size='sm'>
            View all
            <ChevronRight className='ml-1 size-4' />
          </Button>
        </div>

        <div className='space-y-3'>
          {recentPosts.map((post) => (
            <article
              key={post.id}
              className='group rounded-lg border bg-card transition-all hover:border-primary hover:shadow-md'
            >
              <a href={`#${post.slug}`} className='block p-6'>
                <div className='flex items-start justify-between gap-6'>
                  <div className='flex-1'>
                    <div className='mb-2 flex items-center gap-2 text-sm'>
                      <span className='rounded bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground'>
                        {post.category}
                      </span>
                      <span className='text-muted-foreground'>·</span>
                      <div className='flex items-center gap-1 text-muted-foreground'>
                        <Clock className='size-3.5' />
                        {post.readTime}
                      </div>
                    </div>

                    <h3 className='mb-2 text-lg font-semibold leading-snug transition-colors group-hover:text-primary'>
                      {post.title}
                    </h3>

                    <p className='mb-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground'>{post.excerpt}</p>

                    <div className='flex items-center gap-3 text-sm text-muted-foreground'>
                      <span>{post.author}</span>
                      <span>·</span>
                      <time dateTime={post.date}>
                        {new Date(post.date).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </time>
                    </div>
                  </div>

                  <div className='flex items-center'>
                    <ChevronRight className='size-5 text-muted-foreground transition-all group-hover:translate-x-1 group-hover:text-primary' />
                  </div>
                </div>
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* Documentation-style CTA */}
      <section className='mb-16'>
        <div className='rounded-xl border bg-muted/30 p-10 text-center'>
          <div className='mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-primary/10'>
            <FileText className='size-7 text-primary' />
          </div>
          <h2 className='mb-3 text-2xl font-semibold'>Looking for something specific?</h2>
          <p className='mx-auto mb-6 max-w-xl text-muted-foreground'>
            Can&apos;t find what you&apos;re looking for? Try our advanced search or browse our complete documentation.
          </p>
          <div className='flex flex-wrap items-center justify-center gap-3'>
            <Button size='lg' className='gap-2'>
              <Search className='size-4' />
              Advanced Search
            </Button>
            <Button size='lg' variant='outline' className='gap-2'>
              <BookOpen className='size-4' />
              View All Documentation
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
