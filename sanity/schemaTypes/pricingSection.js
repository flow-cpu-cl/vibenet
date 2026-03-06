import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'pricingSection',
  title: 'Pricing Section',
  type: 'document',
  fields: [
    defineField({
      name: 'sectionTitle',
      title: 'Section Title',
      type: 'string',
      initialValue: 'Simple Plans.'
    }),
    defineField({
      name: 'sectionSubtitle',
      title: 'Section Subtitle',
      type: 'string',
      initialValue: 'No hidden fees. No contracts. Just vibes.'
    }),
    defineField({
      name: 'plans',
      title: 'Pricing Plans',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {name: 'name', type: 'string', title: 'Plan Name'},
            {name: 'category', type: 'string', title: 'Category (Basic/Power User)'},
            {name: 'price', type: 'string', title: 'Price (e.g., 48 CR)'},
            {name: 'period', type: 'string', title: 'Period', initialValue: '/mo'},
            {name: 'isPopular', type: 'boolean', title: 'Mark as Popular?'},
            {
              name: 'features',
              type: 'array',
              title: 'Features',
              of: [{type: 'string'}]
            },
            {name: 'ctaText', type: 'string', title: 'Button Text'}
          ]
        }
      ]
    })
  ]
})
