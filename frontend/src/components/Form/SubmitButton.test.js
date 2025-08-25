import React from 'react';
import { render, screen } from '@testing-library/react';
import { SubmitButton } from './SubmitButton';

describe('SubmitButton', () => {
  test('Renderiza botão com texto fornecido', () => {
    render(<SubmitButton text="Enviar" />);

    const button = screen.getByRole('button');
    expect(button).toBeInTheDocument();
    expect(button).toHaveTextContent('Enviar');
  });

  test('Renderiza botão com texto personalizado', () => {
    render(<SubmitButton text="Obter Recomendação" />);

    const button = screen.getByText('Obter Recomendação');
    expect(button).toBeInTheDocument();
  });

  test('Botão é habilitado por padrão', () => {
    render(<SubmitButton text="Enviar" />);

    const button = screen.getByRole('button');
    expect(button).not.toBeDisabled();
  });

  test('Botão pode ser desabilitado', () => {
    render(<SubmitButton text="Enviando..." disabled={true} />);

    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
  });

  test('Botão é do tipo submit', () => {
    render(<SubmitButton text="Enviar" />);

    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('type', 'submit');
  });

  test('Aplica classes CSS corretas quando habilitado', () => {
    render(<SubmitButton text="Enviar" />);

    const button = screen.getByRole('button');
    expect(button).toHaveClass('w-full');
    expect(button).toHaveClass('py-3');
    expect(button).toHaveClass('px-6');
    expect(button).toHaveClass('text-white');
    expect(button).toHaveClass('font-medium');
    expect(button).toHaveClass('rounded-lg');
  });

  test('Aplica classes CSS corretas quando desabilitado', () => {
    render(<SubmitButton text="Processando..." disabled={true} />);

    const button = screen.getByRole('button');
    expect(button).toHaveClass('bg-gray-300');
    expect(button).toHaveClass('text-gray-600');
    expect(button).toHaveClass('cursor-not-allowed');
  });
});