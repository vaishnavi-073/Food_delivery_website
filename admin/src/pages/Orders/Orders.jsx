import React from 'react'
import './Orders.css'
import { useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify';
import { useEffect } from 'react';
import { assets } from './../../../../frontend/src/assets/assets';

const Orders = ({url}) => {

  const [orders, setOrders] = useState([])
  const [activeTab, setActiveTab] = useState('active')

  const fetchAllOrders = async () =>{
    const response = await axios.get(url+"/api/order/list");
    if(response.data.success){
      setOrders(response.data.data);
      console.log(response.data.data);
    }else{
      toast.error("Error")
    }
  }

  const statusHandler = async (event,orderId) =>{
    const response = await axios.post(url+"/api/order/status",{
      orderId,
      status:event.target.value
    })
    if(response.data.success){
      await fetchAllOrders();
    }
  }

  useEffect(()=>{
    fetchAllOrders()
  },[])

  const activeOrders = orders.filter(order => order.status !== "Delivered");
  const historyOrders = orders.filter(order => order.status === "Delivered");

  const ordersToDisplay = activeTab === 'active' ? activeOrders : historyOrders;

  return (
    <div className='order add'>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px'}}>
            <h3>Order Page</h3>
            <div className="order-tabs" style={{display: 'flex', gap: '10px'}}>
                <button onClick={() => setActiveTab('active')} style={{padding: '5px 15px', cursor: 'pointer', backgroundColor: activeTab === 'active' ? '#ff4d4d' : '#f0f0f0', color: activeTab === 'active' ? 'white' : 'black', border: 'none', borderRadius: '5px'}}>Active Orders</button>
                <button onClick={() => setActiveTab('history')} style={{padding: '5px 15px', cursor: 'pointer', backgroundColor: activeTab === 'history' ? '#ff4d4d' : '#f0f0f0', color: activeTab === 'history' ? 'white' : 'black', border: 'none', borderRadius: '5px'}}>Order History</button>
            </div>
        </div>
      <div className="order-list">
        {ordersToDisplay.length === 0 ? <p>No orders found.</p> : ordersToDisplay.map((order, index)=>(
          <div key={index} className="order-item">
            <img src={assets.parcel_icon} alt="" />
            <div>
              <p className="order-item-food">
                {order.items.map((item,index)=>{
                  if(index===order.items.length-1){
                    return item.name + " x " + item.quantity
                  }else{
                    return item.name + " x " + item.quantity + " , "
                  }
                })}
              </p>
              <p className="order-item-name">{order.address.firstName + " "+order.address.lastName}</p>
              <div className="order-item-address">
                <p>{order.address.state + ","}</p>
                <p>{order.address.city+" ,"+ order.address.state+" ,"+order.address.country+" ,"+order.address.zipcode}</p>
              </div>
              <p className='order-item-phone'>{order.address.phone}</p>
            </div>
            <p>Itmes: {order.items.length}</p>
            <p>₹{order.amount}</p>
            <select onChange={(event)=> statusHandler(event,order._id)} value={order.status} >
              <option value="Food Processing">Food Processing</option>
              <option value="Out for delivery">Out for delivery</option>
              <option value="Delivered">Delivered</option>
            </select>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Orders