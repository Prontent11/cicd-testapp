import request from 'supertest'
import { describe, it, expect } from 'vitest'
import app from './app.js'

describe('GET /start', () => {
  it('should return hello world', async () => {
    const response = await request(app).get('/start')

    expect(response.statusCode).toBe(200)

    expect(response.body).toEqual({
      message: 'hello world',
    })
  })
})