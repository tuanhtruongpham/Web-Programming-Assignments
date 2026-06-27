function ErrorMessage({ message }) {
  if (!message) return null;

  return (
    <div className="error-message" role="alert">
      <strong>Weather not found</strong>
      <p>{message}</p>
    </div>
  );
}

export default ErrorMessage;
