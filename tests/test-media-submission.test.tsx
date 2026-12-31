import { afterEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { TestMediaSubmission } from '../src/components/TestMediaSubmission';

describe('TestMediaSubmission', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('does not invent online Pi nodes when backend node discovery requires authentication', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 401 }));
    render(<TestMediaSubmission />);

    expect(await screen.findByRole('alert')).toHaveTextContent(/backend operator authentication is required/i);
    expect(screen.queryByText(/sip-pi-001|node-edge-02/i)).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: /submit to/i })).toBeDisabled();
  });
});
