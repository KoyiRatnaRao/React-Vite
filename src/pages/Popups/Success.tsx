import { useEffect, useState } from 'react';
import './Success.css';

type SuccessProps = {
    props: {
        issuccess: boolean;
        successMessage?: string;
        backgroundColor?: string;
    };
};

export default function Success({ props }: SuccessProps) {
    if (!props.issuccess) {
        return null;
    }

    return (
        <SuccessPopup
            successMessage={props.successMessage}
            backgroundColor={props.backgroundColor ?? '#d4edda'}
        />
    );
}

function SuccessPopup({
    successMessage,
    backgroundColor,
}: {
    successMessage?: string;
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
            className="success-popup"
            style={{ backgroundColor }}
            role="status"
            aria-live="polite"
        >
            <div className="success-popup-content">
                <h2>Success</h2>
                <p>{successMessage || 'Your action was successful!'}</p>
            </div>
            <button
                className="success-popup-close"
                type="button"
                aria-label="Dismiss success message"
                onClick={() => setIsVisible(false)}
            >
                <span aria-hidden="true">&times;</span>
            </button>
        </div>
    );
}