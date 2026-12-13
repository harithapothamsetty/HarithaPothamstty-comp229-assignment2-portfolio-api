import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import Contact from './Contact'
import { apiRequest } from './api'

vi.mock('./api', () => ({ apiRequest: vi.fn() }))

describe('Contact component', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders the heading and form fields', () => {
    render(<Contact user={null} />)

    expect(
      screen.getByRole('heading', { name: 'Contact Me' })
    ).toBeInTheDocument()
    expect(screen.getByLabelText('First Name')).toBeInTheDocument()
    expect(screen.getByLabelText('Last Name')).toBeInTheDocument()
    expect(screen.getByLabelText('Email Address')).toBeInTheDocument()
    expect(screen.getByLabelText('Message')).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Send message' })
    ).toBeInTheDocument()
  })

  it('hides the admin section from visitors', () => {
    render(<Contact user={null} />)

    expect(screen.queryByText('Contact Messages')).not.toBeInTheDocument()
    expect(apiRequest).not.toHaveBeenCalled()
  })

  it('submits the form and shows a success message', async () => {
    apiRequest.mockResolvedValueOnce({ message: 'Your message was sent successfully!' })
    const user = userEvent.setup()
    render(<Contact user={null} />)

    await user.type(screen.getByLabelText('First Name'), 'Haritha')
    await user.type(screen.getByLabelText('Last Name'), 'Pothamsetty')
    await user.type(screen.getByLabelText('Email Address'), 'test@example.com')
    await user.type(screen.getByLabelText('Message'), 'Hello there')
    await user.click(screen.getByRole('button', { name: 'Send message' }))

    await waitFor(() =>
      expect(screen.getByRole('status')).toHaveTextContent(
        'Your message was sent successfully!'
      )
    )
    expect(apiRequest).toHaveBeenCalledWith(
      '/api/contacts',
      expect.objectContaining({
        method: 'POST',
        body: expect.objectContaining({
          firstname: 'Haritha',
          email: 'test@example.com'
        })
      })
    )
    expect(screen.getByLabelText('First Name')).toHaveValue('')
  })

  it('shows an error when the request fails', async () => {
    apiRequest.mockRejectedValueOnce(new Error('Server is down'))
    const user = userEvent.setup()
    render(<Contact user={null} />)

    await user.type(screen.getByLabelText('First Name'), 'Haritha')
    await user.type(screen.getByLabelText('Last Name'), 'P')
    await user.type(screen.getByLabelText('Email Address'), 'a@b.com')
    await user.type(screen.getByLabelText('Message'), 'Hi')
    await user.click(screen.getByRole('button', { name: 'Send message' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('Server is down')
  })
})
