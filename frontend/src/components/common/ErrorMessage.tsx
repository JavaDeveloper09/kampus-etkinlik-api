interface ErrorMessageProps {
  message: string;
}

// role="alert": ekran okuyucular mesajı hemen okur
function ErrorMessage({ message }: ErrorMessageProps) {
  return (
    <div className="hata-kutusu" role="alert">
      <p>{message}</p>
    </div>
  );
}

export default ErrorMessage;