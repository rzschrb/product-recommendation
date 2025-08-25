import React from 'react';
import { render, screen } from '@testing-library/react';
import Form from './Form';
import useProducts from '../../hooks/useProducts';
import useForm from '../../hooks/useForm';
import useRecommendations from '../../hooks/useRecommendations';

jest.mock('../../hooks/useProducts');
jest.mock('../../hooks/useForm');
jest.mock('../../hooks/useRecommendations');

describe('Form', () => {
  const mockOnRecommendationsUpdate = jest.fn();
  const mockOnLoadingChange = jest.fn();
  const mockOnErrorChange = jest.fn();
  const mockGetRecommendations = jest.fn();
  const mockHandleChange = jest.fn();

  const defaultProps = {
    onRecommendationsUpdate: mockOnRecommendationsUpdate,
    onLoadingChange: mockOnLoadingChange,
    onErrorChange: mockOnErrorChange
  };

  beforeEach(() => {
    jest.clearAllMocks();

    useForm.mockReturnValue({
      formData: {
        selectedPreferences: [],
        selectedFeatures: [],
        selectedRecommendationType: ''
      },
      handleChange: mockHandleChange
    });

    useRecommendations.mockReturnValue({
      getRecommendations: mockGetRecommendations
    });
  });

  test('Mostra estado de loading quando dados estão carregando', () => {
    useProducts.mockReturnValue({
      preferences: [],
      features: [],
      products: [],
      isLoading: true,
      error: null,
      hasData: false
    });

    render(<Form {...defaultProps} />);

    expect(screen.getByText('Carregando opções...')).toBeInTheDocument();
    expect(screen.getByText('Conectando com o servidor')).toBeInTheDocument();
  });

  test('Mostra estado de erro quando há erro no carregamento', () => {
    useProducts.mockReturnValue({
      preferences: [],
      features: [],
      products: [],
      isLoading: false,
      error: 'Erro de conexão',
      hasData: false
    });

    render(<Form {...defaultProps} />);

    expect(screen.getByText('Ops! Algo deu errado')).toBeInTheDocument();
    expect(screen.getByText('Erro de conexão')).toBeInTheDocument();
    expect(screen.getByText('Tentar Novamente')).toBeInTheDocument();
  });

  test('Mostra estado de fallback quando não há dados disponíveis', () => {
    useProducts.mockReturnValue({
      preferences: [],
      features: [],
      products: [],
      isLoading: false,
      error: null,
      hasData: false
    });

    render(<Form {...defaultProps} />);

    expect(screen.getByText('Carregando Opções...')).toBeInTheDocument();
    expect(screen.getByText('Estamos preparando as opções de produtos para você. Isso pode levar alguns instantes.')).toBeInTheDocument();
    expect(screen.getByText('Atualizar')).toBeInTheDocument();
  });

  test('Mostra formulário com botão de submissão quando dados estão disponíveis', () => {
    useProducts.mockReturnValue({
      preferences: ['Automação de marketing'],
      features: ['Chat ao vivo'],
      products: [{ id: 1, name: 'Test Product' }],
      isLoading: false,
      error: null,
      hasData: true
    });

    render(<Form {...defaultProps} />);

    expect(screen.getByText('Obter Recomendação')).toBeInTheDocument();

    const submitButton = screen.getByRole('button', { name: /obter recomendação/i });
    expect(submitButton).toBeInTheDocument();
    expect(submitButton).toHaveAttribute('type', 'submit');
  });
});