import Image from "next/image";

const banners = {
  light: "/logos/blackletter_banner_invert.png",
  dark: "/logos/blackletter_banner.png",
} as const;

type BannerProps = {
  variant?: keyof typeof banners;
  className?: string;
  priority?: boolean;
};

export default function Banner({
  variant = "light",
  className = "h-auto w-full",
  priority = false,
}: BannerProps) {
  return (
    <Image
      src={banners[variant]}
      alt="Blackletter Print Co."
      width={2300}
      height={500}
      priority={priority}
      className={`object-contain ${className}`}
    />
  );
}