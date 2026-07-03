import Image from "next/image";

const logos = {
  light: "/logos/blackletter_invert_transparent.png",
  dark: "/logos/blackletter_transparent.png",
} as const;

type LogoProps = {
  variant?: keyof typeof logos;
  className?: string;
  priority?: boolean;
};

export default function Logo({
  variant = "light",
  className = "h-10 w-auto",
  priority = false,
}: LogoProps) {
  return (
    <Image
      src={logos[variant]}
      alt="Blackletter Print Co."
      width={1800}
      height={833}
      priority={priority}
      className={`object-contain ${className}`}
    />
  );
}