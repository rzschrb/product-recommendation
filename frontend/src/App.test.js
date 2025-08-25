import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

jest.mock('./components/Form/Form', () => {
  return function MockForm() {
    return <div data-testid="mock-form">Form Component</div>;
  };
});

jest.mock('./components/RecommendationList/RecommendationList', () => {
  return function MockRecommendationList() {
    return <div data-testid="mock-recommendation-list">Recommendation List Component</div>;
  };
});

describe('App', () => {

  test('Renderiza descrição da aplicação', () => {
    render(<App />);

    const description = screen.getByText(/Descubra as soluções ideais para o seu negócio/);
    expect(description).toBeInTheDocument();
  });

  test('Renderiza seção de configuração de preferências', () => {
    render(<App />);

    expect(screen.getByText('Configure suas Preferências')).toBeInTheDocument();
    expect(screen.getByText('Selecione suas necessidades para receber recomendações personalizadas')).toBeInTheDocument();
  });

  test('Renderiza seção de recomendações', () => {
    render(<App />);

    expect(screen.getByText('Suas Recomendações')).toBeInTheDocument();
    expect(screen.getByText('Produtos selecionados especialmente para você')).toBeInTheDocument();
  });

  test('Renderiza componentes Form e RecommendationList', () => {
    render(<App />);

    expect(screen.getByTestId('mock-form')).toBeInTheDocument();
    expect(screen.getByTestId('mock-recommendation-list')).toBeInTheDocument();
  });
});