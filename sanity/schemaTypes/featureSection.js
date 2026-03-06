import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'featureSection',
  title: 'Features Section',
  type: 'document',
  fields: [
    defineField({
      name: 'sectionTitle',
      title: 'Section Title',
      type: 'string',
      initialValue: 'Signal. Everywhere.'
    }),
    defineField({
      name: 'mainFeature',
      title: 'Main Feature Card',
      type: 'object',
      fields: [
        {name: 'label', type: 'string', title: 'Label'},
        {name: 'title', type: 'string', title: 'Title'},
        {name: 'description', type: 'text', title: 'Description'},
        {name: 'price', type: 'string', title: 'Price'},
        {
          name: 'badges',
          type: 'array',
          title: 'Badges (e.g., Van Life, Study)',
          of: [{type: 'string'}]
        },
        {
          name: 'image',
          type: 'image',
          title: 'Feature Image',
          options: {hotspot: true}
        }
      ]
    }),
    defineField({
      name: 'featureCards',
      title: 'Quick Feature Cards',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {name: 'title', type: 'string'},
            {name: 'subtitle', type: 'string'},
            {name: 'icon', type: 'string', title: 'Emoji or icon text'}
          ]
        }
      ]
    }),
    defineField({
      name: 'setupFeature',
      title: 'Setup Feature (Plug. Play. Post.)',
      type: 'object',
      fields: [
        {name: 'title', type: 'string'},
        {name: 'description', type: 'text'},
        {name: 'icon', type: 'string'}
      ]
    })
  ]
})
