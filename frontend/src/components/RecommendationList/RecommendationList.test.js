import React from 'react';
import { render, screen } from '@testing-library/react';
import RecommendationList from './RecommendationList';

describe('RecommendationList', () => {
  const mockRecommendations = [
    {
      id: 1,
      name: 'RD Station Marketing',
      category: 'Marketing',
      url: 'https://www.rdstation.com/produtos/marketing/',
      normalizedScore: 0.8
    },
    {
      id: 2,
      name: 'RD Station CRM',
      category: 'CRM',
      url: 'https://www.rdstation.com/produtos/crm/',
      normalizedScore: 0.6
    }
  ];

  test('Renderiza estado vazio quando não há recomendações', () => {
    render(<RecommendationList recommendations={[]} />);

    expect(screen.getByText('Aguardando suas preferências')).toBeInTheDocument();
    expect(screen.getByText('Configure suas necessidades no formulário ao lado.')).toBeInTheDocument();
  });

  test('Renderiza lista de recomendações corretamente', () => {
    render(<RecommendationList recommendations={mockRecommendations} />);

    expect(screen.getByText('RD Station Marketing')).toBeInTheDocument();
    expect(screen.getByText('RD Station CRM')).toBeInTheDocument();

    expect(screen.getByText('Marketing')).toBeInTheDocument();
    expect(screen.getByText('CRM')).toBeInTheDocument();
  });

  test('Renderiza links corretamente para produtos com URL', () => {
    render(<RecommendationList recommendations={mockRecommendations} />);

    const links = screen.getAllByText('Saiba mais sobre este produto');
    expect(links).toHaveLength(2);

    expect(screen.getAllByRole('link')[0]).toHaveAttribute('href', 'https://www.rdstation.com/produtos/marketing/');
    expect(screen.getAllByRole('link')[1]).toHaveAttribute('href', 'https://www.rdstation.com/produtos/crm/');
  });

  test('Renderiza link desabilitado para produto sem URL', () => {
    const recommendationWithoutUrl = [{
      id: 1,
      name: 'Produto Teste',
      category: 'Teste',
      normalizedScore: 0.5
      // Sem URL
    }];

    render(<RecommendationList recommendations={recommendationWithoutUrl} />);

    const link = screen.getByRole('link', { name: 'Saiba mais sobre este produto' });
    expect(link).toHaveAttribute('href', '#');
  });

  test('Renderiza scores de compatibilidade quando presentes', () => {
    render(<RecommendationList recommendations={mockRecommendations} />);

    expect(screen.getByText('80%')).toBeInTheDocument();
    expect(screen.getByText('60%')).toBeInTheDocument();
  });

  test('Renderiza badges de ranking quando há múltiplas recomendações', () => {
    render(<RecommendationList recommendations={mockRecommendations} />);

    expect(screen.getByText('#1')).toBeInTheDocument();
    expect(screen.getByText('#2')).toBeInTheDocument();
  });

  test('Não renderiza badge de ranking para uma única recomendação', () => {
    const singleRecommendation = [mockRecommendations[0]];

    render(<RecommendationList recommendations={singleRecommendation} />);

    expect(screen.queryByText('#1')).not.toBeInTheDocument();
  });
});