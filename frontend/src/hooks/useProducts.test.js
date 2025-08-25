import { renderHook, waitFor } from '@testing-library/react';
import useProducts from './useProducts';
import getProducts from '../services/product.service';

jest.mock('../services/product.service', () => ({
  __esModule: true,
  default: jest.fn()
}));

describe('useProducts', () => {
  let originalConsoleError;

  beforeEach(() => {
    jest.clearAllMocks();
    originalConsoleError = console.error;
    console.error = jest.fn();
  });

  afterEach(() => {
    console.error = originalConsoleError;
  });

  test('Carrega produtos com sucesso e retorna dados', async () => {
    const mockProducts = [
      {
        id: 1,
        name: 'Test Product 1',
        preferences: ['Pref A', 'Pref B', 'Pref C'],
        features: ['Feature 1', 'Feature 2', 'Feature 3']
      },
      {
        id: 2,
        name: 'Test Product 2',
        preferences: ['Pref D', 'Pref E'],
        features: ['Feature 4', 'Feature 5']
      }
    ];

    getProducts.mockResolvedValue(mockProducts);

    const { result } = renderHook(() => useProducts());

    expect(result.current.isLoading).toBe(true);
    expect(result.current.error).toBe(null);
    expect(result.current.hasData).toBe(false);

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.error).toBe(null);
    expect(result.current.hasData).toBe(true);
    expect(result.current.products).toEqual(mockProducts);
    expect(result.current.preferences.length).toBeGreaterThan(0);
    expect(result.current.features.length).toBeGreaterThan(0);
  });

  test('Lida com erro de rede quando backend está indisponível', async () => {
    const networkError = new Error('Erro de conexão');
    getProducts.mockRejectedValue(networkError);

    const { result } = renderHook(() => useProducts());

    expect(result.current.isLoading).toBe(true);

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.error).toBe('Erro de conexão');
    expect(result.current.hasData).toBe(false);
    expect(result.current.products).toEqual([]);
    expect(result.current.preferences).toEqual([]);
    expect(result.current.features).toEqual([]);
  });

  test('Lida com array vazio de produtos do backend', async () => {
    getProducts.mockResolvedValue([]);

    const { result } = renderHook(() => useProducts());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.error).toBe('Não foi possível carregar os produtos no momento. Tente novamente em alguns instantes.');
    expect(result.current.hasData).toBe(false);
    expect(result.current.products).toEqual([]);
  });

  test('Lida com resposta null/undefined do backend', async () => {
    getProducts.mockResolvedValue(null);

    const { result } = renderHook(() => useProducts());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.error).toBe('Não foi possível carregar os produtos no momento. Tente novamente em alguns instantes.');
    expect(result.current.hasData).toBe(false);
  });

  test('Lida com produtos sem preferências ou funcionalidades', async () => {
    const mockProducts = [
      {
        id: 1,
        name: 'Test Product 1'
      }
    ];

    getProducts.mockResolvedValue(mockProducts);

    const { result } = renderHook(() => useProducts());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.error).toBe('Não foi possível carregar as opções disponíveis. Tente novamente em alguns instantes.');
    expect(result.current.hasData).toBe(false);
  });

  test('Remove preferências e funcionalidades duplicadas', async () => {
    const mockProducts = [
      {
        id: 1,
        name: 'Test Product 1',
        preferences: ['Duplicate Pref', 'Unique Pref 1'],
        features: ['Duplicate Feature', 'Unique Feature 1']
      },
      {
        id: 2,
        name: 'Test Product 2',
        preferences: ['Duplicate Pref', 'Unique Pref 2'],
        features: ['Duplicate Feature', 'Unique Feature 2']
      }
    ];

    getProducts.mockResolvedValue(mockProducts);

    const { result } = renderHook(() => useProducts());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.preferences.filter(p => p === 'Duplicate Pref')).toHaveLength(1);
    expect(result.current.features.filter(f => f === 'Duplicate Feature')).toHaveLength(1);
  });

  test('Lida com produtos com arrays vazios para preferências e funcionalidades', async () => {
    const mockProducts = [
      {
        id: 1,
        name: 'Test Product 1',
        preferences: [],
        features: []
      }
    ];

    getProducts.mockResolvedValue(mockProducts);

    const { result } = renderHook(() => useProducts());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.error).toBe('Não foi possível carregar as opções disponíveis. Tente novamente em alguns instantes.');
    expect(result.current.hasData).toBe(false);
  });

  test('Retorna hasData como true quando preferências ou funcionalidades existem', async () => {
    const mockProducts = [
      {
        id: 1,
        name: 'Test Product 1',
        preferences: ['Some Preference'],
        features: []
      }
    ];

    getProducts.mockResolvedValue(mockProducts);

    const { result } = renderHook(() => useProducts());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.hasData).toBe(true);
    expect(result.current.error).toBe(null);
  });

  test('Usa mensagem de erro padrão quando erro não possui mensagem', async () => {
    const errorWithoutMessage = new Error();
    errorWithoutMessage.message = '';
    getProducts.mockRejectedValue(errorWithoutMessage);

    const { result } = renderHook(() => useProducts());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.error).toBe('Serviço temporariamente indisponível. Tente novamente em alguns instantes.');
    expect(result.current.hasData).toBe(false);
  });
});