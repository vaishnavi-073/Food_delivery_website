import React, { useContext, useEffect, useState } from 'react'
import './PlaceOrder.css'
import { StoreContext } from '../../components/context/StoreContext';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const PlaceOrder = () => {
  const {getTotalCartAmount, token, food_list, cartItems, url} = useContext(StoreContext);

  const [data, setData] = useState({
    firstName:"",
    lastName:"",
    email:"",
    street:"",
    city:"",
    state:"",
    zipcode:"",
    country:"",
    phone:""
  });

  const [paymentMethod, setPaymentMethod] = useState("online");

  const onChangeHandler = (event) =>{
    const name = event.target.name;
    const value = event.target.value;
    setData(data =>({...data,[name]:value}))
  }

  const placeOrder = async (event) =>{
    event.preventDefault();
    let orderItems = [];
    food_list.map((item, index)=>{
      if(cartItems[item._id]>0){
        let itemInfo = item;
        itemInfo["quantity"] = cartItems[item._id];
        orderItems.push(itemInfo);
      }
    })
    let orderData = {
      address:data,
      items:orderItems,
      amount:getTotalCartAmount()+40,
    }

    if(paymentMethod === "cod") {
        let response = await axios.post(url+'/api/order/placecod', orderData,{headers:{token}})
        if(response.data.success){
          navigate("/myorders");
        }
        else{
          alert('Error placing COD order')
        }
    } else {
        let response = await axios.post(url+'/api/order/place', orderData,{headers:{token}})
        if(response.data.success){
          const { order } = response.data;
          
          const options = {
              key: "rzp_test_Sg89F52nRcODco",
              amount: order.amount,
              currency: "INR",
              name: "Food Delivery App",
              description: "Test Transaction",
              order_id: order.id,
              handler: async function (res){
                  // Verify the payment on backend
                  const verifyUrl = `${url}/api/order/verifyrazorpay`;
                  const verifyRes = await axios.post(verifyUrl, {
                      orderId: order.receipt, 
                      razorpay_payment_id: res.razorpay_payment_id,
                      razorpay_order_id: res.razorpay_order_id,
                      razorpay_signature: res.razorpay_signature
                  }, {headers:{token}});
                  
                  if(verifyRes.data.success) {
                      navigate(`/verify?success=true&orderId=${order.receipt}`);
                  } else {
                      navigate(`/verify?success=false&orderId=${order.receipt}`);
                  }
              },
              prefill: {
                  name: data.firstName + " " + data.lastName,
                  email: data.email,
                  contact: data.phone
              },
              theme: {
                  color: "#ff4d4d"
              }
          };
          
          const rzp1 = new window.Razorpay(options);
          rzp1.on('payment.failed', function (response){
                  alert(response.error.description);
                  navigate(`/verify?success=false&orderId=${order.receipt}`);
          });
          rzp1.open();

        }
        else{
          alert('Error with Razorpay order creation')
        }
    }
  }

  const navigate = useNavigate();

  useEffect(()=>{
    if(!token){
      navigate('/cart')
    }else if(getTotalCartAmount()===0){
      navigate('/cart')
    }
    
    // Dynamically load Razorpay script
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
  },[token])

  return (
    <form onSubmit={placeOrder} className='place-order'>
      <div className="place-order-left">
        <p className="title">Delivery Information</p>
        <div className="multi-fields">
          <input required name='firstName' onChange={onChangeHandler} value={data.firstName} type="text" placeholder='First Name'/>
          <input required name='lastName' onChange={onChangeHandler} value={data.lastName} type="text" placeholder='Last Name'/>
        </div>
        <input required name='email' onChange={onChangeHandler} value={data.email} type="email" placeholder='Email address'/>
        <input required name='street' onChange={onChangeHandler} value={data.street} type="text" placeholder='Street'/>
        <div className="multi-fields">
          <input required name='city' onChange={onChangeHandler} value={data.city}  type="text" placeholder='City'/>
          <input required name='state' onChange={onChangeHandler} value={data.state} type="text" placeholder='State'/>
        </div>
        <div className="multi-fields">
          <input required name='zipcode' onChange={onChangeHandler} value={data.zipcode} type="text" placeholder='Zip code'/>
          <input required name='country' onChange={onChangeHandler} value={data.country} type="text" placeholder='Country'/>
        </div>
        <input required name='phone' onChange={onChangeHandler} value={data.phone} type="text" placeholder='Phone' />
      </div>
      <div className="place-order-left">
      <div className="cart-total">
          <h2>Cart Total</h2>
          <div>
          <div className="cart-total-detail">
              <p>Subtotal</p>
              <p>₹{getTotalCartAmount()}</p>
            </div>
            <hr />
            <div className="cart-total-detail">
              <p>Delivery Fee</p>
              <p>₹{getTotalCartAmount()===0?0:40}</p>
            </div>
            <hr />
            <div className="cart-total-detail">
              <b>Total</b>
              <b>₹{getTotalCartAmount()===0?0:getTotalCartAmount()+40}</b>
            </div> 
          </div>

          <div className="payment-method" style={{marginTop: '30px'}}>
              <h2>Payment Method</h2>
              <div className="payment-method-options" style={{display: 'flex', gap: '20px', margin: '20px 0'}}>
                  <div onClick={() => setPaymentMethod('online')} style={{display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer'}}>
                      <div className={`radio-dot ${paymentMethod === 'online' ? 'active' : ''}`} style={{width: '15px', height: '15px', borderRadius: '50%', border: '2px solid tomato', backgroundColor: paymentMethod === 'online' ? 'tomato' : 'transparent'}}></div>
                      <p style={{margin: 0, fontWeight: 500, color: '#555'}}>Razorpay (Online)</p>
                  </div>
                  <div onClick={() => setPaymentMethod('cod')} style={{display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer'}}>
                      <div className={`radio-dot ${paymentMethod === 'cod' ? 'active' : ''}`} style={{width: '15px', height: '15px', borderRadius: '50%', border: '2px solid tomato', backgroundColor: paymentMethod === 'cod' ? 'tomato' : 'transparent'}}></div>
                      <p style={{margin: 0, fontWeight: 500, color: '#555'}}>Cash on Delivery</p>
                  </div>
              </div>
          </div>

          <button type='submit'>{paymentMethod === 'cod' ? 'PLACE ORDER' : 'PROCEED TO PAYMENT'}</button>
        </div>
      </div>
    </form>
  )
}

export default PlaceOrder