// Shared jar-candle illustration used by ProductCard and the Product Detail
// modal, so both stay visually in sync. Swap this for a real product photo
// later by replacing usages with an <img> — callers just pass the product's
// jar/wax/label colors.

function ProductIllustration({ jar, wax, label }) {
    return (
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
            <ellipse cx="100" cy="168" rx="46" ry="8" fill="#000" opacity="0.06" />
            <rect x="62" y="78" width="76" height="90" rx="10" fill={jar} />
            <rect x="62" y="78" width="76" height="20" rx="10" fill={label} opacity="0.9" />
            <rect x="76" y="108" width="48" height="36" rx="3" fill={wax} opacity="0.95" />
            <ellipse cx="100" cy="78" rx="38" ry="10" fill={wax} />
            <ellipse cx="100" cy="78" rx="38" ry="10" fill="none" stroke={label} strokeWidth="1.5" opacity="0.5" />
            <line x1="100" y1="70" x2="100" y2="52" stroke="#3c2c1e" strokeWidth="2" />
            <path d="M100 52 C 94 40, 97 30, 100 22 C 103 30, 106 40, 100 52 Z" fill="#f2a53c" />
            <ellipse cx="100" cy="43" rx="3" ry="6" fill="#fff3c9" />
        </svg>
    )
}

export default ProductIllustration