import { BlogHero } from '@/components/blog/blog-hero';
import { BlogGrid } from '@/components/blog/blog-grid';
import { BlogCategories } from '@/components/blog/blog-categories';

export const metadata = {
  title: 'Fitness Blog - FitZone',
  description: 'Expert fitness tips, workout guides, nutrition advice, and wellness insights from our certified trainers and health professionals.',
};

export default function Blog() {
  return (
    <div className="flex flex-col">
      <BlogHero />
      <BlogCategories />
      <BlogGrid />
    </div>
  );
}