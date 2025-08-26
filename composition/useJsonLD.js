import { computed } from 'vue';

export default function useJsonLD(productData) {
  const jsonLD = computed(() => {
    if (productData.value) {
      return generateJsonLD(productData.value);
    }
    return null;
  });

  return {
    jsonLD,
  };
}

function generateJsonLD(product) {
  const variant = product.masterVariant;
  const price = variant.scopedPrice.discounted?.value || variant.scopedPrice.value;

  return {
    '@context': 'https://schema.org/',
    '@type': 'Product',
    name: product.name,
    description: product.name, // Assuming name is a good enough description
    sku: variant.sku,
    image: variant.images.map((img) => img.url),
    offers: {
      '@type': 'Offer',
      priceCurrency: price.currencyCode,
      price: (price.centAmount / 100).toFixed(2),
      itemCondition: 'https://schema.org/NewCondition',
      availability: 'https://schema.org/InStock',
    },
  };
}
