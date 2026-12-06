// src/App.test.jsx (TU TEST)
import App  from '../App';
import { describe, it, expect } from 'vitest';
import {MemoryRouter} from "react-router-dom";
import { render, screen } from '@testing-library/react';


it('redirige al login si entras a /checkout sin sesión', () => {
    localStorage.clear();

    render(
        <MemoryRouter initialEntries={['/checkout']}>
            <App />
        </MemoryRouter>
    );


    expect(screen.getByText(/iniciar sesión/i)).toBeInTheDocument();
});

it('redirige al login si entras a /profile sin sesión', () => {
    localStorage.clear();

    render(
        <MemoryRouter initialEntries={['/profile']}>
            <App />
        </MemoryRouter>
    );
    expect(screen.getByText(/iniciar sesión/i)).toBeInTheDocument();
});
