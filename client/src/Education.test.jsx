import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import Education from './Education'
import { apiRequest } from './api'

vi.mock('./api', () => ({ apiRequest: vi.fn() }))

const sample = [
  {
    _id: '1',
    title: 'Artificial Intelligence Diploma',
    firstname: 'Haritha',
    lastname: 'Pothamsetty',
    completion: '2027-04-30T00:00:00.000Z',
    description: 'Data and AI coursework'
  }
]

describe('Education component', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('lists qualifications for visitors without admin controls', async () => {
    apiRequest.mockResolvedValueOnce(sample)
    render(<Education user={null} />)

    expect(
      await screen.findByRole('heading', { name: 'Artificial Intelligence Diploma' })
    ).toBeInTheDocument()
    expect(screen.getByText('2027-04-30')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Edit' })).not.toBeInTheDocument()
  })

  it('shows the form and Edit/Delete buttons for admins', async () => {
    apiRequest.mockResolvedValueOnce(sample)
    render(<Education user={{ role: 'admin' }} />)

    expect(
      await screen.findByRole('button', { name: 'Edit' })
    ).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Delete' })).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Add Education' })
    ).toBeInTheDocument()
  })

  it('shows an empty-state message when there are no records', async () => {
    apiRequest.mockResolvedValueOnce([])
    render(<Education user={null} />)

    expect(
      await screen.findByText('No education records have been added yet.')
    ).toBeInTheDocument()
  })
})
