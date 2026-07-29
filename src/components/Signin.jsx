import { Link , useNavigate } from 'react-router-dom'
import React, {useState} from 'react'
import axios from 'axios'
const Signincomponent = () => {
  let navigate = useNavigate()
  // initialize the two states 
  const [email, setEmail] = useState('Joedoe@gmail.com')
  const [password, setPassword] = useState('1234')
  // come up with 3 states of posting data 
  const [loading , setLoading] = useState('')
  const [success , setSuccess] = useState('')
  const [error , setError] = useState('')

  // Function to sign in 
  const submit = async (e) =>{
    e.preventDefault ()
    setLoading('Please wait.....')
    try {
      // create an envelope to carry your data 
      // the envelope name is formdata 
      const formdata = new FormData()
      formdata.append('email',email)
      formdata.append('password',password)

      const response = await axios.post('https://Patrick101.pythonanywhere.com/api/signin',formdata)

      setLoading('')
      setSuccess(response.data.message)
      // save user to the local storage 
      if (response.data.user){
        localStorage.setItem("user", JSON.stringify(response.data.user))

        // redirect the user to the home page 
       navigate('/')
      }

    } catch (error) {
      setLoading('')
      setError(error.message)
    }
  }
    return(
        <div>
          
            
            <form action="" className="row justify-content-center mt-4" onSubmit={submit}>
                <div className="col-md-6 card shadow p-4">
                <h1 className='text-center'>Sign in</h1>
                {/* bind the variables  */}
               <h2 className='text-warning'> {loading}</h2>
               <h2 className="text-success">{success}</h2>
               <h2 className="text-danger">{error}</h2>
                <input type="email" placeholder="Email" class ='form-control' onChange ={(e)=> setEmail (e.target.value)} required/><br />
                <input type="password" placeholder="password" class ='form-control'onChange ={(e)=> setPassword (e.target.value)} required /><br />
                <input type="submit" value={`Sign In`} className="btn btn-primary w-100%"/><br />
                <Link to='/signup'>Dont have an account? Click to Signup</Link>
                </div>
            </form>

        </div>
    )
}
export default Signincomponent
