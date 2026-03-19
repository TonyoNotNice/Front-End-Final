import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import styled from 'styled-components';
import { FaTimes, FaShoppingCart } from 'react-icons/fa';
import CartItem from '../../components/CartItem';
import { 
  selectCartItems, 
  selectCartTotal, 
  selectCartIsOpen,
  closeCart,
  clearCart 
} from './cartSlice';

const CartOverlay = styled.div`
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: 100%;
  max-width: 450px;
  background-color: white;
  box-shadow: -2px 0 10px rgba(0, 0, 0, 0.1);
  transform: ${props => props.isOpen ? 'translateX(0)' : 'translateX(100%)'};
  transition: transform 0.3s ease-in-out;
  z-index: 1000;
  display: flex;
  flex-direction: column;
`;

const Backdrop = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  opacity: ${props => props.isOpen ? 1 : 0};
  visibility: ${props => props.isOpen ? 'visible' : 'hidden'};
  transition: opacity 0.3s ease-in-out, visibility 0.3s ease-in-out;
  z-index: 999;
`;

const CartHeader = styled.div`
  padding: 1.5rem;
  border-bottom: 1px solid #eee;
  display: flex;
  justify-content: space-between;
  align-items: center;
  
  h2 {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: #333;
  }
  
  svg {
    cursor: pointer;
    font-size: 1.2rem;
    color: #666;
    
    &:hover {
      color: #333;
    }
  }
`;

const CartItems = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 1rem;
`;

const EmptyCart = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: #666;
  
  svg {
    font-size: 4rem;
    margin-bottom: 1rem;
    opacity: 0.5;
  }
  
  p {
    font-size: 1.1rem;
  }
`;

const CartFooter = styled.div`
  padding: 1.5rem;
  border-top: 1px solid #eee;
  background-color: #f9f9f9;
`;

const TotalRow = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.5rem;
  font-size: 1.1rem;
  
  &:last-of-type {
    font-size: 1.3rem;
    font-weight: bold;
    color: #2c5f2d;
    margin-top: 0.5rem;
    padding-top: 0.5rem;
    border-top: 2px dashed #ddd;
  }
`;

const CheckoutButton = styled.button`
  width: 100%;
  padding: 1rem;
  background-color: #2c5f2d;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1.1rem;
  font-weight: bold;
  cursor: pointer;
  transition: background-color 0.3s ease;
  margin-top: 1rem;
  
  &:hover {
    background-color: #1e4b1f;
  }
`;

const ClearCartButton = styled.button`
  width: 100%;
  padding: 0.8rem;
  background-color: white;
  color: #ff6b6b;
  border: 2px solid #ff6b6b;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 0.5rem;
  
  &:hover {
    background-color: #ff6b6b;
    color: white;
  }
`;

const Cart = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);
  const cartTotal = useSelector(selectCartTotal);
  const isOpen = useSelector(selectCartIsOpen);
  
  const subtotal = cartTotal;
  const shipping = cartTotal > 50 ? 0 : 5.99;
  const tax = cartTotal * 0.08; // 8% tax
  const total = subtotal + shipping + tax;

  const handleCheckout = () => {
    alert('Thank you for your purchase! This is a demo checkout.');
    dispatch(clearCart());
    dispatch(closeCart());
  };

  return (
    <>
      <Backdrop isOpen={isOpen} onClick={() => dispatch(closeCart())} />
      <CartOverlay isOpen={isOpen}>
        <CartHeader>
          <h2>
            <FaShoppingCart /> Your Cart ({cartItems.length})
          </h2>
          <FaTimes onClick={() => dispatch(closeCart())} />
        </CartHeader>
        
        <CartItems>
          {cartItems.length === 0 ? (
            <EmptyCart>
              <FaShoppingCart />
              <p>Your cart is empty</p>
            </EmptyCart>
          ) : (
            cartItems.map(item => (
              <CartItem key={item.id} item={item} />
            ))
          )}
        </CartItems>
        
        {cartItems.length > 0 && (
          <CartFooter>
            <TotalRow>
              <span>Subtotal:</span>
              <span>${subtotal.toFixed(2)}</span>
            </TotalRow>
            <TotalRow>
              <span>Shipping:</span>
              <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
            </TotalRow>
            <TotalRow>
              <span>Tax (8%):</span>
              <span>$${tax.toFixed(2)}</span>
            </TotalRow>
            <TotalRow>
              <span>Total:</span>
              <span>${total.toFixed(2)}</span>
            </TotalRow>
            
            <CheckoutButton onClick={handleCheckout}>
              Proceed to Checkout
            </CheckoutButton>
            
            <ClearCartButton onClick={() => dispatch(clearCart())}>
              Clear Cart
            </ClearCartButton>
          </CartFooter>
        )}
      </CartOverlay>
    </>
  );
};

export default Cart;