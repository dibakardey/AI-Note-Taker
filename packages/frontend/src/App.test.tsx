import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, beforeEach } from 'vitest';
import App from './App';

describe('App', () => {
  beforeEach(() => {
    render(<App />);
  });

  it('renders the title', () => {
    expect(screen.getByText('AI Note Taker')).toBeInTheDocument();
  });

  it('shows add note form with text area', () => {
    expect(screen.getByPlaceholderText('Write a note...')).toBeInTheDocument();
  });

  it('shows empty state when no notes exist', () => {
    expect(screen.getByText('No notes yet.')).toBeInTheDocument();
  });

  it('allows adding a new note', async () => {
    const titleInput = screen.getByPlaceholderText('Title');
    const contentInput = screen.getByPlaceholderText('Write a note...');
    const user = userEvent.setup();

    await user.type(titleInput, 'Test Note');
    await user.type(contentInput, 'This is a test note');
    await user.click(screen.getByText('Add note'));

    // New note should appear in the list
    expect(screen.queryByText('No notes yet.')).not.toBeInTheDocument();
    expect(screen.getByText('Test Note')).toBeInTheDocument();
    expect(screen.getByText('This is a test note')).toBeInTheDocument();
  });
});
