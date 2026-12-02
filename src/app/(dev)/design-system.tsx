import { Redirect } from 'expo-router';
import { ComponentGallery } from '@/features/design-system/component-gallery';
export default function DesignSystemScreen() {
  if (!__DEV__) return <Redirect href="/" />;
  return <ComponentGallery />;
}
