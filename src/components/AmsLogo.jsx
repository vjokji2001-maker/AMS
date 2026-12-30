export default function AmsLogo({
  className = "",
  style,
  variant = "auto",
  alt = "AMS Official Logo",
}) {
  const baseUrl = import.meta.env.BASE_URL;
  if (variant === "dark") {
    return <img src={`${baseUrl}ams_logo_dark.png`} alt={alt} className={className} style={style} />;
  }
  if (variant === "light") {
    return <img src={`${baseUrl}ams_logo.png`} alt={alt} className={className} style={style} />;
  }
  return (
    <>
      <img src={`${baseUrl}ams_logo.png`} alt={alt} className={`ams-logo-light ${className}`} style={style} />
      <img src={`${baseUrl}ams_logo_dark.png`} alt={alt} className={`ams-logo-dark ${className}`} style={style} />
    </>
  );
}
