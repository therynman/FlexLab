export function Logo({ className = "w-8 h-8" }: { className?: string }) {
    return (
        <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
            <rect width="100" height="100" fill="#00CF34" />
            <path d="M 16 84 L 33 84 L 33 67 L 67 67 L 84 50 L 33 50 L 16 67 Z" fill="#000000" />
            <path d="M 16 33 L 50 33 L 67 16 L 33 16 Z" fill="#000000" />
            <path d="M 67 16 L 84 16 L 84 33 L 67 50 L 67 33 L 50 33 Z" fill="#FFFFFF" />
        </svg>
    );
}
