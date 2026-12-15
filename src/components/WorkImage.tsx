import { useEffect, useState } from "react";
import { MdArrowOutward } from "react-icons/md";

interface WorkImageProps {
  image: string;
  alt?: string;
  video?: string;
  link?: string;
  index?: string;
  category?: string;
  featured?: boolean;
  highlightBadge?: string;
}

const WorkImage = ({
  image,
  alt = "",
  video,
  link,
  index,
  category,
  featured,
  highlightBadge,
}: WorkImageProps) => {
  const [isVideo, setIsVideo] = useState(false);
  const [videoUrl, setVideoUrl] = useState("");

  useEffect(() => {
    return () => {
      if (videoUrl) {
        URL.revokeObjectURL(videoUrl);
      }
    };
  }, [videoUrl]);

  const handleMouseEnter = async () => {
    if (!video) return;
    setIsVideo(true);
    if (videoUrl) return;
    try {
      const response = await fetch(`src/assets/${video}`);
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      setVideoUrl(blobUrl);
    } catch {
      setIsVideo(false);
    }
  };

  const badgeLabel = highlightBadge || (featured ? "Featured" : undefined);

  const mediaContent = (
    <>
      <img src={image} alt={alt} loading="lazy" />
      {isVideo && videoUrl && (
        <video src={videoUrl} autoPlay muted playsInline loop />
      )}
      <div className="work-media-scrim" aria-hidden="true" />
      {(index || category || badgeLabel) && (
        <div className="work-media-meta">
          {index && <span className="work-index-badge">{index}</span>}
          <div className="work-media-badges">
            {badgeLabel && (
              <span className="work-status-pill">
                <span className="work-status-dot" aria-hidden="true" />
                {badgeLabel}
              </span>
            )}
            {category && <span className="work-category-pill">{category}</span>}
          </div>
        </div>
      )}
      {link && (
        <span className="work-link" aria-hidden="true">
          <MdArrowOutward />
        </span>
      )}
    </>
  );

  return (
    <div
      className="work-image"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={() => setIsVideo(false)}
    >
      {link ? (
        <a
          className="work-image-in"
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={alt || "Open project preview"}
          data-cursor="disable"
        >
          {mediaContent}
        </a>
      ) : (
        <div className="work-image-in">{mediaContent}</div>
      )}
    </div>
  );
};

export default WorkImage;
