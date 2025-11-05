import React, {useState} from 'react'
import UserList from'./UsersList'
const RegistrationForm = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  })
  const [users, setUsers] = useState([])
  const handleChange = (event) => {
    const {name, value} = event.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }))
  }
  const handleSubmit = (event) => {
    event.preventDefault();
    console.log(formData)
    if( !formData.username || !formData.password || !formData.email){
      alert("All fields are required!")
      return;
    }
    setUsers((prevData) => ([
      ...prevData, formData
    ]))
    setFormData({
      username: " ",password: " ", email: " "
    })
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <div>
            <label htmlFor="username">Username:</label >
            <input type="text" 
            id="username" 
            name="username" 
            value={formData.username}
            onChange={handleChange}
            placeholder='Enter username' />
        </div>
        <div>
            <label htmlFor="password">Email:</label>
            <input type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder='Enter password' />
        </div>
        <div>
            <label htmlFor="email">Email:</label>
            <input type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder='Enter email' />
        </div>
        <button type="submit">Register</button>

      </form>
        <div>
          <h3>Registerd Users</h3>
          {
            users.length == 0 ? (
              <p>Users Not yet Registered</p>
            ) : (
              <UserList users={users} />
            )
          }
        </div>
    </> 
  )
}

export default RegistrationForm
