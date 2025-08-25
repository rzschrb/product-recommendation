import recommendationService from './recommendation.service';
import mockProducts from '../mocks/mockProducts';

describe('recommendationService', () => {
  test('Retorna recomendação correta para SingleProduct com base nas preferências selecionadas', () => {
    const formData = {
      selectedPreferences: ['Integração com chatbots'],
      selectedFeatures: ['Chat ao vivo e mensagens automatizadas'],
      selectedRecommendationType: 'SingleProduct',
    };

    const recommendations = recommendationService.getRecommendations(
      formData,
      mockProducts
    );

    expect(recommendations).toHaveLength(1);
    expect(recommendations[0].name).toBe('RD Conversas');
  });

  test('Retorna recomendações corretas para MultipleProducts com base nas preferências selecionadas', () => {
    const formData = {
      selectedPreferences: [
        'Integração fácil com ferramentas de e-mail',
        'Personalização de funis de vendas',
        'Automação de marketing',
      ],
      selectedFeatures: [
        'Rastreamento de interações com clientes',
        'Rastreamento de comportamento do usuário',
      ],
      selectedRecommendationType: 'MultipleProducts',
    };

    const recommendations = recommendationService.getRecommendations(
      formData,
      mockProducts
    );

    expect(recommendations).toHaveLength(2);
    expect(recommendations.map((product) => product.name)).toEqual([
      'RD Station CRM',
      'RD Station Marketing',
    ]);
  });

  test('Retorna apenas um produto para SingleProduct com mais de um produto de match', () => {
    const formData = {
      selectedPreferences: [
        'Integração fácil com ferramentas de e-mail',
        'Automação de marketing',
      ],
      selectedFeatures: [
        'Rastreamento de interações com clientes',
        'Rastreamento de comportamento do usuário',
      ],
      selectedRecommendationType: 'SingleProduct',
    };

    const recommendations = recommendationService.getRecommendations(
      formData,
      mockProducts
    );

    expect(recommendations).toHaveLength(1);
    expect(recommendations[0].name).toBe('RD Station Marketing');
  });

  test('Retorna o último match em caso de empate para SingleProduct', () => {
    const formData = {
      selectedPreferences: ['Automação de marketing', 'Integração com chatbots'],
      selectedRecommendationType: 'SingleProduct',
    };

    const recommendations = recommendationService.getRecommendations(
      formData,
      mockProducts
    );

    expect(recommendations).toHaveLength(1);
    expect(recommendations[0].name).toBe('RD Conversas');
  });

  test('Retorna array vazio quando não há produtos correspondentes', () => {
    const formData = {
      selectedPreferences: ['Preferência inexistente'],
      selectedFeatures: ['Funcionalidade inexistente'],
      selectedRecommendationType: 'MultipleProducts',
    };

    const recommendations = recommendationService.getRecommendations(
      formData,
      mockProducts
    );

    expect(recommendations).toHaveLength(0);
  });

  test('Retorna array vazio quando lista de produtos está vazia', () => {
    const formData = {
      selectedPreferences: ['Automação de marketing'],
      selectedRecommendationType: 'SingleProduct',
    };

    const recommendations = recommendationService.getRecommendations(
      formData,
      []
    );

    expect(recommendations).toHaveLength(0);
  });

  test('Retorna array vazio quando não há preferências nem funcionalidades selecionadas', () => {
    const formData = {
      selectedPreferences: [],
      selectedFeatures: [],
      selectedRecommendationType: 'MultipleProducts',
    };

    const recommendations = recommendationService.getRecommendations(
      formData,
      mockProducts
    );

    expect(recommendations).toHaveLength(0);
  });

  test('Funciona corretamente com formData indefinido', () => {
    const recommendations = recommendationService.getRecommendations(
      undefined,
      mockProducts
    );

    expect(recommendations).toHaveLength(0);
  });

  test('Funciona corretamente com produtos undefined/null', () => {
    const formData = {
      selectedPreferences: ['Automação de marketing'],
      selectedRecommendationType: 'SingleProduct',
    };

    expect(recommendationService.getRecommendations(formData, null)).toHaveLength(0);
    expect(recommendationService.getRecommendations(formData, undefined)).toHaveLength(0);
  });

  test('Lida corretamente com produtos sem propriedades preferences/features', () => {
    const incompleteProducts = [
      {
        id: 1,
        name: 'Produto Incompleto',
        category: 'Teste'
      }
    ];

    const formData = {
      selectedPreferences: ['Qualquer preferência'],
      selectedRecommendationType: 'SingleProduct',
    };

    const recommendations = recommendationService.getRecommendations(
      formData,
      incompleteProducts
    );

    expect(recommendations).toHaveLength(0);
  });

  test('Retorna todos os produtos para MultipleProducts quando todos têm match', () => {
    const formData = {
      selectedPreferences: ['Automação de marketing'],
      selectedRecommendationType: 'MultipleProducts',
    };

    const recommendations = recommendationService.getRecommendations(
      formData,
      mockProducts
    );

    expect(recommendations.length).toBeGreaterThan(0);
    expect(recommendations.every(product => product.normalizedScore > 0)).toBe(true);
  });

  test('Mantém ordenação correta por score em MultipleProducts', () => {
    const formData = {
      selectedPreferences: ['Integração fácil com ferramentas de e-mail', 'Automação de marketing'],
      selectedFeatures: ['Rastreamento de interações com clientes'],
      selectedRecommendationType: 'MultipleProducts',
    };

    const recommendations = recommendationService.getRecommendations(
      formData,
      mockProducts
    );

    for (let i = 0; i < recommendations.length - 1; i++) {
      expect(recommendations[i].normalizedScore).toBeGreaterThanOrEqual(
        recommendations[i + 1].normalizedScore
      );
    }
  });

  test('Preserva todas as propriedades do produto original incluindo URL', () => {
    const formData = {
      selectedPreferences: ['Integração com chatbots'],
      selectedRecommendationType: 'SingleProduct',
    };

    const recommendations = recommendationService.getRecommendations(
      formData,
      mockProducts
    );

    expect(recommendations).toHaveLength(1);

    const recommendation = recommendations[0];
    expect(recommendation.id).toBeDefined();
    expect(recommendation.name).toBeDefined();
    expect(recommendation.category).toBeDefined();
    expect(recommendation.url).toBeDefined();
    expect(recommendation.preferences).toBeDefined();
    expect(recommendation.features).toBeDefined();
    expect(recommendation.normalizedScore).toBeDefined();
    expect(recommendation.originalIndex).toBeDefined();
  });

  test('Funciona corretamente mesmo com produtos sem URL', () => {
    const productsWithoutUrl = [
      {
        id: 1,
        name: 'Produto Sem URL',
        category: 'Teste',
        preferences: ['Teste preferência'],
        features: ['Teste feature']
      }
    ];

    const formData = {
      selectedPreferences: ['Teste preferência'],
      selectedRecommendationType: 'SingleProduct',
    };

    const recommendations = recommendationService.getRecommendations(
      formData,
      productsWithoutUrl
    );

    expect(recommendations).toHaveLength(1);
    expect(recommendations[0].name).toBe('Produto Sem URL');
    expect(recommendations[0].url).toBeUndefined();
  });
});
