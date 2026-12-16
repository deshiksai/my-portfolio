import { PlaneGeometry } from "three";

/**
 * Curves a PlaneGeometry along a cylindrical arc so project cards wrap
 * concentrically around the 3D planet.
 */
export const createCurvedCardGeometry = (
  width: number,
  height: number,
  radius: number,
  segments = 16
): PlaneGeometry => {
  const geometry = new PlaneGeometry(width, height, segments, 1);
  const positions = geometry.attributes.position;

  for (let i = 0; i < positions.count; i++) {
    const x = positions.getX(i);
    const angle = x / radius;
    positions.setX(i, Math.sin(angle) * radius);
    positions.setZ(i, (Math.cos(angle) - 1) * radius);
  }

  positions.needsUpdate = true;
  geometry.computeVertexNormals();
  return geometry;
};
