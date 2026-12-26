import { useEffect, useState } from 'react';
import './Success.css';

type ErrorProps = {
    props: {
        iserror: boolean;
        errorMessage?: string;
        backgroundColor?: string;
    };
};

export default function Error({ props }: ErrorProps) {
    if (!props.iserror) {
        return null;
    }

    return (
        <ErrorPopup
            errorMessage={props.errorMessage}
            backgroundColor={props.backgroundColor ?? '#f8d7da'}
        />
    );
}

function ErrorPopup({
    errorMessage,
    backgroundColor,
}: {
    errorMessage?: string;
    backgroundColor: string;
}) {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const showTimeout = window.setTimeout(() => setIsVisible(true), 5000);
        const hideTimeout = window.setTimeout(() => setIsVisible(false), 10000);

        return () => {
            window.clearTimeout(showTimeout);
            window.clearTimeout(hideTimeout)
        };
    }, []);

    if (!isVisible) {
        return null;
    }

    return (
        <div
            className="success-popup error-popup"
            style={{ backgroundColor }}
            role="status"
            aria-live="polite"
        >
            <div className="success-popup-content">
                <h2>Error</h2>
                <p>{errorMessage || 'An error occurred!'}</p>
            </div>
            <button
                className="success-popup-close"
                type="button"
                aria-label="Dismiss error message"
                onClick={() => setIsVisible(false)}
            >
                <span aria-hidden="true">&times;</span>
            </button>
        </div>
    );
}