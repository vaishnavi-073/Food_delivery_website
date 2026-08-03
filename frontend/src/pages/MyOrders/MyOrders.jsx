import React, { useContext, useEffect, useState } from 'react'
import './MyOrders.css'
import { StoreContext } from './../../components/context/StoreContext';
import axios from 'axios';
import { assets } from './../../assets/assets';

const MyOrders = () => {

const {url, token} = useContext(StoreContext);
const [data, setData] = useState([]);
const [activeTab, setActiveTab] = useState('active');

const fetchOrders = async () =>{
    const response = await axios.post(url+'/api/order/userorders',{},{headers:{token}})
    setData(response.data?.data || []);
}

useEffect(()=>{
    if(token){
        fetchOrders();
    }
},[token])

const activeOrders = data.filter(order => order.status !== "Delivered");
const historyOrders = data.filter(order => order.status === "Delivered");

const ordersToDisplay = activeTab === 'active' ? activeOrders : historyOrders;

  return (
    <div className='my-orders'>
        <div className="orders-header" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px'}}>
            <h2>My Orders</h2>
            <div className="order-tabs" style={{display: 'flex', gap: '10px'}}>
                <button onClick={() => setActiveTab('active')} className={activeTab === 'active' ? 'active-tab' : ''} style={{padding: '5px 15px', cursor: 'pointer', backgroundColor: activeTab === 'active' ? '#ff4d4d' : '#f0f0f0', color: activeTab === 'active' ? 'white' : 'black', border: 'none', borderRadius: '5px'}}>Active Orders</button>
                <button onClick={() => setActiveTab('history')} className={activeTab === 'history' ? 'active-tab' : ''} style={{padding: '5px 15px', cursor: 'pointer', backgroundColor: activeTab === 'history' ? '#ff4d4d' : '#f0f0f0', color: activeTab === 'history' ? 'white' : 'black', border: 'none', borderRadius: '5px'}}>Order History</button>
            </div>
        </div>
        <div className="container">
            {ordersToDisplay.length === 0 ? <p>No orders found.</p> : ordersToDisplay.map((order, index)=>{
                    return (
                        <div key={index} className="my-orders-card">
                            <div className="my-orders-order">
                                <img src={assets.parcel_icon} alt="" />
                                <div>
                                    <p>{order?.items?.map((item, index)=>{
                                        if(index === order.items.length-1){
                                            return item.name+" x "+item.quantity
                                        }else{
                                            return item.name+" x "+item.quantity + ", "
                                        }
                                    })}</p>
                                </div>
                                <p>₹{order.amount}</p>
                                <p>Items: {order.items.length}</p>
                                <p><span>&#x25cf;</span><b>{order.status}</b></p>
                                <button onClick={fetchOrders}>{order.status === "Delivered" ? "View Details" : "Track Order"}</button>
                            </div>
                            
                            {order.status !== "Delivered" && (
                                <div style={{
                                    backgroundColor: '#fffcfc', 
                                    padding: '12px 25px', 
                                    display: 'flex', 
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    borderTop: '1px solid #ffe1e1',
                                    color: '#555'
                                }}>
                                    <div style={{display: 'flex', alignItems: 'center', gap: '15px'}}>
                                        <div style={{width: '38px', height: '38px', borderRadius: '50%', backgroundColor: 'tomato', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '18px', boxShadow: '0 2px 6px rgba(255,99,71,0.4)'}}>
                                            🛵
                                        </div>
                                        <div>
                                            <p style={{margin: 0, fontSize: '12px', color: '#888', textTransform: 'uppercase', letterSpacing: '0.5px'}}>Delivery Partner</p>
                                            <p style={{margin: 0, fontWeight: 600, color: '#333', fontSize: '15px'}}>{order.deliveryBoyName || "Rahul Sharma (+91 9876543210)"}</p>
                                        </div>
                                    </div>
                                    <div style={{display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: 'white', padding: '8px 18px', borderRadius: '30px', border: '1px solid #ffe1e1', boxShadow: '0 2px 8px rgba(0,0,0,0.03)'}}>
                                        <div className="pulsing-dot" style={{width: '10px', height: '10px', backgroundColor: 'tomato', borderRadius: '50%'}}></div>
                                        <p style={{margin: 0, fontWeight: 600, color: 'tomato', fontSize: '14px'}}>Arriving in {order.deliveryTime || "30-45 mins"}</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    )
            })}
        </div>
    </div>
  )
}

export default MyOrders