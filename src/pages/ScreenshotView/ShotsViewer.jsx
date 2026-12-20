import React, { useEffect, useState } from 'react';
import './shotsviewer.css';

const ShotsViewer = ({ display, id, close, screenshots = [] }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [validScreenshots, setValidScreenshots] = useState([]);
    const [imageLoading, setImageLoading] = useState(false);
    const [imageError, setImageError] = useState(false);

    useEffect(() => {
        setValidScreenshots(screenshots);
        setCurrentIndex(Math.max(0, Math.min(id || 0, screenshots.length - 1)));
    }, [display, id, screenshots]);

    useEffect(() => {
        if (display === 'none') return undefined;

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') close();
            if (event.key === 'ArrowLeft') {
                setCurrentIndex((index) => index > 0 ? index - 1 : index);
            }
            if (event.key === 'ArrowRight') {
                setCurrentIndex((index) => index < validScreenshots.length - 1 ? index + 1 : index);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [display, close, validScreenshots.length]);

    const previous = () => {
        setCurrentIndex((index) => index > 0 ? index - 1 : index);
    };

    const next = () => {
        setCurrentIndex((index) => index < validScreenshots.length - 1 ? index + 1 : index);
    };

    const handleImageLoad = () => {
        setImageLoading(false);
        setImageError(false);
    };

    const handleImageError = () => {
        setImageLoading(false);
        setImageError(true);
        // Skip to next image if current one is broken
        next();
    };

    useEffect(() => {
        if (imageError) {
            setCurrentIndex((index) => {
                const nextIndex = index < validScreenshots.length - 1 ? index + 1 : index;
                return validScreenshots[nextIndex] ? nextIndex : index - 1;
            });
        }
    }, [imageError, validScreenshots]);

    if (display === 'none' || validScreenshots.length === 0) return null;

    return (
        <div className="fullview" role="dialog" aria-modal="true">
            <div className="center-container">
                <div className="imgcontainer">
                    <div className="imgviewer">
                        {validScreenshots[currentIndex] && (
                            <img
                                key={validScreenshots[currentIndex]}
                                src={validScreenshots[currentIndex]}
                                alt={`Screenshot ${currentIndex + 1} of ${validScreenshots.length}`}
                                onLoad={handleImageLoad}
                                onError={handleImageError}
                            />
                        )}
                        {imageLoading && <div className="loading">Loading...</div>}
                    </div>
                    <div className="shots-btn">
                        <button type="button" onClick={previous} disabled={currentIndex === 0} aria-label="Previous screenshot">&#10094;</button>
                        <span>{currentIndex + 1} / {validScreenshots.length}</span>
                        <button type="button" onClick={next} disabled={currentIndex === validScreenshots.length - 1} aria-label="Next screenshot">&#10095;</button>
                    </div>
                    <button className="close-btn" type="button" onClick={close}>Close</button>
                </div>
            </div>
        </div>
    );
};

export default ShotsViewer;