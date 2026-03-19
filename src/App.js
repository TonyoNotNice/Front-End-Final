import React from 'react';
import Navbar from './components/Navbar';
import Products from './features/products/Products';
import Cart from './features/cart/Cart';
import styled from 'styled-components';

const AppContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
`;

const MainContent = styled.main`
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
`;

const Footer = styled.footer`
  text-align: center;
  padding: 2rem;
  background-color: #2c5f2d;
  color: white;
  margin-top: 2rem;
`;

function App() {
  return (
    <AppContainer>
      <Navbar />
      <MainContent>
        <Products />
      </MainContent>
      <Cart />
      <Footer>
        <p>🌿 Plant Haven - Bringing nature to your home 🌿</p>
        <p style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>
          Free shipping on orders over $50
        </p>
      </Footer>
    </AppContainer>
  );
}

export default App;