import getProducts from './product.service';
import axios from 'axios';

jest.mock('axios', () => ({
  get: jest.fn()
}));

const mockedAxios = axios;

describe('product.service', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('Retorna produtos com sucesso quando API responde corretamente', async () => {
    const mockProducts = [
      {
        id: 1,
        name: 'RD Station Marketing',
        category: 'Marketing',
        preferences: ['Automação de marketing'],
        features: ['Rastreamento de comportamento do usuário']
      },
      {
        id: 2,
        name: 'RD Station CRM',
        category: 'CRM',
        preferences: ['Personalização de funis de vendas'],
        features: ['Rastreamento de interações com clientes']
      }
    ];

    mockedAxios.get.mockResolvedValue({
      data: mockProducts
    });

    const result = await getProducts();

    expect(mockedAxios.get).toHaveBeenCalledWith('http://localhost:3001/products');
    expect(result).toEqual(mockProducts);
  });

  test('Converte erro de rede para "Erro de conexão"', async () => {
    const networkError = new Error('Network Error');
    mockedAxios.get.mockRejectedValue(networkError);

    await expect(getProducts()).rejects.toThrow('Erro de conexão');
    expect(mockedAxios.get).toHaveBeenCalledWith('http://localhost:3001/products');
  });

  test('Converte erro ECONNREFUSED para "Erro de conexão"', async () => {
    const connectionError = new Error('Connection refused');
    connectionError.code = 'ECONNREFUSED';
    mockedAxios.get.mockRejectedValue(connectionError);

    await expect(getProducts()).rejects.toThrow('Erro de conexão');
  });

  test('Converte erro ENOTFOUND para "Erro de conexão"', async () => {
    const dnsError = new Error('Host not found');
    dnsError.code = 'ENOTFOUND';
    mockedAxios.get.mockRejectedValue(dnsError);

    await expect(getProducts()).rejects.toThrow('Erro de conexão');
  });

  test('Mantém outros tipos de erro sem conversão', async () => {
    const serverError = new Error('Internal Server Error');
    serverError.response = { status: 500 };
    mockedAxios.get.mockRejectedValue(serverError);

    await expect(getProducts()).rejects.toThrow('Internal Server Error');
  });

  test('Lida com erro HTTP 404', async () => {
    const notFoundError = new Error('Not Found');
    notFoundError.response = { status: 404 };
    mockedAxios.get.mockRejectedValue(notFoundError);

    await expect(getProducts()).rejects.toThrow('Not Found');
  });

  test('Lida com erro HTTP 500', async () => {
    const serverError = new Error('Server Error');
    serverError.response = { status: 500 };
    mockedAxios.get.mockRejectedValue(serverError);

    await expect(getProducts()).rejects.toThrow('Server Error');
  });

  test('Lida com resposta vazia da API', async () => {
    mockedAxios.get.mockResolvedValue({
      data: null
    });

    const result = await getProducts();

    expect(result).toBeNull();
  });

  test('Lida com resposta undefined da API', async () => {
    mockedAxios.get.mockResolvedValue({
      data: undefined
    });

    const result = await getProducts();

    expect(result).toBeUndefined();
  });

  test('Lida com array vazio de produtos', async () => {
    mockedAxios.get.mockResolvedValue({
      data: []
    });

    const result = await getProducts();

    expect(result).toEqual([]);
  });

  test('Lida com timeout da requisição', async () => {
    const timeoutError = new Error('timeout of 5000ms exceeded');
    timeoutError.code = 'ECONNABORTED';
    mockedAxios.get.mockRejectedValue(timeoutError);

    await expect(getProducts()).rejects.toThrow('timeout of 5000ms exceeded');
  });

  test('Chama console.error quando há erro', async () => {
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    const networkError = new Error('Network Error');
    mockedAxios.get.mockRejectedValue(networkError);

    try {
      await getProducts();
    } catch (error) {
    }

    expect(consoleSpy).toHaveBeenCalledWith('Erro ao obter os produtos:', networkError);

    consoleSpy.mockRestore();
  });
});