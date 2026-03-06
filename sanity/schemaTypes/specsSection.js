import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'specsSection',
  title: 'Specs Section',
  type: 'document',
  fields: [
    defineField({
      name: 'sectionTitle',
      title: 'Section Title',
      type: 'string',
      initialValue: 'Puck Specs'
    }),
    defineField({
      name: 'sectionSubtitle',
      title: 'Section Subtitle',
      type: 'string',
      initialValue: 'Technical details for the nerds.'
    }),
    defineField({
      name: 'puckImage',
      title: 'Puck Image',
      type: 'image',
      options: {hotspot: true}
    }),
    defineField({
      name: 'specs',
      title: 'Technical Specifications',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {name: 'label', type: 'string', title: 'Spec Label'},
            {name: 'value', type: 'string', title: 'Spec Value'}
          ]
        }
      ]
    })
  ]
})
