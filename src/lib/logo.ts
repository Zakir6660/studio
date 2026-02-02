
export const newLogoSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><linearGradient id="logo-grad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:hsl(var(--primary))" /><stop offset="80%" style="stop-color:hsl(var(--accent))" /></linearGradient></defs><path fill="url(#logo-grad)" d="M50,10A40,40,0,1,1,10,50,40,40,0,0,1,50,10Z" /><path fill="white" d="M42,35,L65,50,L42,65,Z" /><circle cx="50" cy="50" r="15" fill="none" stroke="white" strokeWidth="3" /></svg>`;

export function getLogoDataUri(svg: string): string {
    if (typeof btoa === 'function') {
        return `data:image/svg+xml;base64,${btoa(svg)}`;
    }
    return '';
}

export const newLogoDataUri = getLogoDataUri(newLogoSvg);
