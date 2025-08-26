// types.ts

export interface Property {
    property_id: number;
    title: string;
    description: string;
    price: number;
    location: string;
    property_type: 'residential' | 'commercial' | 'land' | string;
    bedrooms: number;
    area: string;
    city: string;
    state: string;
    image_url: string;
    sold: number; // 0 = available, 1 = sold
}
