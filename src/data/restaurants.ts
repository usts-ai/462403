export interface Restaurant {
  id: string;
  name: string;
  description: string;
  cuisine: string;
  address: string;
  rating: number;
  price: number;
  openingHours: string;
  phone: string;
  website: string;
  image: string;
  gallery: string[];
  menu: MenuItem[];
  featured: boolean;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  popular: boolean;
  image?: string;
}

export const restaurants: Restaurant[] = [
  {
    id: '1',
    name: 'Le Bistro Parisien',
    description: 'Une expérience gastronomique française authentique au cœur de la ville avec une ambiance élégante et chaleureuse.',
    cuisine: 'Française',
    address: '15 Rue de la Paix, 75002 Paris',
    rating: 4.8,
    price: 3,
    openingHours: 'Lun-Dim: 11h30-23h00',
    phone: '01 45 67 89 10',
    website: 'www.bistroparisien.fr',
    image: 'https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg',
    gallery: [
      'https://images.pexels.com/photos/67468/pexels-photo-67468.jpeg',
      'https://images.pexels.com/photos/299347/pexels-photo-299347.jpeg',
      'https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg',
    ],
    menu: [
      {
        id: '101',
        name: 'Bœuf Bourguignon',
        description: 'Bœuf mijoté au vin rouge avec carottes et champignons',
        price: 24.50,
        category: 'Plats',
        popular: true,
        image: 'https://images.pexels.com/photos/675951/pexels-photo-675951.jpeg'
      },
      {
        id: '102',
        name: 'Escargots de Bourgogne',
        description: 'Escargots au beurre persillé',
        price: 14.50,
        category: 'Entrées',
        popular: false
      }
    ],
    featured: true
  },
  {
    id: '2',
    name: 'Sakura Sushi',
    description: 'Le meilleur de la cuisine japonaise avec des ingrédients frais importés quotidiennement et des chefs expérimentés.',
    cuisine: 'Japonaise',
    address: '8 Avenue Montaigne, 75008 Paris',
    rating: 4.6,
    price: 2,
    openingHours: 'Mar-Dim: 12h00-14h30, 19h00-22h30',
    phone: '01 23 45 67 89',
    website: 'www.sakurasushi.fr',
    image: 'https://images.pexels.com/photos/2098085/pexels-photo-2098085.jpeg',
    gallery: [
      'https://images.pexels.com/photos/884600/pexels-photo-884600.jpeg',
      'https://images.pexels.com/photos/2323398/pexels-photo-2323398.jpeg',
      'https://images.pexels.com/photos/2347311/pexels-photo-2347311.jpeg',
    ],
    menu: [
      {
        id: '201',
        name: 'Assortiment de Sushi',
        description: '12 pièces variées sélectionnées par le chef',
        price: 22.90,
        category: 'Sushi',
        popular: true,
        image: 'https://images.pexels.com/photos/1211887/pexels-photo-1211887.jpeg'
      },
      {
        id: '202',
        name: 'Ramen au Porc',
        description: 'Nouilles dans un bouillon riche avec porc, œuf et légumes',
        price: 16.50,
        category: 'Plats',
        popular: true
      }
    ],
    featured: false
  },
  {
    id: '3',
    name: 'La Trattoria',
    description: 'Restaurant italien traditionnel proposant des pizzas cuites au feu de bois et des pâtes fraîches faites maison.',
    cuisine: 'Italienne',
    address: '22 Rue Saint-Michel, 35000 Rennes',
    rating: 4.7,
    price: 2,
    openingHours: 'Lun-Sam: 12h00-14h30, 19h00-22h30',
    phone: '02 99 78 45 12',
    website: 'www.latrattoria.fr',
    image: 'https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg',
    gallery: [
      'https://images.pexels.com/photos/1527603/pexels-photo-1527603.jpeg',
      'https://images.pexels.com/photos/1566837/pexels-photo-1566837.jpeg',
      'https://images.pexels.com/photos/1437267/pexels-photo-1437267.jpeg',
    ],
    menu: [
      {
        id: '301',
        name: 'Pizza Margherita',
        description: 'Sauce tomate, mozzarella, basilic frais',
        price: 13.90,
        category: 'Pizzas',
        popular: true,
        image: 'https://images.pexels.com/photos/1049626/pexels-photo-1049626.jpeg'
      },
      {
        id: '302',
        name: 'Risotto aux Champignons',
        description: 'Riz arborio, champignons sauvages, parmesan et truffe',
        price: 18.50,
        category: 'Plats',
        popular: false
      }
    ],
    featured: true
  },
  {
    id: '4',
    name: 'El Tapeo',
    description: 'Bar à tapas espagnol offrant une large sélection de petits plats à partager dans une ambiance festive et conviviale.',
    cuisine: 'Espagnole',
    address: '5 Rue de la Soif, 44000 Nantes',
    rating: 4.5,
    price: 2,
    openingHours: 'Mar-Dim: 18h00-01h00',
    phone: '02 40 12 34 56',
    website: 'www.eltapeo.fr',
    image: 'https://images.pexels.com/photos/5718071/pexels-photo-5718071.jpeg',
    gallery: [
      'https://images.pexels.com/photos/6707628/pexels-photo-6707628.jpeg',
      'https://images.pexels.com/photos/7290720/pexels-photo-7290720.jpeg',
      'https://images.pexels.com/photos/5779364/pexels-photo-5779364.jpeg',
    ],
    menu: [
      {
        id: '401',
        name: 'Patatas Bravas',
        description: 'Pommes de terre croustillantes, sauce épicée',
        price: 6.90,
        category: 'Tapas',
        popular: true,
        image: 'https://images.pexels.com/photos/6941010/pexels-photo-6941010.jpeg'
      },
      {
        id: '402',
        name: 'Paella Valenciana',
        description: 'Riz, poulet, fruits de mer et légumes (pour 2 personnes)',
        price: 24.90,
        category: 'Plats',
        popular: true
      }
    ],
    featured: false
  },
  {
    id: '5',
    name: 'Le Jardin Gourmand',
    description: 'Restaurant biologique proposant une cuisine créative à base de produits locaux et de saison, dans un cadre verdoyant.',
    cuisine: 'Bio',
    address: '12 Place du Marché, 69001 Lyon',
    rating: 4.9,
    price: 3,
    openingHours: 'Mer-Dim: 12h00-14h00, 19h30-22h00',
    phone: '04 78 90 12 34',
    website: 'www.jardingourmand.fr',
    image: 'https://images.pexels.com/photos/3184183/pexels-photo-3184183.jpeg',
    gallery: [
      'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg',
      'https://images.pexels.com/photos/2233729/pexels-photo-2233729.jpeg',
      'https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg',
    ],
    menu: [
      {
        id: '501',
        name: 'Assiette Végétarienne',
        description: 'Assortiment de légumes de saison, quinoa et houmous',
        price: 18.90,
        category: 'Plats',
        popular: true,
        image: 'https://images.pexels.com/photos/1640774/pexels-photo-1640774.jpeg'
      },
      {
        id: '502',
        name: 'Filet de Truite',
        description: 'Truite locale, purée de patate douce et légumes grillés',
        price: 22.50,
        category: 'Plats',
        popular: false
      }
    ],
    featured: true
  },
  {
    id: '6',
    name: 'Le Comptoir des Mers',
    description: 'Spécialités de fruits de mer et de poissons frais pêchés du jour, dans un décor marin chaleureux et authentique.',
    cuisine: 'Fruits de mer',
    address: '45 Quai de la Douane, 33000 Bordeaux',
    rating: 4.7,
    price: 3,
    openingHours: 'Mar-Sam: 12h00-14h30, 19h00-22h30',
    phone: '05 56 78 90 12',
    website: 'www.comptoirdesmers.fr',
    image: 'https://images.pexels.com/photos/3186654/pexels-photo-3186654.jpeg',
    gallery: [
      'https://images.pexels.com/photos/8969237/pexels-photo-8969237.jpeg',
      'https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg',
      'https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg',
    ],
    menu: [
      {
        id: '601',
        name: 'Plateau de Fruits de Mer',
        description: 'Assortiment de coquillages et crustacés (pour 2 personnes)',
        price: 68.00,
        category: 'Fruits de mer',
        popular: true,
        image: 'https://images.pexels.com/photos/566345/pexels-photo-566345.jpeg'
      },
      {
        id: '602',
        name: 'Sole Meunière',
        description: 'Sole entière, beurre citronné, pommes vapeur',
        price: 32.50,
        category: 'Poissons',
        popular: true
      }
    ],
    featured: false
  }
];

export const cuisineTypes = [
  'Française',
  'Italienne',
  'Japonaise',
  'Espagnole',
  'Bio',
  'Fruits de mer',
  'Indienne',
  'Libanaise',
  'Américaine',
  'Chinoise',
  'Thaïlandaise',
  'Mexicaine'
];
