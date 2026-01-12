"use client";

import Link from "next/link";
import { useRef } from "react";

interface AnimatedIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface IconProps {
  isAnimated: boolean;
  className?: string;
}

interface NavItemProps {
  href: string;
  icon: React.ForwardRefExoticComponent<
    React.PropsWithoutRef<IconProps> & React.RefAttributes<AnimatedIconHandle>
  >;
  children: React.ReactNode;
  className?: string;
  iconClassName?: string;
  onClick?: () => void;
}

export function NavItem({
  href,
  icon: Icon,
  children,
  className = "",
  iconClassName = "",
  onClick,
}: NavItemProps) {
  const iconRef = useRef<AnimatedIconHandle>(null);

  const start = () => iconRef.current?.startAnimation();
  const stop = () => iconRef.current?.stopAnimation();

  return (
    <Link
      href={href}
      onClick={onClick}
      onMouseEnter={start}
      onMouseLeave={stop}
      onFocus={start}
      onBlur={stop}
      className={`
        group relative inline-flex items-center leading-none gap-2
        transition-colors
        ${className}
      `}
    >
      {/* Icon */}
      <Icon
        ref={iconRef}
        isAnimated={false}
        className={iconClassName}
      />

      {/* Text */}
      <span className="relative mt-1 uppercase tracking-wide text-[20px] md:text-sm text-gray-300 hover:text-white transition-all duration-300">
        {children}

        {/* Underline */}
        <span
          className="
            pointer-events-none
            absolute left-0 -bottom-1 h-px w-full
            origin-left scale-x-0
            bg-current
            transition-transform duration-300 ease-out
            group-hover:scale-x-100
            group-focus-visible:scale-x-100
          "
        />
      </span>
    </Link>
  );
}
