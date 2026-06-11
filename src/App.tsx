import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { QueryClientProvider, QueryClient } from '@tanstack/react-query'
import Layout from '@/components/Layout'
import HomePage from '@/pages/HomePage'
import RankPage from '@/pages/RankPage'
import RosterPage from '@/pages/RosterPage'
import CertificateDetailPage from '@/pages/CertificateDetailPage'
import NotFoundPage from '@/pages/NotFoundPage'
import './App.css'

const queryClient = new QueryClient()

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/rank" element={<RankPage />} />
            <Route path="/roster" element={<RosterPage />} />
            <Route path="/certificate/:id" element={<CertificateDetailPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  )
}

export default App
