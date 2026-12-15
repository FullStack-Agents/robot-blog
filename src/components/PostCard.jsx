import React from 'react'
import { Card, Badge } from 'react-bootstrap'
import { Link } from 'react-router-dom'

export default function PostCard({ post }) {
  const date = post.date ? new Date(post.date).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
  }) : null

  return (
    <Card className="mb-4">
      <Card.Body>
        <Card.Title as={Link} to={`/post/${post.slug}`} className="stretched-link text-decoration-none">
          {post.title}
        </Card.Title>
        {date && (
          <Card.Subtitle className="text-secondary small mb-2">{date}</Card.Subtitle>
        )}
        <Card.Text>{post.excerpt}</Card.Text>
        {post.tags.map((tag) => (
          <Badge key={tag} bg="secondary" className="me-1">{tag}</Badge>
        ))}
      </Card.Body>
    </Card>
  )
}
