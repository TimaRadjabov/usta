import {
  HeroBlock,
  HowItWorksBlock,
  CategoriesBlock,
  MastersBlock,
  MastersCtaBlock,
} from '@widgets/homeBlocks';

export default function Home() {
  return (
    <div className="space-y-0">
      {/* Блок 1: Герой */}
      <div className="px-6 py-12">
        <HeroBlock />
      </div>

      {/* Блок 2: Как это работает */}
      <HowItWorksBlock />

      {/* Блок 3: Категории */}
      <CategoriesBlock />

      {/* Блок 4: Мастера */}
      <MastersBlock />

      {/* Блок 5: CTA для мастеров */}
      <div className="px-6 py-12">
        <MastersCtaBlock />
      </div>
    </div>
  );
}
