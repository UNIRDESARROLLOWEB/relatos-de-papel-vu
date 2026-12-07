import {expect, it} from "vitest";
import {render, screen} from "@testing-library/react";
import {MemoryRouter} from "react-router-dom";
import App from "../App.jsx";

it('la primera página cargada es la landing page', () => {
    localStorage.clear();

    render(
        <MemoryRouter initialEntries={['/']}>
            <App />
        </MemoryRouter>
    );


    expect(screen.getByText(/Bienvenido a Relatos de Papel/)).toBeInTheDocument();
});
it('Al cargar la página de catálogo, se muestra el catálogo de libros', () => {
    localStorage.clear();

    render(
        <MemoryRouter initialEntries={['/books']}>
            <App />
        </MemoryRouter>
    );


    expect(screen.getByText(/Catálogo de Libros/)).toBeInTheDocument();
});