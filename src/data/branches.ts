export interface BranchItem {
  slug: string;
  name: string;
  serviceLabel?: string;
  city: string;
  region: string;
  address: string;
  phone: string;
  whatsappNumber: string;
  operatingHours: string;
  mapEmbedUrl: string;
  googleMapsUrl: string;
  isAddressVerified: boolean;
  featured?: boolean;
}

/**
 * 3 Cabang Resmi SMLONE (Medan) beserta titik lokasi peta interaktif Google Maps.
 */
export const BRANCHES: BranchItem[] = [
  {
    slug: 'smlone-timor',
    name: 'SMLONE Timor',
    serviceLabel: 'SMLONE Center Point (Timor)',
    city: 'Medan',
    region: 'Medan Timur',
    address:
      'Jl. Timor No. 10F, Gg. Buntu, Kec. Medan Tim., Kota Medan, Sumatera Utara 20232',
    phone: '0811 6505 815',
    whatsappNumber: '628116505815',
    operatingHours: 'Konfirmasi jam operasional melalui Customer Service resmi.',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=SMLONE+Indonesia,+Jl.+Timor+No.+10F,+Medan&hl=id&z=16&output=embed',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=SMLONE+Indonesia+Jl.+Timor+No.+10F+Medan',
    isAddressVerified: true,
    featured: true,
  },
  {
    slug: 'smlone-cemara-asri',
    name: 'SMLONE Cemara Asri',
    serviceLabel: 'SMLONE Cemara Asri',
    city: 'Medan',
    region: 'Cemara Asri',
    address:
      'Komplek Cemara Asri, Jl. Boulevard Timur No. 88U–88V, Medan Estate, Kec. Percut Sei Tuan, Deli Serdang / Medan',
    phone: '0811 620 5815',
    whatsappNumber: '628116205815',
    operatingHours: 'Konfirmasi jam operasional melalui Customer Service resmi.',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=Jl.+Boulevard+Timur+No.+88U,+Komplek+Cemara+Asri,+Medan&hl=id&z=16&output=embed',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=SMLONE+Cemara+Asri+Jl.+Boulevard+Timur+No.+88U-88V+Medan',
    isAddressVerified: true,
    featured: true,
  },
  {
    slug: 'smlone-tritura',
    name: 'SMLONE Tritura',
    serviceLabel: 'SMLONE Tritura',
    city: 'Medan',
    region: 'Tritura',
    address:
      'Komplek Tritura Point No. C1, Jl. Jend. Besar A.H. Nasution (Tritura), Harjosari II, Kec. Medan Amplas, Kota Medan 20146',
    phone: '0851 6355 9331',
    whatsappNumber: '6285163559331',
    operatingHours: 'Konfirmasi jam operasional melalui Customer Service resmi.',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=Komplek+Tritura+Point+No.+C1,+Jl.+A.H.+Nasution,+Medan&hl=id&z=16&output=embed',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=SMLONE+Tritura+Komplek+Tritura+Point+No.+C1+Medan',
    isAddressVerified: true,
    featured: true,
  },
];
