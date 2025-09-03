import '@testing-library/jest-dom';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { loginUser } from '../../../api/User';
import LoginForm from '../LoginForm';

jest.mock('../../../api/User', () => ({
  loginUser: jest.fn().mockResolvedValue({
    token: 'mockToken',
    email: 'geiserovakmal@gmail.com',
  }),
}));

const queryClient = new QueryClient();

describe('LoginForm', () => {
  it('Правильная отправка LoginForm', async () => {
    const onClose = jest.fn();
    const onRegister = jest.fn();

    render(
      <QueryClientProvider client={queryClient}>
        <LoginForm isOpen={true} onClose={onClose} onRegister={onRegister} />
      </QueryClientProvider>
    );

    expect(screen.getByPlaceholderText('Электронная почта')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Пароль')).toBeInTheDocument();

    fireEvent.change(screen.getByPlaceholderText('Электронная почта'), {
      target: { value: 'geiserovakmal@gmail.com' },
    });
    fireEvent.change(screen.getByPlaceholderText('Пароль'), {
      target: { value: '11111111' },
    });

    fireEvent.click(screen.getByText('Войти'));

    await waitFor(() => {
      expect(loginUser).toHaveBeenCalledWith({
        email: 'geiserovakmal@gmail.com',
        password: '11111111',
      });
    });

    fireEvent.click(screen.getByAltText('close icon'));
    expect(onClose).toHaveBeenCalled();
  });
});