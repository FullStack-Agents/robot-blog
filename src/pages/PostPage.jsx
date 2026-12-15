import React from 'react'
import { useParams } from 'react-router-dom'
import { posts } from 'virtual:blog-posts'
import MarkdownRenderer from '../components/MarkdownRenderer'
import { Button, Badge } from 'react-bootstrap'
import { Link } from 'react-router-dom'

export default function PostPage() {
  const { slug } = useParams()
  const post = posts.find((p) => p.slug === slug)

  if (!post) {
    return (
      <>
        <h1>Post not found</h1>
        <p>No post with slug <code>{slug}</code>.</p>
        <Button as={Link} to="/blog" variant="primary">Back to blog</Button>
      </>
    )
  }

  const date = post.date ? new Date(post.date).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
  }) : null

  return (
    <>
      <h1>{post.title}</h1>
      {date && <p className="text-secondary">{date}</p>}
      {post.tags.length > 0 && (
        <p>
          {post.tags.map((tag) => (
            <Badge key={tag} bg="secondary" className="me-1">{tag}</Badge>
          ))}
        </p>
      )}
      <MarkdownRenderer>{post.body}</MarkdownRenderer>
      <hr />
      <Button as={Link} to="/blog" variant="outline-primary" size="sm">
        ← All posts
      </Button>
    </>
  )
}
