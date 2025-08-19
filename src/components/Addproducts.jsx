import React , {useState} from 'react'
import axios from 'axios'
import Footer from './Footer'

const Addproducts = () => {
  // Initialize the four states 

  const [product_name , setProductname] = useState('')
  const[product_description , setproductDescription]= useState('')
  const[product_cost , setproductCost] = useState('')
  const[product_photo, setProductphoto]=useState('')

  // 3 states for posting data 
  const[loading, setLoading]= useState('')
  const[success, setSuccess] = useState('')
  const[error, setError]= useState('')

  // function to post data 
  const submit = async(e)=>{
    e.preventDefault()
    setLoading('Please wait as we upload your data')
    try {
      // create an envelope to carry your data 
      const formdata =new FormData()
      formdata.append('product_name',product_name)
      formdata.append('product_description',product_description)
      formdata.append('product_cost',product_cost)
      formdata.append('product_photo',product_photo)

      const response = await axios.post('https://Patrick101.pythonanywhere.com/api/addproduct',formdata)
      setLoading('')
      setSuccess(response.data.message)
      
    } catch (error) {
      setLoading('')
      setError(error.message)
    }
  }
  return (
    <div> 
        
        <div className="row justify-content-center mt-4" >
          <form action="" className="col-md-6 card shadow p-4" onSubmit={submit} >
          <h1>Add products</h1>
          {/* bind the three states  */}
          <h2 className='text-warning'> {loading}</h2>
               <h2 className="text-success">{success}</h2>
               <h2 className="text-danger">{error}</h2>
            <label htmlFor="">Product Name</label>
            <input type="text" className='form-control' placeholder='Enter Product Name' onChange={(e) =>setProductname(e.target.value)} required/><br />
            <label htmlFor=""> Product Description</label>
            <textarea name="" id="" cols="" rows="" className='form-control' placeholder='Describe Your Product' onChange={(e) =>setproductDescription(e.target.value)} required></textarea><br />
            <label htmlFor="">Product Cost (Ksh)</label>
            <input type="number"className='form-control' placeholder='Enter Product Cost' onChange={(e) =>setproductCost(e.target.value)} required/><br />
            <label htmlFor="">Product Photo</label>
            <input type="file" className='form-control' onChange={(e) =>setProductphoto(e.target.files[0])} required accept='image/*'/><br />
            <input type="submit" class='btn btn-primary w-100%' value={`Add Product`}/>

          </form>
        </div>
        
    </div>
  
  )
}

export default Addproducts