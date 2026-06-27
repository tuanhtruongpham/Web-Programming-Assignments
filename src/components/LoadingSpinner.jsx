function LoadingSpinner() {
  return (
    <div className="loading-state" role="status" aria-live="polite">
      <span className="spinner" aria-hidden="true" />
      <p>Fetching the latest weather data...</p>
    </div>
  );
}

export default LoadingSpinner;
