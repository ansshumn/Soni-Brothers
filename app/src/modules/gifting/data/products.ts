export interface Product {
    id: number;
    name: string;
    price: number;
    category: 'her' | 'him' | 'kids';
    occasion: 'birthday' | 'anniversary' | 'wedding' | 'festival';
    image: string;
    type: 'ring' | 'necklace' | 'bracelet' | 'pendant' | 'giftcard';
}

export const giftingProducts: Product[] = [
    {
        id: 1,
        name: "Silver Choker Necklace",
        price: 12000,
        category: "her",
        occasion: "wedding",
        type: "necklace",
        image: "/images/silver_necklace_1.jpg"
    },
    {
        id: 2,
        name: "Silver Floral Earrings",
        price: 4500,
        category: "her",
        occasion: "birthday",
        type: "pendant",
        image: "/images/silver_earing_1.jpg"
    },
    {
        id: 3,
        name: "Silver Men's Kada",
        price: 8500,
        category: "him",
        occasion: "anniversary",
        type: "bracelet",
        image: "/images/silver_bangle_1.jpg"
    },
    {
        id: 4,
        name: "Silver Pooja Thali Set",
        price: 15000,
        category: "kids",
        occasion: "festival",
        type: "giftcard",
        image: "/images/silver_pooja_1.jpg"
    },
    {
        id: 5,
        name: "Classic Silver Ring",
        price: 3200,
        category: "her",
        occasion: "birthday",
        type: "ring",
        image: "/images/silver_ring_1.jpg"
    },
    {
        id: 6,
        name: "Silver Payal (Anklet)",
        price: 5800,
        category: "her",
        occasion: "festival",
        type: "bracelet",
        image: "/images/silver_anklet_1.jpg"
    },
    {
        id: 7,
        name: "Gifting Silver Coin",
        price: 2500,
        category: "him",
        occasion: "festival",
        type: "pendant",
        image: "/images/gifting_silver_1.jpg"
    },
    {
        id: 8,
        name: "Silver Laxmi Ganesh",
        price: 7500,
        category: "kids",
        occasion: "wedding",
        type: "pendant",
        image: "/images/gifting_silver_2.jpg"
    },
    {
        id: 9,
        name: "Silver Gifting Bowl",
        price: 4200,
        category: "her",
        occasion: "anniversary",
        type: "pendant",
        image: "/images/gifting_silver_3.jpg"
    }
];
