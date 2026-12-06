export default function Loader({ text = "Cargando libros..." }) {
    return (
        <div className="loader-box">
            <div className="spinner" />
            <p>{text}</p>
        </div>
    );
}