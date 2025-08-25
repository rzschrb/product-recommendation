import React from 'react';

function RecommendationList({ recommendations }) {
  if (recommendations.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-6">
          <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
        </div>
        <h3 className="text-lg font-medium mb-2" style={{color: '#002233'}}>
          Aguardando suas preferências
        </h3>
        <p className="text-gray-600 mb-1">
          Configure suas necessidades no formulário ao lado.
        </p>
        <p className="text-sm text-gray-500">
          Nosso sistema analisará e sugerirá os melhores produtos para você.
        </p>
      </div>
    );
  }

  const getCategoryIcon = (category) => {
    const iconStyle = {color: '#00ADE2'};

    switch (category.toLowerCase()) {
      case 'vendas':
        return (
          <svg className="w-5 h-5" style={iconStyle} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
        );
      case 'marketing':
        return (
          <svg className="w-5 h-5" style={iconStyle} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
          </svg>
        );
      case 'omnichannel':
        return (
          <svg className="w-5 h-5" style={iconStyle} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        );
      default:
        return (
          <svg className="w-5 h-5" style={iconStyle} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
        );
    }
  };

  return (
    <div className="space-y-4">
      {recommendations.map((recommendation, index) => (
        <div
          key={recommendation.id || index}
          className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-sm transition-shadow duration-200"
        >
          {/* Rank */}
          {recommendations.length > 1 && (
            <div className="flex justify-between items-start mb-4">
              <div></div>
              <div className="text-white text-xs font-medium px-2 py-1 rounded-full" style={{backgroundColor: '#00ADE2'}}>
                #{index + 1}
              </div>
            </div>
          )}

          {/* Product Header */}
          <div className="flex items-center space-x-3 mb-4">
            <div className="flex-shrink-0 p-2 bg-gray-50 rounded-lg">
              {getCategoryIcon(recommendation.category)}
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-medium mb-1" style={{color: '#002233'}}>
                {recommendation.name}
              </h3>
              <p className="text-sm text-gray-600">
                {recommendation.category}
              </p>
            </div>
          </div>

          {/* Score */}
          {recommendation.normalizedScore && (
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Compatibilidade</span>
                <span className="text-sm font-medium" style={{color: '#002233'}}>
                  {Math.round(recommendation.normalizedScore * 100)}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="h-2 rounded-full transition-all duration-500"
                  style={{
                    backgroundColor: '#00ADE2',
                    width: `${Math.round(recommendation.normalizedScore * 100)}%`
                  }}
                ></div>
              </div>
            </div>
          )}

          {/* know more Button */}
          <div className="pt-4 border-t border-gray-100">
            <a
              href={recommendation.url || '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white rounded-lg transition-opacity duration-200 hover:opacity-90"
              style={{backgroundColor: '#00ADE2'}}
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              Saiba mais sobre este produto
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}

export default RecommendationList;
