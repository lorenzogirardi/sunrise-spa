//@todo: add to shopping list (breadcrumb can go)
// import AddToShoppingList from '../../productoverview/AddToShoppingList/AddToShoppingList.vue';
import { ref, watch, onUnmounted } from 'vue';
import useProductTools from 'hooks/useProductTools';
import useJsonLD from 'hooks/useJsonLD';
import ProductInfo from './ProductInfo/ProductInfo.vue';

export default {
  name: 'PageProductDetail',
  setup() {
    const { allVariants, currentVariant, sku, error, product } =
      useProductTools(true);
    const { jsonLD } = useJsonLD(product);
    let scriptTag = null;

    watch(jsonLD, (newJsonLD) => {
      if (scriptTag) {
        document.head.removeChild(scriptTag);
      }
      if (newJsonLD) {
        scriptTag = document.createElement('script');
        scriptTag.type = 'application/ld+json';
        scriptTag.text = JSON.stringify(newJsonLD);
        document.head.appendChild(scriptTag);
      }
    }, { immediate: true });

    onUnmounted(() => {
      if (scriptTag) {
        document.head.removeChild(scriptTag);
      }
    });

    const showAddToShoppingList = ref(false);
    const productSku = ref(null);
    const openAddToShoppingList = () => {
      showAddToShoppingList.value = true;
    };
    const closeAddToShoppingList = () => {
      showAddToShoppingList.value = false;
    };
    return {
      openAddToShoppingList,
      closeAddToShoppingList,
      productSku,
      allVariants,
      currentVariant,
      error,
      sku,
    };
  },
  components: {
    // Breadcrumb,
    ProductInfo,
    // AddToShoppingList
  },
};
