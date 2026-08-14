import { useState } from 'react'
import './App.css'
import { Route,BrowserRouter as Router, Routes} from 'react-router-dom'
import NotAuthorised from './components/NotAuthorised'
import NotFound from './components/NotFound'
import SignUp from './components/SignUp'
import Login from './components/Login'

import {AuthProvider} from './components/context/AuthContext'
import ProtectedRoute from './components/context/ProtectedRoute'

import CollectOrders from './components/deliverer/CollectOrders'
// import AddOrders from './components/deliverer/AddOrders'
import DelivererDashboard from './components/deliverer/DelivererDashboard'
import DelivererLayout from './components/deliverer/DelivererLayout'

import CustomerLayout from './components/customer/CustomerLayout'
import CustomerDashboard from './components/customer/CustomerDashboard'
import Gallery from './components/customer/Gallery'
import Order from './components/customer/Order'
import Contact from './components/customer/Contact'
import Cart from './components/customer/Cart'
import Favorite from './components/customer/Favorite'
import Payment from './components/customer/Payment'

import AdminLayout from './components/admin/AdminLayout'
import AdminDashboard from './components/admin/AdminDashboard'
import AssignOrders from './components/admin/AssignOrders'
import CreateDeliverer from './components/admin/CreateDeliverer'
import CreateProduct from './components/admin/CreateProduct'
import ViewOrders from './components/admin/ViewOrders'
import ViewPayments from './components/admin/ViewPayments'
import PayDeliverer from './components/admin/PayDeliverer'
import LandingPage from './components/LandingPage'
import LandingGallery from './components/LandingGallery'
import SeeOrders from './components/customer/SeeOrders'


function App() {
  const [count, setCount] = useState(0)

  return (
    <Router>
      <AuthProvider>
        <Routes>
          {/* Deliverer routes */}
          <Route path='/deliverer-dashboard' element={
            <ProtectedRoute allowedRoles={["DELIVERER"]}>
              <DelivererLayout/>
            </ProtectedRoute>
          }>
              <Route path='' element={<DelivererDashboard/>}/>
              <Route path='collect-orders' element={<CollectOrders/>}/>
              {/* <Route path='/orders/orders' element = {<AddOrders/>}/> */}
          </Route>

          {/* Customer routes */}
          <Route path='/customer-dashboard' element={
            <ProtectedRoute allowedRoles={["CUSTOMER"]}>
              <CustomerLayout/>
            </ProtectedRoute>
          }>
            <Route path='' element={<CustomerDashboard/>}/>
            <Route path='gallery' element={<Gallery/>}/>
            <Route path='order' element={<Order/>}/>
            <Route path='contact' element={<Contact/>}/>
            <Route path='cart' element={<Cart/>}/>
            <Route path='favorite' element={<Favorite/>}/>
            <Route path='payment' element={<Payment/>}/>
            <Route path='see-orders' element={<SeeOrders/>}/>
          </Route>

          {/* Admin Routes */}
          <Route path='/admin-dashboard' element={
            <ProtectedRoute allowedRoles={["ADMIN"]}>
              <AdminLayout/>
            </ProtectedRoute>
          }>
            <Route path='' element = {<AdminDashboard/>}/>
            <Route path='assign-order' element={<AssignOrders/>}/>
            <Route path='create-deliverer' element={<CreateDeliverer/>}/>
            <Route path='create-product' element={<CreateProduct/>}/>
            <Route path='view-orders' element={<ViewOrders/>}/>
            <Route path='view-payments' element={<ViewPayments/>}/>
            <Route path='pay-deliverer' element={<PayDeliverer/>}/>
          </Route>
          
          <Route path='' element={<LandingPage/>}/>
          <Route path='/landing-gallery' element={<LandingGallery/>}/>
          <Route path='/login' element={<Login/>}/>
          <Route path='/not-authorised' element={<NotAuthorised/>}/>
          <Route path='/signup' element={<SignUp/>}/>
          <Route path='*' element={<NotFound/>}/>

        </Routes>
      </AuthProvider>
    </Router>
  )
}

export default App
