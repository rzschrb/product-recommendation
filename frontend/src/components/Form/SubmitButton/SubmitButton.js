import React from 'react';

function SubmitButton({ text, disabled = false }) {
  return (
    <button 
      type="submit" 
      disabled={disabled}
      className={`w-full flex items-center justify-center px-6 py-3 text-base font-medium rounded-lg transition-colors duration-200 ${
        disabled 
          ? 'bg-gray-300 text-gray-600 cursor-not-allowed' 
          : 'text-white hover:opacity-90'
      }`}
      style={{
        backgroundColor: disabled ? undefined : '#00ADE2'
      }}
    >
      {disabled && (
        <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-gray-600" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      )}
      {!disabled && (
        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )}
      {text}
    </button>
  );
}

export default SubmitButton;
