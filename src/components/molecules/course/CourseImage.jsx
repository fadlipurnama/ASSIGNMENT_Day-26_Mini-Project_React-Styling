import { useState } from "react";

const COURSE_IMAGE_PLACEHOLDER = "/assets/images/dummy-image.webp";

function CourseImage({ src, alt, className = "", loading = "eager", width, height }) {
  const [failedSrc, setFailedSrc] = useState("");
  const hasFallback = !src || failedSrc === src;
  const imageSrc = hasFallback ? COURSE_IMAGE_PLACEHOLDER : src;

  function handleImageError() {
    if (!hasFallback) {
      setFailedSrc(src);
    }
  }

  return (
    <img
      src={imageSrc}
      alt={alt}
      className={className}
      onError={handleImageError}
      loading={loading}
      decoding="async"
      width={width}
      height={height}
    />
  );
}

export default CourseImage;
