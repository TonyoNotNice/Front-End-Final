import React from 'react';
import { useDispatch } from 'react-redux';
import styled from 'styled-components';
import { FaPlus, FaMinus, FaTrash } from 'react-icons/fa';
import { incrementQuantity, decrementQuantity, removeFromCart } from '../../features/cart/cartSlice';

const ItemContainer = styled.div`
  display: flex;
  gap: 1rem;
  padding: 1rem;
  border-bottom: 1px solid #eee;
  position: relative;
  
  &:last-child {
    border-bottom: none;
  }
`;

const ItemImage = styled.img`
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 8px;
`;

const ItemDetails = styled.div`
  flex: 1;
`;

const ItemName = styled.h4`
  font-size: 1rem;
  margin-bottom: 0.3rem;
  color: #333;
`;

const ItemPrice = styled.div`
  font-weight: bold;
  color: #2c5f2d;
  margin-bottom: 0.5rem;
`;

const QuantityControls = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const QuantityButton = styled.button`
  background-color: #f0f0f0;
  border: none;
  width: 28px;
  height: 28px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 0.2s ease;
  
  &:hover {
    background-color: #e0e0e0;
  }
  
  svg {
    font-size: 0.8rem;
    color: #333;
  }
`;

const Quantity = styled.span`
  font-size: 1rem;
  min-width: 30px;
  text-align: center;
`;

const ItemTotal = styled.div`
  font-weight: bold;
  color: #2c5f2d;
  margin-left: auto;
  align-self: center;
`;

const RemoveButton = styled.button`
  background: none;
  border: none;
  color: #ff6b6b;
  cursor: pointer;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  gap: 0.3rem;
  margin-top: 0.3rem;
  
  &:hover {
    color: #ff4757;
  }
`;

const CartItem = ({ item }) => {
  const dispatch = useDispatch();

  return (
    <ItemContainer>
      <ItemImage src={item.image} alt={item.name} />
      <ItemDetails>
        <ItemName>{item.name}</ItemName>
        <ItemPrice>${item.price.toFixed(2)} each</ItemPrice>
        <QuantityControls>
          <QuantityButton onClick={() => dispatch(decrementQuantity(item.id))}>
            <FaMinus />
          </QuantityButton>
          <Quantity>{item.quantity}</Quantity>
          <QuantityButton onClick={() => dispatch(incrementQuantity(item.id))}>
            <FaPlus />
          </QuantityButton>
        </QuantityControls>
        <RemoveButton onClick={() => dispatch(removeFromCart(item.id))}>
          <FaTrash /> Remove
        </RemoveButton>
      </ItemDetails>
      <ItemTotal>${(item.price * item.quantity).toFixed(2)}</ItemTotal>
    </ItemContainer>
  );
};

export default CartItem;