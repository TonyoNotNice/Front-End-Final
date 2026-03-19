import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { FaShoppingCart, FaLeaf } from 'react-icons/fa';
import styled from 'styled-components';
import { toggleCart } from '../../features/cart/cartSlice';
import { selectCartItemCount } from '../../features/cart/cartSlice';

const NavbarContainer = styled.nav`
  background-color: #2c5f2d;
  color: white;
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
`;

const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.5rem;
  font-weight: bold;
  
  svg {
    font-size: 2rem;
  }
`;

const CartIcon = styled.div`
  position: relative;
  cursor: pointer;
  padding: 0.5rem;
  
  svg {
    font-size: 1.8rem;
  }
  
  &:hover {
    opacity: 0.8;
  }
`;

const CartBadge = styled.span`
  position: absolute;
  top: -5px;
  right: -5px;
  background-color: #ff6b6b;
  color: white;
  border-radius: 50%;
  width: 22px;
  height: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
  font-weight: bold;
`;

const Navbar = () => {
  const dispatch = useDispatch();
  const itemCount = useSelector(selectCartItemCount);

  return (
    <NavbarContainer>
      <Logo>
        <FaLeaf />
        <span>Plant Haven</span>
      </Logo>
      <CartIcon onClick={() => dispatch(toggleCart())}>
        <FaShoppingCart />
        {itemCount > 0 && <CartBadge>{itemCount}</CartBadge>}
      </CartIcon>
    </NavbarContainer>
  );
};

export default Navbar;