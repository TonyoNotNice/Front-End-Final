import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import styled from 'styled-components';
import ProductCard from '../../components/ProductCard';
import { 
  selectFilteredProducts, 
  selectCategories, 
  selectSelectedCategory,
  filterByCategory 
} from './productsSlice';

const ProductsContainer = styled.div`
  padding: 2rem 0;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 2rem;
  
  h2 {
    font-size: 2.5rem;
    color: #2c5f2d;
    margin-bottom: 1rem;
  }
  
  p {
    color: #666;
    font-size: 1.1rem;
  }
`;

const CategoryFilter = styled.div`
  display: flex;
  justify-content: center;
  gap: 0.5rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
`;

const CategoryButton = styled.button`
  padding: 0.5rem 1.5rem;
  background-color: ${props => props.active ? '#2c5f2d' : 'white'};
  color: ${props => props.active ? 'white' : '#333'};
  border: 2px solid #2c5f2d;
  border-radius: 25px;
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 500;
  transition: all 0.3s ease;
  
  &:hover {
    background-color: ${props => props.active ? '#1e4b1f' : '#f0f0f0'};
  }
`;

const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 2rem;
  padding: 1rem;
`;

const Products = () => {
  const dispatch = useDispatch();
  const filteredProducts = useSelector(selectFilteredProducts);
  const categories = useSelector(selectCategories);
  const selectedCategory = useSelector(selectSelectedCategory);

  return (
    <ProductsContainer>
      <Header>
        <h2>Our Plant Collection</h2>
        <p>Bring nature home with our beautiful houseplants</p>
      </Header>
      
      <CategoryFilter>
        {categories.map(category => (
          <CategoryButton
            key={category}
            active={selectedCategory === category}
            onClick={() => dispatch(filterByCategory(category))}
          >
            {category}
          </CategoryButton>
        ))}
      </CategoryFilter>

      <ProductGrid>
        {filteredProducts.map(plant => (
          <ProductCard key={plant.id} plant={plant} />
        ))}
      </ProductGrid>
    </ProductsContainer>
  );
};

export default Products;