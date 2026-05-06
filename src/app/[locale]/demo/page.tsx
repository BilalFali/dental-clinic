import { DemoView } from './DemoView';

export function generateMetadata() {
  return {
    title: 'Theme Demo',
    description: 'Explore all 6 themes, 3 languages, and layout variants.',
  };
}

export default function DemoPage() {
  return <DemoView />;
}
