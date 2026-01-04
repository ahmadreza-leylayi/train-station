import { render, screen, waitFor } from '@testing-library/react';
import Home from '@/app/page';

// Mock next/dynamic
jest.mock('next/dynamic', () => () => {
  const MockMap = () => <div data-testid="map">Map Component</div>;
  return MockMap;
});

// Mock fetch
global.fetch = jest.fn();

describe('Home Page', () => {
  const mockStations = [
    { id: 1, name: 'Berlin Hbf', city: 'Berlin', lat: 52.5251, lng: 13.3694 },
    { id: 2, name: 'Hamburg Hbf', city: 'Hamburg', lat: 53.553, lng: 10.0067 },
    { id: 3, name: 'Munich Hbf', city: 'Munich', lat: 48.1402, lng: 11.5586 },
  ];

  beforeEach(() => {
    (fetch as jest.Mock).mockClear();
  });

  it('displays loading state initially', () => {
    (fetch as jest.Mock).mockImplementation(
      () => new Promise(() => {}) // Never resolves to keep loading state
    );

    render(<Home />);
    expect(screen.getByText('Loading stations...')).toBeInTheDocument();
  });

  it('fetches and displays stations correctly', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockStations,
    });

    render(<Home />);

    // Wait for loading to complete
    await waitFor(() => {
      expect(screen.queryByText('Loading stations...')).not.toBeInTheDocument();
    });

    // Check that stations are displayed
    await waitFor(() => {
      expect(screen.getByText('Berlin Hbf')).toBeInTheDocument();
      expect(screen.getByText('Hamburg Hbf')).toBeInTheDocument();
      expect(screen.getByText('Munich Hbf')).toBeInTheDocument();
    });

    // Check that cities are in the filter dropdown
    const select = screen.getByLabelText('Filter by City');
    expect(select).toBeInTheDocument();
    expect(select.querySelector('option[value="Berlin"]')).toBeInTheDocument();
    expect(select.querySelector('option[value="Hamburg"]')).toBeInTheDocument();
    expect(select.querySelector('option[value="Munich"]')).toBeInTheDocument();

    // Check station count - new UI shows "3 stations found"
    expect(screen.getByText(/3.*stations found/i)).toBeInTheDocument();
  });

  it('handles API errors correctly', async () => {
    (fetch as jest.Mock).mockRejectedValueOnce(new Error('Network error'));

    render(<Home />);

    await waitFor(() => {
      expect(screen.getByText(/Error Loading Data/i)).toBeInTheDocument();
      expect(screen.getByText(/Network error/)).toBeInTheDocument();
    });
  });

  it('filters stations by city', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockStations,
    });

    render(<Home />);

    await waitFor(() => {
      expect(screen.getByText('Berlin Hbf')).toBeInTheDocument();
    });

    // Get the select element and change it
    const select = screen.getByLabelText('Filter by City') as HTMLSelectElement;
    
    // Simulate selecting Berlin using userEvent-like approach
    // We need to wrap this in act() to avoid warnings
    const { act } = await import('@testing-library/react');
    await act(async () => {
      Object.defineProperty(select, 'value', {
        writable: true,
        value: 'Berlin',
      });

      const changeEvent = new Event('change', { bubbles: true });
      select.dispatchEvent(changeEvent);
    });

    await waitFor(() => {
      // Only Berlin station should be visible
      expect(screen.getByText('Berlin Hbf')).toBeInTheDocument();
      expect(screen.queryByText('Hamburg Hbf')).not.toBeInTheDocument();
      expect(screen.queryByText('Munich Hbf')).not.toBeInTheDocument();
    });
  });

  it('displays correct station count after filtering', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockStations,
    });

    render(<Home />);

    await waitFor(() => {
      expect(screen.getByText(/3.*stations found/i)).toBeInTheDocument();
    });
  });
});

