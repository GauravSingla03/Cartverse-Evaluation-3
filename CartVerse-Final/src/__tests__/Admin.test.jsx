import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Admin from '../pages/Admin'

beforeEach(() => localStorage.clear())

test('adds a product to the admin list', () => {
  render(<MemoryRouter><Admin /></MemoryRouter>)
  fireEvent.change(screen.getByLabelText('Product name'), { target: { value: 'Test Headphones' } })
  fireEvent.change(screen.getByLabelText('Price (₹)'), { target: { value: '1500' } })
  fireEvent.click(screen.getByRole('button', { name: 'Add product' }))
  expect(screen.getByText('Test Headphones')).toBeInTheDocument()
  expect(JSON.parse(localStorage.getItem('cartverse_admin_products'))).toHaveLength(1)
})

test('shows validation when the product name is missing', () => {
  render(<MemoryRouter><Admin /></MemoryRouter>)
  fireEvent.change(screen.getByLabelText('Price (₹)'), { target: { value: '1500' } })
  fireEvent.click(screen.getByRole('button', { name: 'Add product' }))
  expect(screen.getByText('Enter a product name and a valid price.')).toBeInTheDocument()
})
