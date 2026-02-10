import products from './products.json';

export interface Product {
  url: string;
  images: string[];
  image_files: string[];
  title: string;
  price: string;
  category: string;
  short_description: string;
  description: string;
  additional_info: {
    'Print Type'?: string;
    Region?: string;
    'Subject Matter'?: string;
    'Tribal Nation'?: string;
  };
  sku: string;
  tags: string[];
  stock_status: string;
}

export function getSlug(product: Product): string {
  return product.url.replace(/\/$/, '').split('/').pop() || '';
}

export function getLocalImage(product: Product): string {
  if (product.image_files.length > 0) {
    return '/' + product.image_files[0];
  }
  return '';
}

export function getAllLocalImages(product: Product): string[] {
  return product.image_files.map(f => '/' + f);
}

export function getAllProducts(): Product[] {
  return products as Product[];
}

export function getProductsByCategory(category: string): Product[] {
  return (products as Product[]).filter(p => p.category === category);
}

export function getRelatedProducts(product: Product, count: number = 5): Product[] {
  const slug = getSlug(product);
  return (products as Product[])
    .filter(p => p.category === product.category && getSlug(p) !== slug)
    .slice(0, count);
}

export function getCategoryColor(category: string): string {
  const colors: Record<string, string> = {
    'Goldtones': '#c9a84c',
    'Platinumtones': '#9ca3a8',
    'Photogravures': '#a08468',
    'Pigmented Ink': '#7d8c72',
  };
  return colors[category] || '#9b9189';
}

export function getCategorySlug(category: string): string {
  return category.toLowerCase().replace(/\s+/g, '-');
}

export function getCategoryDescription(category: string): string {
  const descriptions: Record<string, string> = {
    'Goldtones': 'Rich, warm-toned prints created using a proprietary goldtone process that gives each image a luminous, painterly quality reminiscent of Curtis\'s original vision.',
    'Platinumtones': 'Platinum-based prints offering exceptional tonal range and archival permanence, creating images of extraordinary depth and subtle beauty.',
    'Photogravures': 'Limited edition photogravures faithfully reproducing Curtis\'s original copperplate process, completing the set of 500 images he originally intended.',
    'Pigmented Ink': 'Contemporary archival prints using museum-quality pigmented inks on fine art paper, bringing Curtis\'s photographs to life with exceptional clarity.',
  };
  return descriptions[category] || '';
}

export const categories = ['Goldtones', 'Platinumtones', 'Photogravures', 'Pigmented Ink'];
