import { useState } from 'react'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import OrdersPage from './pages/OrdersPage'
import PaymentPage from './pages/PaymentPage'

function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<OrdersPage />} />
          <Route path="checkout" element={<PaymentPage />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
