import { ICON_BODIES, type IconName } from "./iconBodies";

export type { IconName };

type IconProps = {
  name: IconName;
  size?: number;
  className?: string;
  "aria-label"?: string;
};

// Renderiza un ícono de Lucide. El color se hereda vía currentColor.
export function Icon({ name, size = 20, className, ...rest }: IconProps) {
  const label = rest["aria-label"];
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={className}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
      dangerouslySetInnerHTML={{ __html: ICON_BODIES[name] }}
    />
  );
}

// Versión string para contextos no-React (ej: divIcon de Leaflet).
export function iconSvgString(name: IconName, size = 20): string {
  return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none">${ICON_BODIES[name]}</svg>`;
}
