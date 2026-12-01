import { createScheme, applyScheme } from "material/theme";
import { sourceColorFromImage } from 'material/theme/image';

export async function applyImageTheme(image) {
  const imageSeed = await sourceColorFromImage(image);
  applyScheme(createScheme(imageSeed));
}
