import React, { useState } from 'react';
import Checkbox from '../../shared/Checkbox';

function Preferences({
  preferences,
  selectedPreferences = [],
  onPreferenceChange,
}) {
  const [currentPreferences, setCurrentPreferences] = useState(selectedPreferences)

  const handlePreferenceChange = (preference) => {
    const updatedPreferences = currentPreferences.includes(preference)
      ? currentPreferences.filter((pref) => pref !== preference)
      : [...currentPreferences, preference];

    setCurrentPreferences(updatedPreferences);
    onPreferenceChange(updatedPreferences);
  };

  return (
    <div>
      <div className="mb-4">
        <h3 className="text-lg font-medium text-gray-900 mb-1 flex items-center" style={{color: '#002233'}}>
          <svg className="w-5 h-5 mr-2" style={{color: '#00ADE2'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
          Suas Preferências
        </h3>
        <p className="text-sm text-gray-600 mb-4">
          Selecione as características mais importantes para seu negócio
        </p>
      </div>

      <div className="space-y-2">
        {preferences.map((preference, index) => (
          <div key={index} className="group">
            <Checkbox
              value={preference}
              checked={currentPreferences.includes(preference)}
              onChange={() => handlePreferenceChange(preference)}
              className="group-hover:opacity-75 transition-colors"
              style={{color: '#00ADE2'}}
            >
              {preference}
            </Checkbox>
          </div>
        ))}
      </div>

      {currentPreferences.length > 0 && (
        <div className="mt-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
          <p className="text-sm font-medium" style={{color: '#002233'}}>
            {currentPreferences.length} preferência{currentPreferences.length !== 1 ? 's' : ''} selecionada{currentPreferences.length !== 1 ? 's' : ''}
          </p>
        </div>
      )}
    </div>
  );
}

export default Preferences;
