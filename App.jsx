import React, { useState } from 'react'
import Navbar from './Navbar'
import HeroSection from './HeroSection'
import OrderForm from './OrderForm'
import PortfolioPage from './PortfolioPage'
import ServicesPage from './ServicesPage'
import CustomCursor from './CustomCursor'

function App() {
    const [currentPage, setCurrentPage] = useState('home')
    const [selectedPackage, setSelectedPackage] = useState('')

    const navigate = (page) => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
        setCurrentPage(page)
    }

    const handleSelectPackage = (pkgName) => {
        setSelectedPackage(pkgName)
        navigate('order')
    }

    return (
        <div className="App">
            {/* Custom cursor — global, persists across all pages */}
            <CustomCursor />
            <Navbar currentPage={currentPage} navigate={navigate} />

            <div key={currentPage} className="page-transition">
                {currentPage === 'home' && (
                    <HeroSection
                        onStart={() => navigate('order')}
                        onPortfolio={() => navigate('portfolio')}
                    />
                )}
                {currentPage === 'order' && (
                    <OrderForm
                        onBack={() => navigate('home')}
                        selectedPackage={selectedPackage}
                    />
                )}
                {currentPage === 'portfolio' && (
                    <PortfolioPage onBack={() => navigate('home')} />
                )}
                {currentPage === 'services' && (
                    <ServicesPage
                        onSelectPackage={handleSelectPackage}
                        onBack={() => navigate('home')}
                    />
                )}
            </div>
        </div>
    )
}

export default App
