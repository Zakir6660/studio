
export const newLogoSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><radialGradient id="logo-glow" cx="50%" cy="50%" r="50%"><stop offset="0%" style="stop-color:hsl(var(--primary)); stop-opacity:1" /><stop offset="100%" style="stop-color:hsl(var(--primary)); stop-opacity:0.3" /></radialGradient><linearGradient id="circuit-grad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="hsl(var(--accent))" /><stop offset="100%" stop-color="hsl(var(--primary))" /></linearGradient></defs><circle cx="50" cy="50" r="38" fill="url(#logo-glow)" /><path d="M50 10 L 90 30 L 90 70 L 50 90 L 10 70 L 10 30 Z" fill="none" stroke="url(#circuit-grad)" stroke-width="4"/><path d="M50 15 L 85 32.5 L 85 67.5 L 50 85 L 15 67.5 L 15 32.5 Z" fill="none" stroke="white" stroke-width="2" opacity="0.8"/><text x="50" y="62" font-family="Poppins, sans-serif" font-size="40" font-weight="bold" fill="white" text-anchor="middle">I</text></svg>`;

export function getLogoDataUri(svg: string): string {
    if (typeof btoa === 'function') {
        return `data:image/svg+xml;base64,${btoa(svg)}`;
    }
    return '';
}

export const newLogoDataUri = getLogoDataUri(newLogoSvg);
