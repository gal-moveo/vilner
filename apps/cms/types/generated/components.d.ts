import type { Schema, Struct } from '@strapi/strapi';

export interface ProductColorVariant extends Struct.ComponentSchema {
  collectionName: 'components_product_color_variants';
  info: {
    description: 'A color variant of a product';
    displayName: 'Color Variant';
  };
  attributes: {
    hex: Schema.Attribute.String & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'>;
    name_en: Schema.Attribute.String & Schema.Attribute.Required;
    name_he: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'product.color-variant': ProductColorVariant;
    }
  }
}
