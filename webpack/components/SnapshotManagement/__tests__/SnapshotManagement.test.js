import React from 'react';
import { render, screen } from '@testing-library/react';

import SnapshotManagement from '../SnapshotManagement';

jest.mock('../components/SnapshotFormModal', () => () => (
  <div data-testid="form-modal" />
));
jest.mock('../components/SnapshotList/SnapshotList', () => () => (
  <div data-testid="snapshot-list" />
));

const host = { id: 42, name: 'deep.thought', ignored: 'x' };

describe('SnapshotManagement', () => {
  it('renders only the list without create permission', () => {
    render(<SnapshotManagement host={host} onSubmit={jest.fn()} />);
    expect(screen.getByTestId('snapshot-list')).toBeInTheDocument();
    expect(screen.queryByTestId('form-modal')).not.toBeInTheDocument();
  });

  it('renders the form modal with create permission', () => {
    render(<SnapshotManagement host={host} canCreate onSubmit={jest.fn()} />);
    expect(screen.getByTestId('form-modal')).toBeInTheDocument();
  });
});
