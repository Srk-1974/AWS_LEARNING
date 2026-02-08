import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

const PopoutWindow = ({ children, windowInstance, onClose, title = 'AWS DevOps Lab' }) => {
    const [container, setContainer] = useState(null);

    useEffect(() => {
        if (!windowInstance) return;

        const newWindow = windowInstance;
        newWindow.document.title = title;

        // Check if root already exists (in case of re-renders)
        let div = newWindow.document.getElementById('popout-root');
        if (!div) {
            // Create a root container div
            div = newWindow.document.createElement('div');
            div.id = 'popout-root';
            newWindow.document.body.appendChild(div);

            // Set styles only on first mount
            newWindow.document.body.style.backgroundColor = '#050508';
            newWindow.document.body.style.color = 'white';
            newWindow.document.body.style.margin = '0';
            newWindow.document.body.style.fontFamily = 'Inter, system-ui, Avenir, Helvetica, Arial, sans-serif';
            newWindow.document.body.style.overflowX = 'hidden';

            div.style.padding = '2rem';
            div.style.maxWidth = '1200px';
            div.style.margin = '0 auto';

            // Copy styles from the main window
            const styles = Array.from(document.querySelectorAll('style, link[rel="stylesheet"]'));
            styles.forEach(style => {
                newWindow.document.head.appendChild(style.cloneNode(true));
            });
        }

        setContainer(div);

        // Handle window close by user
        newWindow.onbeforeunload = () => {
            onClose();
        };

        // Cleanup on unmount
        return () => {
            // We don't close the window here to avoid closing it on accidental unmounts, 
            // but strict mode might trigger this. 
            // Ideally, we let the user close it or close it when the parent component explicitly unmounts logic.
            // For now, let's keep it open unless explicitly closed via onClose logic in parent.
        };
    }, [windowInstance, title]);

    return container ? createPortal(children, container) : null;
};

export default PopoutWindow;
