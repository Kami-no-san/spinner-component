// Storybook preview configuration
export default {
  parameters: {
    actions: { argTypesRegex: '^on[A-Z].*' },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
  },
  head: `
    <style>
      @keyframes spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }
      .animate-spin {
        animation: spin 1s linear infinite;
      }
      .w-4 { width: 1rem; }
      .h-4 { height: 1rem; }
      .w-6 { width: 1.5rem; }
      .h-6 { height: 1.5rem; }
      .w-8 { width: 2rem; }
      .h-8 { height: 2rem; }
      .text-blue-600 { color: #2563eb; }
      .text-green-600 { color: #16a34a; }
      .text-yellow-600 { color: #ca8a04; }
      .text-red-600 { color: #dc2626; }
      .opacity-25 { opacity: 0.25; }
      .opacity-75 { opacity: 0.75; }
      .border-4 { border-width: 4px; }
      .border-green-500 { border-color: #10b981; }
      .rounded-full { border-radius: 50%; }
    </style>
  `,
}
