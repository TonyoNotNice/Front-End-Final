import React from 'react';
import { useDispatch } from 'react-redux';
import styled from 'styled-components';
import { FaShoppingCart, FaCheck } from 'react-icons/fa';
import { addToCart } from '../../features/cart/cartSlice';

const Card = styled.div`
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
  }
`;

const ImageContainer = styled.div`
  height: 250px;
  overflow: hidden;
  position: relative;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;
  }
  
  &:hover img {
    transform: scale(1.05);
  }
`;

const OutOfStockBadge = styled.div`
  position: absolute;
  top: 10px;
  right: 10px;
  background-color: rgba(255, 99, 71, 0.9);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: bold;
`;

const Content = styled.div`
  padding: 1.5rem;
`;

const PlantName = styled.h3`
  font-size: 1.2rem;
  margin-bottom: 0.3rem;
  color: #333;
`;

const ScientificName = styled.p`
  font-size: 0.9rem;
  color: #666;
  font-style: italic;
  margin-bottom: 0.5rem;
`;

const Price = styled.div`
  font-size: 1.5rem;
  font-weight: bold;
  color: #2c5f2d;
  margin: 0.5rem 0;
`;

const PlantInfo = styled.div`
  display: flex;
  gap: 0.5rem;
  margin: 0.5rem 0;
  font-size: 0.85rem;
  color: #555;
`;

const InfoTag = styled.span`
  background-color: #f0f0f0;
  padding: 0.3rem 0.6rem;
  border-radius: 15px;
`;

const Description = styled.p`
  font-size: 0.9rem;
  color: #666;
  margin: 0.5rem 0;
  line-height: 1.4;
`;

const AddToCartButton = styled.button`
  width: 100%;
  padding: 0.8rem;
  background-color: ${props => props.disabled ? '#ccc' : '#2c5f2d'};
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: bold;
  cursor: ${props => props.disabled ? 'not-allowed' : 'pointer'};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  transition: background-color 0.3s ease;
  margin-top: 1rem;
  
  &:hover:not(:disabled) {
    background-color: #1e4b1f;
  }
  
  svg {
    font-size: 1.1rem;
  }
`;

const ProductCard = ({ plant }) => {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    if (plant.inStock) {
      dispatch(addToCart({
        id: plant.id,
        name: plant.name,
        price: plant.price,
        image: plant.image
      }));
    }
  };

  return (
    <Card>
      <ImageContainer>
        <img src={plant.image} alt={plant.name} />
        {!plant.inStock && <OutOfStockBadge>Out of Stock</OutOfStockBadge>}
      </ImageContainer>
      <Content>
        <PlantName>{plant.name}</PlantName>
        <ScientificName>{plant.scientificName}</ScientificName>
        <Price>${plant.price.toFixed(2)}</Price>
        <PlantInfo>
          <InfoTag>☀️ {plant.light}</InfoTag>
          <InfoTag>💧 {plant.care}</InfoTag>
          <InfoTag>🌱 {plant.category}</InfoTag>
        </PlantInfo>
        <Description>{plant.description}</Description>
        <AddToCartButton 
          onClick={handleAddToCart} 
          disabled={!plant.inStock}
        >
          <FaShoppingCart />
          {plant.inStock ? 'Add to Cart' : 'Out of Stock'}
        </AddToCartButton>
      </Content>
    </Card>
  );
};

export default ProductCard;