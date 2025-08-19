import axios from 'axios'
import React, { useState } from 'react'
import { useLocation } from 'react-router-dom'

const Mpesapayment = () => {
  const { cart } = useLocation().state || { cart: [] }

  // calculate total price
  const totalAmount = cart.reduce((sum, item) => sum + (item.product_cost * item.quantity), 0)

  // states
  const [phone, setPhone] = useState('')
  const [loading, setLoading] = useState('')
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    setLoading('Please wait...')
    try {
      const formdata = new FormData()
      formdata.append('amount', totalAmount.toString())
      formdata.append('phone', phone)

      const response = await axios.post('https://Patrick101.pythonanywhere.com/api/mpesa_payment', formdata)
      setLoading('')
      setSuccess(response.data.message)
    } catch (err) {
      setLoading('')
      setError(err.message)
    }
  }

  const imagepath = "https://Patrick101.pythonanywhere.com/static/images/"

  return (
    <div className="container py-4">
      <h1 className="mb-4 text-center">Make Payment - Lipa Na Mpesa</h1>
      <h2 className='text-warning text-center'>{loading}</h2>
      <h2 className="text-success text-center">{success}</h2>
      <h2 className="text-danger text-center">{error}</h2>

      <form className="row justify-content-center" onSubmit={submit}>
        <div className="col-md-8 card shadow-lg p-4 border-0 rounded-4">

          {/* Cart Items */}
          {cart.map((item) => (
            <div
              key={item.id}
              className="card mb-3 shadow-sm border-0 rounded-3"
              style={{ overflow: 'hidden' }}
            >
              <div className="row g-0 align-items-center">
                {/* Image */}
                <div className="col-md-4">
                  <img
                    src={imagepath + item.product_photo}
                    alt={item.product_name}
                    className="img-fluid rounded-start"
                    style={{ height: '140px', objectFit: 'cover', width: '100%' }}
                  />
                </div>

                {/* Details */}
                <div className="col-md-8">
                  <div className="card-body">
                    <h5 className="card-title mb-1">{item.product_name}</h5>
                    <p className="card-text text-muted small">{item.product_description}</p>
                    <p className="card-text mb-0">
                      <strong>Ksh {item.product_cost}</strong> × {item.quantity}
                    </p>
                    <p className="card-text text-success fw-bold">
                      Subtotal: Ksh {item.product_cost * item.quantity}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Total */}
          <div className="d-flex justify-content-between align-items-center border-top pt-3">
            <h4>Total Amount:</h4>
            <h4 className="text-primary">Ksh {totalAmount}</h4>
          </div>

          {/* Payment Input */}
          <div className="mt-4">
            <input
              type="number"
              placeholder="Enter Phone (2547********)"
              className="form-control mb-3"
              onChange={(e) => setPhone(e.target.value)}
              required
            />
            <input
              type="submit"
              value={`Pay Ksh ${totalAmount}`}
              className="btn btn-success w-100 btn-lg rounded-pill shadow-sm"
            />
          </div>
        </div>
      </form>
    </div>
  )
}

export default Mpesapayment
