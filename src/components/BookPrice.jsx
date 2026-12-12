function BookPrice({book}) {
    const hasDiscount = (book.discount || 0) > 0;

    const finalPrice = Number(
        (book.price * (1 - (book.discount || 0) / 100)).toFixed(2)
    );

    return (
        <div className="price-row">
            <span className="book-price">
                S/ {finalPrice.toFixed(2)}
            </span>

            {hasDiscount && (
                <span className="old-price">
                    S/ {book.price.toFixed(2)}
                </span>
            )}
        </div>
    );
}

export default BookPrice
