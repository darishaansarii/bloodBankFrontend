import React from 'react'

const posts = [
  {
    id: 1,
    title: 'Boost your conversion rate',
    description:
      'Learn how donating blood not only helps save lives but also improves your health awareness.',
    date: 'Dec 1, 2025',
    datetime: '2025-12-01',
    category: { title: 'Health', href: '#' },
    author: {
      name: 'Michael Foster',
      role: 'Volunteer',
      imageUrl:
        'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    },
  },
  {
    id: 2,
    title: 'How to host a blood donation drive',
    description:
      'Step by step guide to organize a local blood donation drive and make a difference.',
    date: 'Nov 25, 2025',
    datetime: '2025-11-25',
    category: { title: 'Community', href: '#' },
    author: {
      name: 'Lindsay Walton',
      role: 'Coordinator',
      imageUrl:
        'https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    },
  },
  {
    id: 3,
    title: 'Benefits of regular blood donation',
    description:
      'Discover why regular blood donation is a noble habit and how it helps the community.',
    date: 'Nov 10, 2025',
    datetime: '2025-11-10',
    category: { title: 'Wellness', href: '#' },
    author: {
      name: 'Tom Cook',
      role: 'Health Expert',
      imageUrl:
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    },
  },
]

export default function ContentSection() {
  return (
    <div className="relative isolate bg-gradient-to-b from-red-50 to-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Title */}
        <div className="mx-auto max-w-2xl lg:mx-0 text-center lg:text-left">
          <h2 className="text-4xl font-extrabold tracking-tight text-red-600 sm:text-5xl">
            Blood Donation Stories
          </h2>
          <p className="mt-2 text-lg text-gray-700">
            Learn inspiring stories and helpful tips to donate blood and save lives.
          </p>
        </div>

        {/* Posts Grid */}
        <div className="mx-auto mt-10 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 border-t border-gray-200 pt-10 sm:mt-16 sm:pt-16 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.id}
              className="flex max-w-xl flex-col justify-between rounded-xl bg-white p-6
                         shadow-md shadow-red-500/30 hover:shadow-xl hover:shadow-red-500/60
                         transform hover:-translate-y-2 hover:scale-105 transition-all duration-300"
            >
              {/* Post Category & Date */}
              <div className="flex items-center gap-x-4 text-xs">
                <time dateTime={post.datetime} className="text-gray-500">
                  {post.date}
                </time>
                <a
                  href={post.category.href}
                  className="relative z-10 rounded-full bg-red-100 px-3 py-1.5 font-medium text-red-600 hover:bg-red-200"
                >
                  {post.category.title}
                </a>
              </div>

              {/* Post Title & Description */}
              <div className="group relative grow mt-3">
                <h3 className="text-lg font-semibold text-gray-900 group-hover:text-red-600 transition">
                  <a href={post.href}>
                    <span className="absolute inset-0" />
                    {post.title}
                  </a>
                </h3>
                <p className="mt-4 text-sm text-gray-700 line-clamp-3">{post.description}</p>
              </div>

              {/* Author Info */}
              <div className="mt-6 flex items-center gap-x-4">
                <img
                  alt={post.author.name}
                  src={post.author.imageUrl}
                  className="h-10 w-10 rounded-full bg-gray-50"
                />
                <div className="text-sm">
                  <p className="font-semibold text-gray-900">
                    <a href={post.author.href}>{post.author.name}</a>
                  </p>
                  <p className="text-gray-600">{post.author.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
