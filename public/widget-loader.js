function mountChatWidget() {
    // 1. Check if React's rendering root function is available (simulate dependency check)
    if (typeof window.ReactDOM === 'undefined' || typeof window.ChatWidget === 'undefined') {
        console.error("ChatWidget or React dependencies not yet loaded. Cannot mount widget.");
        return;
    }

    const TARGET_ID = 'chat-widget-root';
    let container = document.getElementById(TARGET_ID);

    // 2. Create the container element if it doesn't exist
    if (!container) {
        container = document.createElement('div');
        container.id = TARGET_ID;
        // Position the container fixed at the bottom right of the page
        container.style.cssText = 'position: fixed; bottom: 0; right: 0; z-index: 99999;';
        document.body.appendChild(container);
    }

    // 3. Use ReactDOM to render the ChatWidget component into the container
    try {
        // We use createRoot for modern React 18+ mounting
        const root = window.ReactDOM.createRoot(container);
        
        // window.ChatWidget refers to the component exported from your compiled ChatWidget.tsx
        root.render(
            window.React.createElement(window.ChatWidget, null)
        );
        console.log("ChatWidget successfully mounted.");
    } catch (error) {
        console.error("Error mounting the ChatWidget:", error);
    }
}

// Ensure the DOM is fully loaded before trying to inject the widget
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountChatWidget);
} else {
    mountChatWidget();
}