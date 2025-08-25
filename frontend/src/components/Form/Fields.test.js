import React from 'react';
import { render, screen } from '@testing-library/react';
import { Preferences, Features, RecommendationType } from './Fields';

describe('Form Fields', () => {
  describe('Preferences', () => {
    const mockOnPreferenceChange = jest.fn();
    const mockPreferences = [
      'Automação de marketing',
      'Integração com chatbots',
      'Personalização de funis de vendas'
    ];

    beforeEach(() => {
      jest.clearAllMocks();
    });

    test('Renderiza todas as opções de preferências', () => {
      render(<Preferences preferences={mockPreferences} onPreferenceChange={mockOnPreferenceChange} />);

      mockPreferences.forEach(preference => {
        expect(screen.getByText(preference)).toBeInTheDocument();
      });
    });

    test('Renderiza checkboxes para seleção de preferências', () => {
      render(<Preferences preferences={mockPreferences} onPreferenceChange={mockOnPreferenceChange} />);

      const checkboxes = screen.getAllByRole('checkbox');
      expect(checkboxes).toHaveLength(mockPreferences.length);
    });

    test('Renderiza componente vazio quando não há preferências disponíveis', () => {
      render(<Preferences preferences={[]} onPreferenceChange={mockOnPreferenceChange} />);

      expect(screen.getByText('Suas Preferências')).toBeInTheDocument();
      const checkboxes = screen.queryAllByRole('checkbox');
      expect(checkboxes).toHaveLength(0);
    });
  });

  describe('Features', () => {
    const mockOnFeatureChange = jest.fn();
    const mockFeatures = [
      'Chat ao vivo e mensagens automatizadas',
      'Rastreamento de comportamento do usuário',
      'Rastreamento de interações com clientes'
    ];

    beforeEach(() => {
      jest.clearAllMocks();
    });

    test('Renderiza título das funcionalidades', () => {
      render(<Features features={mockFeatures} onFeatureChange={mockOnFeatureChange} />);

      expect(screen.getByText('Funcionalidades:')).toBeInTheDocument();
    });

    test('Renderiza todas as opções de funcionalidades', () => {
      render(<Features features={mockFeatures} onFeatureChange={mockOnFeatureChange} />);

      mockFeatures.forEach(feature => {
        expect(screen.getByText(feature)).toBeInTheDocument();
      });
    });

    test('Renderiza checkboxes para seleção de funcionalidades', () => {
      render(<Features features={mockFeatures} onFeatureChange={mockOnFeatureChange} />);

      const checkboxes = screen.getAllByRole('checkbox');
      expect(checkboxes).toHaveLength(mockFeatures.length);
    });

    test('Renderiza componente vazio quando não há funcionalidades disponíveis', () => {
      render(<Features features={[]} onFeatureChange={mockOnFeatureChange} />);

      expect(screen.getByText('Funcionalidades:')).toBeInTheDocument();
      const checkboxes = screen.queryAllByRole('checkbox');
      expect(checkboxes).toHaveLength(0);
    });
  });

  describe('RecommendationType', () => {
    const mockOnRecommendationTypeChange = jest.fn();

    beforeEach(() => {
      jest.clearAllMocks();
    });

    test('Renderiza opções de tipo de recomendação', () => {
      render(<RecommendationType onRecommendationTypeChange={mockOnRecommendationTypeChange} />);

      expect(screen.getByText('Tipo de Recomendação:')).toBeInTheDocument();
      expect(screen.getByText('Produto Único')).toBeInTheDocument();
      expect(screen.getByText('Múltiplos Produtos')).toBeInTheDocument();
    });

    test('Renderiza radio buttons para tipo de recomendação', () => {
      render(<RecommendationType onRecommendationTypeChange={mockOnRecommendationTypeChange} />);

      const radioButtons = screen.getAllByRole('radio');
      expect(radioButtons).toHaveLength(2);

      const singleProduct = screen.getByDisplayValue('SingleProduct');
      const multipleProducts = screen.getByDisplayValue('MultipleProducts');

      expect(singleProduct).toBeInTheDocument();
      expect(multipleProducts).toBeInTheDocument();
    });

  });
});