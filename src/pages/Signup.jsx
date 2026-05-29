import { useState } from 'react'
import api from '../services/api'

function Signup() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  })
  const [message, setMessage] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const response = await api.post('/signup', formData)
      setMessage(' Signup successful.')
      // Clear form
      setFormData({ username: '', email: '', password: '' })
    } catch (error) {
      setMessage('❌ Signup failed: ' + (error.response?.data?.error || 'Something went wrong'))
    }
  }

  return (
    <div className="auth-form">
      <h2>Sign Up</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Username</label>
          <input 
            type="text" 
            name="username" 
            value={formData.username}
            onChange={handleChange}
            required 
          />
        </div>
        
        <div className="form-group">
          <label>Email</label>
          <input 
            type="email" 
            name="email" 
            value={formData.email}
            onChange={handleChange}
            required 
          />
        </div>
        
        <div className="form-group">
          <label>Password</label>
          <input 
            type="password" 
            name="password" 
            value={formData.password}
            onChange={handleChange}
            required 
          />
        </div>

        <button type="submit" className="btn btn-primary" style={{width: '100%', padding: '12px'}}>
          Create Account
        </button>
      </form>

      {message && <p style={{textAlign: 'center', marginTop: '15px'}}>{message}</p>}
      
      <p style={{textAlign: 'center', marginTop: '20px'}}>
        Already have an account? <a href="/">Login</a>
      </p>
    </div>
  )
}

export default Signup