import React, { useEffect, useState } from 'react'
import { assets } from '../assets/assets'
import { useAppContext } from '../context/AppContext'
import toast from 'react-hot-toast'

// This component is fine outside
const InputFields = ({ type, placeholder, name, handleChange, address }) => (
    <input className='w-full px-2 py-2.5 border border-gray-500/30 rounded outline-none text-gray-500 focus:border-indigo-500 transition'
        type={type}
        placeholder={placeholder}
        name={name}
        onChange={handleChange}
        value={address[name]}
        required
    />
)

// The functional component
const AddAddress = () => {

    const {axios, user, navigate}= useAppContext();

    // 👇 CORRECT LOCATION: useState is now inside the component
    const [address, setAddress] = useState({
        firstName: '',
        lastName: '',
        email: '',
        street: '',
        city: '',
        state: '',
        zipcode: '',
        country: '',
        phone: '',
    })

    // 👇 CORRECT LOCATION: Handler is now inside the component
    const handleChange = (e) => {
        const { name, value } = e.target;
        setAddress((prevAddress) => ({
            ...prevAddress,
            [name]: value,
        }))
    }

    // 👇 CORRECT LOCATION: Handler is now inside the component
    const onSubmitHandler = async (e) => {
        e.preventDefault();
        try {
            const {data} = await axios.post('/api/address/add', {address});
            if (data.success){
                toast.success(data.message);
                navigate("/cart");
            }else{
                toast.error(data.message);
            }
        } catch (error) {
            toast.error("Error adding address");
            
        }
        // Add form submission logic here
    }
    useEffect(() => {
        if (!user) {
            navigate("/cart");
        }
    },[])

    return (
        <div className='mt-16 pb-16'>
            <p className='text-2xl md:text-3xl text gray-500'>Add  Shipping
                <span className='font-semibold text-indigo-500'> Address </span>
            </p>
            <div className='flex flex-col-reverse md:flex-row justify-between mt-10'>
                <div className='flex-1 max-w-md'>
                    <form onSubmit={onSubmitHandler} className='space-y-3 mt-6 text-sm'>
                        <div className='grid grid-cols-2 gap-4'>
                            <InputFields handleChange={handleChange} address={address} name="firstName" type="text" placeholder="First Name" />
                            <InputFields handleChange={handleChange} address={address} name="lastName" type="text" placeholder="Last Name" />
                        </div >

                        <InputFields handleChange={handleChange} address={address} name="email" type="email" placeholder="Email" />
                        <InputFields handleChange={handleChange} address={address} name="street" type="text" placeholder="Street Address" />


                        <div className='grid grid-cols-2 gap-4'>
                            <InputFields handleChange={handleChange} address={address} name="city" type="text" placeholder="City" />
                            <InputFields handleChange={handleChange} address={address} name="state" type="text" placeholder="State" />
                        </div>

                        <div className='grid grid-cols-2 gap-4'>
                            <InputFields handleChange={handleChange} address={address} name="zipcode" type="text" placeholder="Zip Code" />
                            <InputFields handleChange={handleChange} address={address} name="country" type="text" placeholder="Country" />
                        </div>

                        <InputFields handleChange={handleChange} address={address} name="phone" type="text" placeholder="Phone" />

                        <button className='w-full mt-6 bg-indigo-500 text-white py-3 hover:bg-indigo-800-dull transition cursor-pointer uppercase'>
                            Save Address
                        </button>
                    </form>
                </div>
                <img className='md:mr-16 mb-16 md:mt-0' src={assets.add_address_iamge} alt="Add Address" />
            </div>
        </div>
    )
}


export default AddAddress