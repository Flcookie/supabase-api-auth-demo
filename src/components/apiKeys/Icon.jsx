/**
 * Icon component for displaying various SVG icons
 */
export default function Icon({ name }) {
  switch (name) {
    case 'eye':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
          <path d="M12 5c-5 0-9.27 3.11-10.93 7.5C2.73 16.89 7 20 12 20s9.27-3.11 10.93-7.5C21.27 8.11 17 5 12 5Zm0 11a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7Z" />
        </svg>
      );
    case 'copy':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
          <path d="M8 3h11a2 2 0 0 1 2 2v11h-2V5H8V3Zm-3 4h11a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Zm0 2v11h11V9H5Z" />
        </svg>
      );
    case 'check':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current text-emerald-500">
          <path d="M9 17.2 4.8 13l1.4-1.4L9 14.4l8.8-8.8L19.2 7 9 17.2Z" />
        </svg>
      );
    case 'edit':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
          <path d="m5 18.5-.5 2.5 2.5-.5L19.3 8.2 16.8 5.7 5 17.5Zm13.6-10.6 1.4-1.4a1 1 0 0 0 0-1.4l-1.6-1.6a1 1 0 0 0-1.4 0l-1.4 1.4 3 3Z" />
        </svg>
      );
    case 'trash':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
          <path d="M9 3h6l1 2h5v2h-1v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7H3V5h5l1-2Zm0 4v11h2V7H9Zm4 0v11h2V7h-2Z" />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
          <path d="M12 2C6.48 2 2 6.58 2 12.22c0 4.49 2.87 8.3 6.84 9.64.5.09.68-.22.68-.48 0-.24-.01-.87-.01-1.71-2.78.62-3.37-1.37-3.37-1.37-.45-1.17-1.11-1.48-1.11-1.48-.91-.64.07-.63.07-.63 1 .07 1.53 1.04 1.53 1.04.9 1.57 2.36 1.12 2.94.86.09-.67.35-1.12.63-1.37-2.22-.26-4.56-1.14-4.56-5.09 0-1.13.39-2.05 1.03-2.77-.1-.26-.45-1.3.1-2.71 0 0 .85-.28 2.79 1.06a9.23 9.23 0 0 1 5.08 0c1.94-1.34 2.79-1.06 2.79-1.06.55 1.41.2 2.45.1 2.71.64.72 1.03 1.64 1.03 2.77 0 3.96-2.34 4.82-4.57 5.08.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.58.69.48A10.05 10.05 0 0 0 22 12.22C22 6.58 17.52 2 12 2Z" />
        </svg>
      );
    case 'twitter':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
          <path d="M22 5.92c-.77.35-1.6.58-2.46.69a4.22 4.22 0 0 0 1.84-2.32 8.44 8.44 0 0 1-2.67 1.03 4.16 4.16 0 0 0-7.2 3.8A11.8 11.8 0 0 1 3.15 4.6a4.16 4.16 0 0 0 1.28 5.55 4.1 4.1 0 0 1-1.88-.52v.05a4.17 4.17 0 0 0 3.34 4.08 4.2 4.2 0 0 1-1.88.07 4.17 4.17 0 0 0 3.89 2.89A8.36 8.36 0 0 1 2 19.54a11.78 11.78 0 0 0 6.29 1.84c7.55 0 11.68-6.39 11.68-11.93 0-.18-.01-.36-.02-.54A8.5 8.5 0 0 0 22 5.92Z" />
        </svg>
      );
    case 'mail':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
          <path d="M4 6h16a2 2 0 0 1 1.99 2.23L22 18a2 2 0 0 1-1.85 2H3.85A2 2 0 0 1 2 18V8a2 2 0 0 1 2-2Zm0 2v.51l8 5.33 8-5.33V8H4Zm0 3.34V18h16v-6.66l-7.4 4.94a1 1 0 0 1-1.2 0L4 11.34Z" />
        </svg>
      );
    case 'moon':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
          <path d="M21 13.35A8.5 8.5 0 0 1 10.65 3 6.5 6.5 0 1 0 21 13.35Z" />
        </svg>
      );
    default:
      return null;
  }
}

