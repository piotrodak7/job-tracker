// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { render, screen, cleanup, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ApplicationForm } from './ApplicationForm';

afterEach(cleanup);

describe('ApplicationForm', () => {
  it('shows errors and does not call onAdd when fields are empty', async () => {
    const onAdd = vi.fn();
    const user = userEvent.setup();
    render(<ApplicationForm onAdd={onAdd} />);

    await user.click(screen.getByRole('button', { name: 'Add' }));

    expect(await screen.findByText('Company is required')).toBeInTheDocument();
    expect(await screen.findByText('Position is required')).toBeInTheDocument();
    expect(onAdd).not.toHaveBeenCalled();
  });

  it('calls onAdd with form values', async () => {
    const onAdd = vi.fn();
    const user = userEvent.setup();
    render(<ApplicationForm onAdd={onAdd} />);

    await user.type(screen.getByLabelText('Company'), 'Google');
    await user.type(screen.getByLabelText('Position'), 'Frontend Developer');
    await user.click(screen.getByRole('button', { name: 'Add' }));

    await waitFor(() => {
      expect(onAdd).toHaveBeenCalledWith({
        company: 'Google',
        position: 'Frontend Developer',
        link: null,
        salary: null,
      });
    });

    expect(onAdd).toHaveBeenCalledTimes(1);
  });

  it('clears fields after submit', async () => {
    const onAdd = vi.fn();
    const user = userEvent.setup();
    render(<ApplicationForm onAdd={onAdd} />);

    await user.type(screen.getByLabelText('Company'), 'Google');
    await user.type(screen.getByLabelText('Position'), 'Frontend Developer');
    await user.click(screen.getByRole('button', { name: 'Add' }));

    await waitFor(() => {
      expect(screen.getByLabelText('Company')).toHaveValue('');
      expect(screen.getByLabelText('Position')).toHaveValue('');
    });
  });
});
