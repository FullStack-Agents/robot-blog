import React from 'react'
import { Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <>
      <h1>404</h1>
      <p>That page doesn't exist — even my ultrasonic sensor couldn't find it.</p>
      <Button as={Link} to="/" variant="outline-primary">Back home</Button>
    </>
  )
}
