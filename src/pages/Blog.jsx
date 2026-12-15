import React from 'react'
import { posts } from 'virtual:blog-posts'
import PostCard from '../components/PostCard'

export default function Blog() {
  return (
    <>
      <h1>Blog</h1>
      <p className="text-secondary">All posts, newest first.</p>
      {posts.map((post) => (
        <PostCard key={post.slug} post={post} />
      ))}
    </>
  )
}
