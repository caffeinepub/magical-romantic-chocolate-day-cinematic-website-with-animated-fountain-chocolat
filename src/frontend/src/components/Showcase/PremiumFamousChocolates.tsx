import PremiumChocolateCard from './PremiumChocolateCard';

const PREMIUM_CHOCOLATES = [
  {
    name: 'Ferrero Rocher',
    image: '/assets/generated/ferrero-rocher-visual.dim_1024x1024.png',
    country: 'Italy',
    history: 'Created in 1982 by Michele Ferrero, this luxurious chocolate features a whole roasted hazelnut wrapped in creamy filling and crispy wafer, all coated in milk chocolate and chopped hazelnuts. It has become a symbol of elegance and sophistication worldwide.',
    message: 'Like Ferrero Rocher, you are wrapped in layers of beauty, each one more precious than the last.'
  },
  {
    name: 'Lindt Lindor',
    image: '/assets/generated/lindt-lindor-visual.dim_1024x1024.png',
    country: 'Switzerland',
    history: 'Lindt, founded in 1845, revolutionized chocolate-making with the conching process. Lindor truffles, introduced in 1949, feature an irresistibly smooth melting center. The name combines "Lindt" with the French word "or" (gold), symbolizing its premium quality.',
    message: 'Your love melts my heart like Lindor melts on the tongue—smooth, sweet, and absolutely irresistible.'
  },
  {
    name: 'Toblerone',
    image: '/assets/generated/toblerone-visual.dim_1024x1024.png',
    country: 'Switzerland',
    history: 'Created in 1908 by Theodor Tobler in Bern, Switzerland, Toblerone\'s distinctive triangular shape was inspired by the Swiss Alps. Its unique blend of Swiss milk chocolate with honey and almond nougat has made it an iconic treat for over a century.',
    message: 'Like the peaks of Toblerone, my love for you reaches the highest heights and never fades.'
  },
  {
    name: 'Cadbury Dairy Milk',
    image: '/assets/generated/cadbury-dairy-milk-visual.dim_1024x1024.png',
    country: 'United Kingdom',
    history: 'Launched in 1905 by Cadbury, Dairy Milk was revolutionary for using a higher proportion of milk than previous recipes. Its creamy, smooth texture and the iconic purple packaging have made it Britain\'s favorite chocolate for generations.',
    message: 'As comforting as Cadbury, your presence brings warmth and sweetness to every moment of my life.'
  },
  {
    name: "Hershey's Kisses",
    image: '/assets/generated/hersheys-kisses-visual.dim_1024x1024.png',
    country: 'United States',
    history: 'Introduced in 1907 by Milton Hershey, these iconic bite-sized chocolates got their name from the kissing sound made during manufacturing. Wrapped in distinctive foil with a paper plume, Kisses have become an American classic and symbol of affection.',
    message: 'Every Hershey\'s Kiss reminds me of the sweet moments we share—small, precious, and full of love.'
  }
];

export default function PremiumFamousChocolates() {
  return (
    <div className="max-w-7xl mx-auto">
      <h2 className="text-4xl md:text-5xl font-cursive text-center mb-4 glow-gold">
        Premium Famous Chocolates
      </h2>
      <p className="text-center text-foreground/80 mb-12 text-lg">
        The world's finest chocolates, each with a story as rich as their taste
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PREMIUM_CHOCOLATES.map((chocolate) => (
          <PremiumChocolateCard key={chocolate.name} chocolate={chocolate} />
        ))}
      </div>
    </div>
  );
}
